import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildRuleCandidate, validateCandidate, learnFromEpisodes, nextRuleId } from '../docs/engine/policy.js';
import { analyzeGrant, ruleMatches } from '../docs/engine/triage.js';
import { SCENARIOS, LEARNING_EPISODES } from '../docs/data/scenarios.js';
import { evaluate, predictionsFromResult } from '../docs/engine/evaluate.js';

const sc = (id) => SCENARIOS.find((s) => s.id === id);
const fpOf = (rules) => SCENARIOS.reduce((a, s) => a + evaluate(predictionsFromResult(analyzeGrant(s, { rules })), s.mustFlag).fp, 0);
const fnOf = (rules) => SCENARIOS.reduce((a, s) => a + evaluate(predictionsFromResult(analyzeGrant(s, { rules })), s.mustFlag).fn, 0);

test('nextRuleId — 기존 번호 다음으로', () => {
  assert.equal(nextRuleId([]), 'R-1');
  assert.equal(nextRuleId([{ id: 'R-1' }, { id: 'R-3' }]), 'R-4');
});

test('buildRuleCandidate — region_priority_ok 는 "지역 우선" 분류 전체 규칙으로', () => {
  const res = analyzeGrant(sc('G29'), { rules: [] });
  const f = res.alerts.find((x) => x.annId === 'A1');
  const rule = buildRuleCandidate(f, 'region_priority_ok', '지역 우선은 알리지 않음', 'G29', []);
  assert.equal(rule.scope.reasonType, 'gray');
  assert.equal(rule.scope.grayClass, 'region_priority');
  assert.equal(rule.scope.exact, undefined);
  assert.equal(rule.effect, 'quiet');
  assert.equal(rule.status, 'pending');
});

test('buildRuleCandidate — duplicate_check_ok 는 "중복 확인" 분류 규칙으로', () => {
  const res = analyzeGrant(sc('G31'), { rules: [] });
  const f = res.alerts.find((x) => x.annId === 'A1');
  const rule = buildRuleCandidate(f, 'duplicate_check_ok', '', 'G31', []);
  assert.equal(rule.scope.grayClass, 'duplicate_check');
});

test('buildRuleCandidate — ai_check_ok 는 "AI 비중 경계" 분류 규칙으로', () => {
  const res = analyzeGrant(sc('G21'), { rules: [] });
  const f = res.alerts.find((x) => x.annId === 'A3');
  const rule = buildRuleCandidate(f, 'ai_check_ok', '', 'G21', []);
  assert.equal(rule.scope.reasonType, 'gray');
  assert.equal(rule.scope.grayClass, 'ai_check');
});

test('buildRuleCandidate — gray_ok 는 고른 알림의 판단 갈림 분류를 그대로 범위로 쓴다', () => {
  const res = analyzeGrant(sc('G30'), { rules: [] });
  const f = res.alerts.find((x) => x.annId === 'A1');
  const rule = buildRuleCandidate(f, 'gray_ok', '', 'G30', []);
  assert.equal(rule.scope.reasonType, 'gray');
  assert.equal(rule.scope.grayClass, 'region_priority');
});

test('buildRuleCandidate — this_only 는 그 시나리오·그 공고 한 건에만 (quoteSq 포함)', () => {
  const res = analyzeGrant(sc('G21'), { rules: [] });
  const a1 = res.alerts.find((x) => x.annId === 'A1');
  const a2 = res.alerts.find((x) => x.annId === 'A2');
  const rule = buildRuleCandidate(a1, 'this_only', '', 'G21', []);
  assert.equal(rule.scope.exact, true);
  assert.equal(rule.scope.scenarioId, 'G21');
  assert.equal(rule.scope.annId, 'A1');
  assert.ok(rule.scope.quoteSq.length > 0);
  assert.equal(ruleMatches(rule, a1, 'G21'), true);
  assert.equal(ruleMatches(rule, a2, 'G21'), false);
  assert.equal(ruleMatches(rule, { ...a1 }, 'G22'), false);
});

test('validateCandidate — region_priority_ok: 오탐 2건 감소(G29·G30), 미탐 0건 → 통과', () => {
  const res = analyzeGrant(sc('G29'), { rules: [] });
  const f = res.alerts.find((x) => x.annId === 'A1');
  const rule = buildRuleCandidate(f, 'region_priority_ok', '', 'G29', []);
  const before = fpOf([]);
  const v = validateCandidate(rule, SCENARIOS, []);
  assert.equal(v.passed, true);
  assert.equal(v.fpBefore, before);
  assert.equal(v.fpAfter, before - 2);
  assert.equal(v.misses, 0);
  assert.equal(v.cases, 32);
  assert.equal(v.fpFixed.length, 2);
  assert.equal(v.fpFixed.map((x) => x.scenarioId).sort().join(','), 'G29,G30');
});

