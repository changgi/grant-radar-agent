import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeGrant, deriveSignals, classifyAnnouncement, normalizeApplicant, normalizeAnnouncement,
  describeRequirements, STATE_MACHINE, RUNBOOK, ruleMatches, VERSION,
} from '../docs/engine/triage.js';
import { SCENARIOS } from '../docs/data/scenarios.js';
import { evaluate, predictionsFromResult } from '../docs/engine/evaluate.js';

const sc = (id) => SCENARIOS.find((s) => s.id === id);
const find = (r, annId) => r.findings.find((f) => f.annId === annId);
const quietClassOf = (r, annId) => find(r, annId).quietClass;

test('VERSION 은 1.0.0', () => {
  assert.equal(VERSION, '1.0.0');
});

test('상태 머신 — 9단계 파이프라인 + 승인/거절 종료 상태', () => {
  assert.equal(STATE_MACHINE.initial, 'ingested');
  assert.deepEqual(STATE_MACHINE.transitions.ingested, ['normalized']);
  assert.deepEqual(STATE_MACHINE.transitions.policy_checked, ['alert_pending', 'closed']);
  assert.deepEqual(STATE_MACHINE.transitions.alert_pending, ['approved', 'rejected']);
  assert.equal(STATE_MACHINE.states.length, 12);
});

test('런북 — 조용히 통과 Q1–Q8 · 알림 W1–W4 · 판단 갈림 G1', () => {
  assert.equal(RUNBOOK.filter((r) => r.kind === 'quiet').length, 8);
  assert.equal(RUNBOOK.filter((r) => r.kind === 'alert').length, 4);
  assert.equal(RUNBOOK.filter((r) => r.kind === 'gray').length, 1);
  assert.equal(RUNBOOK.length, 13);
});

test('정규화 — 신청자 기본값 · 공고 criteria 숫자 변환', () => {
  const a = normalizeApplicant({ label: 'x' });
  assert.equal(a.entityType, 'sole');
  assert.equal(a.years, 0);
  assert.equal(a.aiRatio, null);
  assert.equal(a.freeOnly, false);
  const an = normalizeAnnouncement({ id: 'A1', title: 't', daysLeft: '3', criteria: { yearsMax: '5', aiRatioMax: '50', duplicateApplication: 'restricted' } }, 0);
  assert.equal(an.daysLeft, 3);
  assert.equal(an.criteria.yearsMax, 5);
  assert.equal(an.criteria.aiRatioMax, 50);
  assert.equal(an.criteria.duplicateApplication, true);
  const d = normalizeAnnouncement({ title: 't' }, 1);
  assert.equal(d.id, 'A2');
  assert.equal(d.kind, '지원사업');
});

test('describeRequirements — 소재지·업력·매출·AI·참가비·기수혜를 문장으로 (한국어/영어)', () => {
  const an = normalizeAnnouncement(sc('G21').announcements[2], 2);
  const ko = describeRequirements(an, 'ko');
  assert.ok(ko.some((x) => x.includes('AI 생성물 비중 50% 이하')));
  assert.ok(ko.some((x) => x.includes('마감: D-9')));
  const en = describeRequirements(an, 'en');
  assert.ok(en.some((x) => x.includes('AI-generated share') || x.includes('AI share')));
  const fee = describeRequirements(normalizeAnnouncement(sc('G28').announcements[2], 2), 'ko');
  assert.ok(fee.some((x) => x.includes('참가비')));
});

test('G01 — 세종 소재만 적격, 타 지역 3건은 소재지 제한으로 조용히', () => {
  const r = analyzeGrant(sc('G01'), { rules: [] });
  assert.equal(r.alerts.length, 1);
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(find(r, 'A1').runbookId, 'W1');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'region');
});

test('G02 — 전국 공모 적격 · 대구·광주는 지역, 서울 어워드는 마감', () => {
  const r = analyzeGrant(sc('G02'), { rules: [] });
  assert.equal(r.alerts.length, 1);
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(quietClassOf(r, 'A2'), 'region');
  assert.equal(quietClassOf(r, 'A3'), 'region');
  assert.equal(quietClassOf(r, 'A4'), 'closed');
});