test('validateCandidate — duplicate_check_ok 는 오탐을 3→1 로 더 줄인다 (G31·G32)', () => {
  const f1 = analyzeGrant(sc('G29'), { rules: [] }).alerts.find((x) => x.annId === 'A1');
  const r1 = buildRuleCandidate(f1, 'region_priority_ok', '', 'G29', []);
  assert.equal(validateCandidate(r1, SCENARIOS, []).passed, true);
  r1.status = 'active';
  const f2 = analyzeGrant(sc('G31'), { rules: [r1] }).alerts.find((x) => x.annId === 'A1');
  const r2 = buildRuleCandidate(f2, 'duplicate_check_ok', '', 'G31', [r1]);
  const v2 = validateCandidate(r2, SCENARIOS, [r1]);
  assert.equal(v2.passed, true);
  assert.equal(v2.fpBefore, 3);
  assert.equal(v2.fpAfter, 1);
  assert.equal(v2.misses, 0);
});

test('validateCandidate — 진짜 적격 알림을 이 한 건만 넘기려는 거절은 미탐 1건으로 차단', () => {
  const res = analyzeGrant(sc('G13'), { rules: [] });
  const f = res.alerts.find((x) => x.annId === 'A1');
  const rule = buildRuleCandidate(f, 'this_only', '', 'G13', []);
  const v = validateCandidate(rule, SCENARIOS, []);
  assert.equal(v.passed, false);
  assert.equal(v.misses, 1);
  assert.equal(v.missList.length, 1);
  assert.equal(v.missList[0].scenarioId, 'G13');
  assert.equal(v.missList[0].ann, 'A1');
  assert.ok(v.reason.includes('미탐 1건'));
});

test('validateCandidate — 고른 알림이 이미 다른 규칙에 덮여 조용해졌으면 통과 판정이 아니다', () => {
  const f1 = analyzeGrant(sc('G29'), { rules: [] }).alerts.find((x) => x.annId === 'A1');
  const r1 = buildRuleCandidate(f1, 'region_priority_ok', '', 'G29', []);
  r1.status = 'active';
  const dup = { ...r1, id: 'R-2', scope: { reasonType: 'gray', grayClass: 'region_priority' } };
  const v = validateCandidate(dup, SCENARIOS, [r1]);
  assert.equal(v.passed, false);
  assert.equal(v.fpReduced, 0);
  assert.ok(v.reason.includes('오탐 감소 없음'));
});

test('learnFromEpisodes — 스크립트 에피소드 3건: 2건 활성(R-1·R-2), 1건 차단(R-3)', () => {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  assert.equal(learned.activeRules.length, 2);
  assert.deepEqual(learned.activeRules.map((r) => r.id), ['R-1', 'R-2']);
  assert.equal(learned.log.length, 3);
  assert.deepEqual(learned.log.map((l) => l.accepted), [true, true, false]);
  assert.equal(learned.log[2].rule.id, 'R-3');
  assert.equal(learned.log[2].rule.status, 'blocked');
  assert.equal(learned.log[2].validation.misses, 1);
  assert.equal(learned.log[0].rule.scope.grayClass, 'region_priority');
  assert.equal(learned.log[1].rule.scope.grayClass, 'duplicate_check');
});

test('학습 후 — 오탐 5→1, 미탐 0 유지 (FP 1, FN 0)', () => {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  assert.equal(fpOf([]), 5);
  assert.equal(fpOf(learned.activeRules), 1);
  assert.equal(fnOf(learned.activeRules), 0);
});

test('학습 후 남은 오탐 1건은 G21 의 AI 비중 경계 — 다른 판단 갈림은 규칙이 닿지 않는다', () => {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  const left = [];
  for (const s of SCENARIOS) {
    const res = analyzeGrant(s, { rules: learned.activeRules });
    for (const f of res.alerts) if (f.reasonType === 'gray') left.push(`${s.id}:${f.annId}:${f.grayClass || f.reasonType}`);
  }
  assert.deepEqual(left, ['G21:A3:ai_check']);
});

test('화면 흐름 — G21 A3 를 ai_check_ok 로 거절하면 R-4 활성(오탐 1→0), G13 A1 거절은 R-5 차단', () => {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  const blocked = learned.log.filter((l) => l.rule && !l.accepted).map((l) => l.rule);
  const existing = [...learned.activeRules, ...blocked];
  const g21 = analyzeGrant(sc('G21'), { rules: learned.activeRules });
  const f = g21.alerts.find((x) => x.annId === 'A3');
  const r4 = buildRuleCandidate(f, 'ai_check_ok', '', 'G21', existing);
  assert.equal(r4.id, 'R-4');
  const v4 = validateCandidate(r4, SCENARIOS, learned.activeRules);
  assert.equal(v4.passed, true);
  assert.equal(v4.fpBefore, 1);
  assert.equal(v4.fpAfter, 0);
  assert.equal(v4.misses, 0);
  r4.status = 'active';
  // 이제 판단 갈림 0건
  const after = analyzeGrant(sc('G21'), { rules: [...learned.activeRules, r4] });
  assert.equal(after.alerts.filter((x) => x.reasonType === 'gray').length, 0);

  const g13 = analyzeGrant(sc('G13'), { rules: learned.activeRules });
  const f13 = g13.alerts.find((x) => x.annId === 'A1');
  const r5 = buildRuleCandidate(f13, 'this_only', '', 'G13', [...existing, r4]);
  assert.equal(r5.id, 'R-5');
  const v5 = validateCandidate(r5, SCENARIOS, learned.activeRules);
  assert.equal(v5.passed, false);
  assert.equal(v5.misses, 1);
  assert.equal(r5.status, 'pending');
});