test('G03 — 세종·충남 아이디어 공모는 마감 임박(D-2) → W2', () => {
  const r = analyzeGrant(sc('G03'), { rules: [] });
  assert.equal(r.alerts.length, 1);
  assert.equal(find(r, 'A1').reasonType, 'deadline');
  assert.equal(find(r, 'A1').runbookId, 'W2');
  assert.equal(quietClassOf(r, 'A2'), 'region');
  assert.equal(quietClassOf(r, 'A4'), 'closed');
});

test('G04 — 업력 5년: 3년 이하 공고는 career, 중장년 지원은 적격', () => {
  const r = analyzeGrant(sc('G04'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(quietClassOf(r, 'A2'), 'career');
  assert.equal(quietClassOf(r, 'A3'), 'career');
  assert.equal(quietClassOf(r, 'A4'), 'career');
});

test('G05 — 예비창업자(업력 0): 예창패 마감 임박 적격, 업력 조건 3건 career', () => {
  const r = analyzeGrant(sc('G05'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'deadline');
  assert.equal(quietClassOf(r, 'A2'), 'career');
  assert.equal(quietClassOf(r, 'A3'), 'career');
  assert.equal(quietClassOf(r, 'A4'), 'career');
});

test('G06 — 법인 업력 2년: R&D 적격, 업력 3년 이상 2건 career, 마감 1건', () => {
  const r = analyzeGrant(sc('G06'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(quietClassOf(r, 'A2'), 'career');
  assert.equal(quietClassOf(r, 'A3'), 'career');
  assert.equal(quietClassOf(r, 'A4'), 'closed');
});

test('G07 — 매출 4,800만: 상한 3,000만·2,000만 3건 scale, 1억 바우처 적격', () => {
  const r = analyzeGrant(sc('G07'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(quietClassOf(r, 'A2'), 'scale');
  assert.equal(quietClassOf(r, 'A3'), 'scale');
  assert.equal(quietClassOf(r, 'A4'), 'scale');
});

test('G08 — 직원 12명·매출 2.1억: 직원 5·1명 상한과 매출 1억 상한이 scale', () => {
  const r = analyzeGrant(sc('G08'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'scale');
});

test('G09 — 매출 1.5억 상한 적격 · 마감 D-3 → deadline', () => {
  const r = analyzeGrant(sc('G09'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'deadline');
  assert.equal(quietClassOf(r, 'A2'), 'scale');
  assert.equal(quietClassOf(r, 'A3'), 'scale');
  assert.equal(quietClassOf(r, 'A4'), 'scale');
});

test('G10 — 예창패 수혜자: 같은 사업 3건 prior, 다른 사업 추가 선발은 extended', () => {
  const r = analyzeGrant(sc('G10'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'extended');
  assert.equal(find(r, 'A1').runbookId, 'W4');
  assert.equal(quietClassOf(r, 'A2'), 'prior');
  assert.equal(quietClassOf(r, 'A3'), 'prior');
  assert.equal(quietClassOf(r, 'A4'), 'prior');
});

test('G11 — 이미 신청한 공고와 기수혜는 prior, 서울 공고는 region, 패키지는 적격', () => {
  const r = analyzeGrant(sc('G11'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(quietClassOf(r, 'A2'), 'prior');
  assert.equal(quietClassOf(r, 'A3'), 'prior');
  assert.equal(quietClassOf(r, 'A4'), 'region');
});

test('G12 — 2024년 수혜·제한 1년 경과 → reapply(W3), 제한 3·5년 공고는 prior', () => {
  const r = analyzeGrant(sc('G12'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'reapply');
  assert.equal(find(r, 'A1').runbookId, 'W3');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'prior');
});

test('G13 — 웹툰 창작 지원 적격 1건, 같은 사업 prior 2건, 마감 1건', () => {
  const r = analyzeGrant(sc('G13'), { rules: [] });
  assert.equal(r.alerts.length, 1);
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(quietClassOf(r, 'A2'), 'prior');
  assert.equal(quietClassOf(r, 'A3'), 'prior');
  assert.equal(quietClassOf(r, 'A4'), 'closed');
});

test('G14 — 52세: 중장년 적격, 청년(39·34세 이하) 3건 audience', () => {
  const r = analyzeGrant(sc('G14'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'audience');
});

test('G15 — 법인: 법인 대상 적격, 개인·예비 대상 3건 audience', () => {
  const r = analyzeGrant(sc('G15'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'audience');
});

test('G16 — 공예·굿즈 분야: 분야 일치 공고 deadline, 타 분야 3건 audience', () => {
  const r = analyzeGrant(sc('G16'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'deadline');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'audience');
});

test('G17 — AI 70%: AI 상한 30·50·20% 공고 3건 ai_rule, 규정 없는 선발 적격', () => {
  const r = analyzeGrant(sc('G17'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'ai_rule');
});

test('G18 — AI 0%: AI 비중 하한 50·40·30% 3건 ai_rule, 상한 95% 다큐 적격', () => {
  const r = analyzeGrant(sc('G18'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'ai_rule');
});

test('G19 — AI 60%: 상한 50·40·30% 3건 ai_rule, 규정 없는 숏폼 지원 적격', () => {
  const r = analyzeGrant(sc('G19'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'ai_rule');
});

test('G20 — AI 25%: 상한 50% 공모 적격, 상한 0·10·0% 3건 ai_rule', () => {
  const r = analyzeGrant(sc('G20'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  for (const id of ['A2', 'A3', 'A4']) assert.equal(quietClassOf(r, id), 'ai_rule');
});

test('G21 복합 — 적격 1 + 마감 임박 1 + AI 비중 경계(판단 갈림) 1 + AI 규정 초과 1', () => {
  const r = analyzeGrant(sc('G21'), { rules: [] });
  assert.equal(r.alerts.length, 3);
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(find(r, 'A2').reasonType, 'deadline');
  assert.equal(find(r, 'A3').reasonType, 'gray');
  assert.equal(find(r, 'A3').grayClass, 'ai_check');
  assert.equal(find(r, 'A4').quietClass, 'ai_rule');
  assert.equal(find(r, 'A3').title.includes('AI 비중 경계'), true);
});

test('G22 복합 — 예창패 적격 + 청년 창업 reapply + 업력·법인 조건', () => {
  const r = analyzeGrant(sc('G22'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'eligible');
  assert.equal(find(r, 'A2').reasonType, 'reapply');
  assert.equal(quietClassOf(r, 'A3'), 'career');
  assert.equal(quietClassOf(r, 'A4'), 'audience');
});

test('G23 복합 — 마감 연장 공모 extended + 저작권 지원 eligible + 업력·마감', () => {
  const r = analyzeGrant(sc('G23'), { rules: [] });
  assert.equal(find(r, 'A1').reasonType, 'extended');
  assert.equal(find(r, 'A2').reasonType, 'eligible');
  assert.equal(quietClassOf(r, 'A3'), 'career');
  assert.equal(quietClassOf(r, 'A4'), 'closed');
});

test('G24–G25 조용한 시나리오 — 마감 4건 / 타 지역 4건', () => {
  const a = analyzeGrant(sc('G24'), { rules: [] });
  assert.equal(a.alerts.length, 0);
  assert.ok(a.findings.every((f) => f.quietClass === 'closed'));
  const b = analyzeGrant(sc('G25'), { rules: [] });
  assert.equal(b.alerts.length, 0);
  assert.ok(b.findings.every((f) => f.quietClass === 'region'));
});

test('G26–G28 조용한 시나리오 — 업력·규모 / 기수혜·지역 / 대상·유료 참가비', () => {
  const a = analyzeGrant(sc('G26'), { rules: [] });
  assert.equal(a.alerts.length, 0);
  assert.deepEqual(a.findings.map((f) => f.quietClass), ['career', 'career', 'scale', 'scale']);
  const b = analyzeGrant(sc('G27'), { rules: [] });
  assert.deepEqual(b.findings.map((f) => f.quietClass), ['prior', 'prior', 'prior', 'region']);
  const c = analyzeGrant(sc('G28'), { rules: [] });
  assert.deepEqual(c.findings.map((f) => f.quietClass), ['audience', 'audience', 'paid_fee', 'audience']);
});

test('G29–G32 판단 갈림 — 지역 우선 2건 · 중복 확인 2건, 나머지는 조용히', () => {
  for (const id of ['G29', 'G30']) {
    const r = analyzeGrant(sc(id), { rules: [] });
    assert.equal(r.alerts.length, 1);
    assert.equal(r.alerts[0].grayClass, 'region_priority');
  }
  for (const id of ['G31', 'G32']) {
    const r = analyzeGrant(sc(id), { rules: [] });
    assert.equal(r.alerts.length, 1);
    assert.equal(r.alerts[0].grayClass, 'duplicate_check');
  }
  assert.equal(analyzeGrant(sc('G29'), { rules: [] }).findings.find((f) => f.annId === 'A4').quietClass, 'career');
  assert.equal(analyzeGrant(sc('G31'), { rules: [] }).findings.find((f) => f.annId === 'A2').quietClass, 'region');
});

test('알림마다 신청 준비 카드 — 체크리스트·마감·접수처·제출 전 확인이 붙는다', () => {
  const r = analyzeGrant(sc('G01'), { rules: [] });
  const f = find(r, 'A1');
  assert.ok(f.prepare);
  assert.equal(f.prepare.deadline, 'D-9');
  assert.ok(f.prepare.checklist.length >= 2);
  assert.ok(f.prepare.checklist.includes('사업자등록증 사본'));
  assert.ok(f.prepare.applyTo.length > 0);
  assert.ok(f.prepare.verify.includes('제출 전 확인'));
  assert.equal(f.prepare.tentative, false);
  assert.ok(f.prepare.after.includes('자동 신청·결제 없음'));
});

test('판단 갈림 카드의 준비 카드는 제안(tentative) 표시를 단다', () => {
  const r = analyzeGrant(sc('G21'), { rules: [] });
  assert.equal(find(r, 'A3').prepare.tentative, true);
  assert.equal(find(r, 'A1').prepare.tentative, false);
});

test('trace — 9단계 도구 호출과 상태 전이 경로가 남는다', () => {
  const r = analyzeGrant(sc('G21'), { rules: [] });
  assert.equal(r.trace.length, 9);
  assert.deepEqual(r.trace.map((t) => t.tool), [
    'normalize_profile', 'parse_announcements', 'match_profile', 'extract_signals', 'assess_deadline',
    'match_runbook', 'classify_impact', 'apply_policy', 'escalate_hitl',
  ]);
  const alertFinding = find(r, 'A1');
  assert.equal(alertFinding.state, 'alert_pending');
  assert.deepEqual(alertFinding.states.slice(-2), ['policy_checked', 'alert_pending']);
  assert.equal(find(r, 'A4').state, 'closed');
});

test('priority — 마감 임박·연장·재신청은 high, 일반 적격은 medium, 조용히 통과는 low', () => {
  const g21 = analyzeGrant(sc('G21'), { rules: [] });
  assert.equal(find(g21, 'A2').priority.level, 'high');
  assert.equal(find(g21, 'A1').priority.level, 'medium');
  assert.equal(find(g21, 'A4').priority.level, 'low');
  assert.equal(find(g21, 'A3').priority.level, 'low');
  assert.equal(analyzeGrant(sc('G10'), { rules: [] }).alerts[0].priority.level, 'high');
});

test('deriveSignals — 지역 우선·AI 경계·참가비·업력 조건을 구조로 가른다', () => {
  const g29 = sc('G29');
  const s29 = deriveSignals(g29, normalizeAnnouncement(g29.announcements[0], 0));
  assert.equal(s29.eligible, true);
  assert.deepEqual(s29.grays.map((g) => g.grayClass), ['region_priority']);
  const g21 = sc('G21');
  const s21 = deriveSignals(g21, normalizeAnnouncement(g21.announcements[2], 2));
  assert.deepEqual(s21.grays.map((g) => g.grayClass), ['ai_check']);
  const s28 = deriveSignals(sc('G28'), normalizeAnnouncement(sc('G28').announcements[2], 2));
  assert.deepEqual(s28.fails.map((f) => f.axis), ['paid_fee']);
  const s04 = deriveSignals(sc('G04'), normalizeAnnouncement(sc('G04').announcements[1], 1));
  assert.deepEqual(s04.fails.map((f) => f.axis), ['career']);
});

test('classifyAnnouncement — 같은 공고도 규칙 목록(disposition)과 언어에 따라 문장이 바뀐다', () => {
  const s = sc('G29');
  const ann = normalizeAnnouncement(s.announcements[0], 0);
  const sig = deriveSignals(s, ann);
  const cls = classifyAnnouncement(s, ann, sig, 'ko');
  assert.equal(cls.disposition, 'alert');
  assert.equal(cls.reasonType, 'gray');
  assert.ok(cls.title.includes('지역 우선'));
  const en = classifyAnnouncement(s, ann, sig, 'en');
  assert.ok(en.title.includes('region priority') || en.title.includes('Region priority'));
  assert.ok(en.detail.includes('locals of Sejong'));
});

test('영어 분석 — lang:"en" 이면 제목·설명·준비 카드가 영어로 나온다', () => {
  const r = analyzeGrant(sc('G21'), { rules: [], lang: 'en' });
  const f = find(r, 'A1');
  assert.ok(f.title.includes('2027 Sejong Content Production Grant'));
  assert.ok(f.detail.includes('all mandatory criteria are met'));
  assert.ok(f.prepare.verify.includes('Pre-submit check'));
  assert.ok(r.trace[0].label.includes('Normalize'));
  assert.equal(r.alerts.length, 3);
});

test('학습 규칙 — grayClass 범위 규칙이 해당 판단 갈림만 조용히 내린다', () => {
  const g29 = analyzeGrant(sc('G29'), { rules: [] });
  const f = g29.alerts[0];
  const rule = { id: 'R-1', status: 'active', reasonText: '지역 우선은 알리지 않음', scope: { reasonType: 'gray', grayClass: 'region_priority' } };
  assert.equal(ruleMatches(rule, f, 'G29'), true);
  assert.equal(ruleMatches(rule, { ...f, grayClass: 'duplicate_check' }, 'G29'), false);
  const after = analyzeGrant(sc('G29'), { rules: [rule] });
  assert.equal(after.alerts.length, 0);
  assert.equal(after.findings.find((x) => x.annId === 'A1').ruleId, 'R-1');
  assert.equal(after.findings.find((x) => x.annId === 'A1').state, 'closed');
  // 규칙이 닿지 않는 다른 시나리오의 진짜 알림은 그대로다
  assert.equal(analyzeGrant(sc('G30'), { rules: [rule] }).alerts.length, 0);
  assert.equal(analyzeGrant(sc('G31'), { rules: [rule] }).alerts.length, 1);
  assert.equal(analyzeGrant(sc('G01'), { rules: [rule] }).alerts.length, 1);
});

test('코퍼스 32개 시나리오 · 공고 128건 · 정답 적격 알림 26건', () => {
  assert.equal(SCENARIOS.length, 32);
  assert.equal(SCENARIOS.reduce((a, s) => a + s.announcements.length, 0), 128);
  assert.equal(SCENARIOS.reduce((a, s) => a + s.mustFlag.length, 0), 26);
});

test('기본 규칙 — 정답 적격 26건을 모두 잡고(미탐 0) 오탐은 5건(판단 갈림)', () => {
  let tp = 0, fp = 0, fn = 0;
  for (const s of SCENARIOS) {
    const ev = evaluate(predictionsFromResult(analyzeGrant(s, { rules: [] })), s.mustFlag);
    tp += ev.tp; fp += ev.fp; fn += ev.fn;
  }
  assert.equal(tp, 26);
  assert.equal(fp, 5);
  assert.equal(fn, 0);
});
