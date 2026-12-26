// 지원사업 레이더 — 화면 애플리케이션 (의존성 0, 브라우저에서 바로 실행)
// 모든 판단은 docs/engine/triage.js 를 브라우저 안에서 돌려 얻는다. 서버가 없어도 GitHub Pages 에서 그대로 동작한다.
// 학습 규칙과 사람의 결정은 localStorage 에만 저장한다. 다크/라이트 테마 · 한국어/영어(?lang=en) 지원.

import { SCENARIOS, LEARNING_EPISODES } from '../data/scenarios.js';
import {
  analyzeGrant, VERSION, describeRequirements, entityLabel, kindLabel,
} from '../engine/triage.js';
import { buildRuleCandidate, validateCandidate, learnFromEpisodes } from '../engine/policy.js';
import {
  REJECT_REASONS, REASON_LABELS, REASON_LABELS_EN, QUIET_LABELS, QUIET_LABELS_EN,
  GRAY_LABELS, GRAY_LABELS_EN, rejectLabel, rejectHint,
} from '../engine/lexicon.js';
import { BENCHMARK } from '../reports/benchmark.js';
import { escapeHtml } from '../engine/text.js';

const LS_KEY = 'grant-radar-agent-state-v1';
const LS_THEME = 'grant-radar-agent-theme';
const LS_LANG = 'grant-radar-agent-lang';
const $ = (sel, root = document) => root.querySelector(sel);
const esc = escapeHtml;

// ────────────────────────────── 언어 (한국어 / English) ──────────────────────────────

const I18N = {
  'skip': ['본문으로 건너뛰기', 'Skip to content'],
  'brand.home': ['지원사업 레이더 홈', 'Grant Radar Agent home'],
  'brand.name': ['지원사업 레이더', 'Grant Radar'],
  'nav.aria': ['화면 이동', 'Views'],
  'nav.triage': ['공고 대조', 'Triage'],
  'nav.replay': ['재생', 'Replay'],
  'nav.rules': ['규칙', 'Rules'],
  'nav.benchmark': ['벤치마크', 'Benchmark'],
  'nav.how': ['작동 방식', 'How it works'],
  'triage.eyebrow': ['타산지석 7호 · 지원사업 자격 대조 에이전트', 'Tasansjiseok #7 · Grant eligibility agent'],
  'triage.h1': ['지금 움직여야 할 공고만 근거와 함께 알립니다', 'Only the grants you should act on now — with the reasons'],
  'triage.lede': [
    '1인 기업·창작자의 <b>프로필</b>과 지원사업·공모전 <b>공고</b>를 소재지·업력·매출·연령·법인형태·분야·기수혜·중복 지원·출품작 AI 비중·참가비까지 대조해 <b>지금 신청할 수 있는 공고만</b> 근거와 <b>신청 준비 카드</b>로 올립니다. 부적격·중복·마감은 이유와 함께 <b>조용히 통과</b>시키고, 조건이 걸리는 공고는 사람에게 묻습니다.',
    'Match a solo founder or creator’s <b>profile</b> against grant and contest <b>notices</b> — region, business age, revenue, age, entity type, field, prior benefits, duplicate applications, AI share of the work and entry fees. Only the notices you can act on now come up as alerts, with the evidence and a <b>shortlist card</b>. Ineligible, duplicate or closed notices are <b>quietly skipped</b> with a reason, and anything ambiguous is sent to you.',
  ],
  'triage.listTitle': ['시나리오 목록', 'Scenarios'],
  'triage.listAria': ['시나리오 목록', 'Scenario list'],
  'triage.scTitle': ['시나리오를 고르세요', 'Pick a scenario'],
  'triage.run': ['공고 대조 실행', 'Run triage'],
  'triage.reset': ['학습 초기화', 'Reset learning'],
  'replay.eyebrow': ['실행 기록 · Trace', 'Trace'],
  'replay.h2': ['판단 과정을 한 단계씩 재생합니다', 'Replay the decision steps'],
  'replay.play': ['재생', 'Play'],
  'replay.pause': ['멈춤', 'Pause'],
  'replay.prev': ['이전', 'Previous'],
  'replay.next': ['다음', 'Next'],
  'replay.scrub': ['단계 위치', 'Step position'],
  'rules.eyebrow': ['거절 이유 → 규칙 → 회귀시험', 'Reject → rule → regression test'],
  'rules.h2': ['거절은 규칙이 되고, 회귀시험을 통과해야 살아남습니다', 'A rejection becomes a rule — and only survives if it passes regression'],
  'rules.hint': [
    '알림을 거절하면 구조화된 규칙 후보가 만들어집니다. 과거 벤치마크 32개 시나리오 전체에 다시 돌려 <b>오탐은 줄고 미탐은 0건</b>일 때만 활성화합니다. 진짜 적격 공고를 놓치는 거절은 차단됩니다.',
    'Rejecting an alert creates a structured rule candidate. It is re-run over all 32 benchmark scenarios and only activated when <b>false positives drop and misses stay at 0</b>. A rejection that would drop a genuinely eligible notice is blocked.',
  ],
  'rules.active': ['활성 규칙', 'Active rules'],
  'rules.blocked': ['차단된 후보', 'Blocked candidates'],
  'rules.learning': ['학습 기록', 'Scripted learning'],
  'rules.learningCount': ['스크립트 에피소드 3건', '3 scripted episodes'],
  'rules.decisions': ['사람의 결정 기록', 'Human decisions'],
  'bench.eyebrow': ['단순 규칙 Baseline 대비 실측', 'Measured against a simple baseline'],
  'bench.h2': ['공고문 키워드 매칭 봇과 무엇이 다른가', 'How it differs from a keyword-matching bot'],
  'how.eyebrow': ['5대 필승 구조', 'Five winning ingredients'],
  'how.h2': ['한 가지 수고만 덜어 줍니다', 'It removes one specific chore'],
  'how.hint': [
    '“공고마다 제각각인 자격 요건(업력·매출·소재지·연령·기수혜·AI 비중·중복 지원·유료/무료)을 매번 읽고 내가 되는지 대조하다가, 부적격 공고에 시간을 쓰거나 마감을 놓치는 일” — 이 한 가지 고통만 겨냥합니다.',
    '“Reading notice after notice to check whether you qualify — business age, revenue, region, age, prior benefits, AI share, duplicate rules, fees — wasting time on notices you cannot win, or missing a deadline you could.” That is the one pain this agent targets.',
  ],
  'how.p1': ['신청자 프로필·공고 정규화 — 유형·소재지·업력·매출·분야·AI 비중 (ingested → normalized)', 'Normalize the applicant profile and notices — entity, region, business age, revenue, field, AI share (ingested → normalized)'],
  'how.p2': ['공고문 → 자격 요건 파싱 — 소재지·업력·매출·대상·기수혜·중복·AI 비중·참가비·마감', 'Parse notices into eligibility rules — region, business age, revenue, audience, prior benefit, duplicate, AI share, fee, deadline'],
  'how.p3': ['요건 ↔ 프로필 대조 — 요건별 통과·불충족·확인 필요', 'Match each rule against the profile — pass, fail or needs a check'],
  'how.p4': ['조건 시그널 추출 — 적격·부적격 축·판단 갈림 분류·재신청 가능', 'Extract signals — eligible, failing axes, review class, reapply window'],
  'how.p5': ['마감 임박도 평가 — D-3 이내 · 여유 · 마감', 'Assess deadline urgency — within 3 days · open · closed'],
  'how.p6': ['런북 Q1–Q8(조용히 통과) · W1–W4(알림) · G1(판단 갈림) 매칭', 'Match the runbook — Q1–Q8 (quiet), W1–W4 (alert), G1 (needs review)'],
  'how.p7': ['Quiet(조용히 통과) vs Alert(알림) vs 판단 갈림 분류', 'Classify quiet vs alert vs needs-review'],
  'how.p8': ['학습 규칙으로 알림을 조용히 통과로 내리기', 'Apply learned rules to turn some alerts quiet'],
  'how.p9': ['남은 알림을 신청 준비 카드와 함께 사람 승인 요청(HITL)으로 올리기', 'Escalate the remaining alerts with shortlist cards to a human (HITL)'],
  'how.r0v': ['마감된 공고, 소재지·지역 제한, 업력 조건, 매출·규모 조건, 대상(연령·법인형태·분야), 기수혜·중복 제한(이미 신청 포함), AI 비중·출품 규정, 유료 참가비', 'Closed notices, region restrictions, business age, revenue/size caps, audience (age, entity, field), prior-benefit and duplicate limits (including already applied), AI-share rules, paid entry fees'],
  'how.r1v': ['자격 충족, 마감 임박(D-3 이내), 기수혜 제한 경과 후 재신청, 추가 모집·마감 연장 — 지금 움직여야 하는 공고', 'Eligible, closing soon (D-3), reapply window open, extra round or extended deadline — the notices to act on now'],
  'how.r2v': ['지역 우선(타 지역도 신청 가능), 타 지원사업 중복 확인 필요, 기수혜 이력 확인 필요, AI 비중 경계 — 런북 밖이라 지우지 않고 사람에게 묻습니다. 거절하면 규칙이 됩니다.', 'Region priority (others may apply), duplicate-application check, prior-benefit check, AI share near the limit — outside the runbook, so they go to a human instead of being dropped. Rejecting one turns it into a rule.'],
  'how.r3v': ['자동 신청·자동 결제·서류 자동 제출·계정 로그인. 신청 준비 카드(체크리스트·마감·접수처)만 제시하고, 신청·포기 결정은 사람이 승인합니다.', 'No auto-apply, no payment, no document submission, no login. Only a shortlist card (checklist, deadline, where to apply); the decision to apply or skip is a human approval.'],
  'how.r4v': ['구조화된 자격 요건(지역·업력·매출·대상·기수혜·중복·AI 비중·참가비) 기준이라 공고문에 없는 서류 심사·발표 평가는 다루지 못합니다. 모든 판단은 결정적으로 재현되고 외부 LLM을 부르지 않습니다.', 'It works on structured eligibility rules (region, business age, revenue, audience, prior benefit, duplicate, AI share, fee). Document screening and judging criteria that are not in the notice are out of scope. Every decision is deterministic and no external LLM is called.'],
  'footer.left': ['지원사업 레이더 · Grant Radar Agent — 2026 LangChain Personal Agent Hackathon 타산지석 7호. 브라우저 안에서 결정적으로 실행됩니다(서버·외부 호출 없음).', 'Grant Radar Agent — Tasansjiseok #7 for the 2026 LangChain Personal Agent Hackathon. Runs deterministically in the browser (no server, no external calls).'],
  'how.c1t': ['고통 1점', 'One focused pain'],
  'how.c1b': ['신청자 프로필과 공고 요건을 대조해 <b>지금 움직여야 할 공고만</b> 근거·신청 준비 카드(체크리스트·마감·접수처)로 알림. 자동 신청·결제·서류 제출은 하지 않습니다.', 'Match the profile against notice rules and raise <b>only the notices to act on now</b>, with evidence and a shortlist card (documents, deadline, where to apply). No auto-apply, payment or submission.'],
  'how.c2t': ['Quiet vs Alert + HITL', 'Quiet vs Alert + HITL'],
  'how.c2b': ['부적격·마감·기수혜·중복·AI 규정·유료 참가비는 이유와 함께 조용히 통과. 자격 충족·마감 임박·재신청·추가 모집은 신청 준비 카드와 함께 사람에게 승인/거절을 묻습니다.', 'Ineligible, closed, prior-benefit, duplicate, AI-rule and paid-fee notices are quietly skipped with reasons. Eligible, closing-soon, reapply and extra-round notices go to a human for approval/rejection with a shortlist card.'],
  'how.c3t': ['거절 → 규칙 → 회귀시험', 'Reject → rule → regression'],
  'how.c3b': ['거절 사유를 규칙 후보로 만들고, 과거 32개 시나리오 전체로 미탐 0건·오탐 감소를 확인한 뒤에만 활성화합니다.', 'A rejection becomes a rule candidate; it is activated only when all 32 past scenarios show 0 misses and fewer false positives.'],
  'how.c4t': ['Baseline 실측 비교', 'Measured baseline comparison'],
  'how.c4b': ['공고 제목·공고문에 내 관심 키워드나 ‘모집·공모’가 보이면 후보로 올리는 기준선과 같은 코퍼스에서 정밀도·재현율·F1·오알람률(불필요한 알림률)·지연을 7회 반복 측정했습니다.', 'Measured against a baseline that flags any notice whose text mentions an interest keyword or “contest” — same corpus, 7 repeats: precision, recall, F1, false alarm rate and latency.'],
  'how.c5t': ['Trace + Replay', 'Trace + Replay'],
  'how.c5b': ['프로필 정규화부터 HITL 승인 요청까지 9단계 상태 머신 전이와 도구 호출을 타임라인으로 재생합니다.', 'Replay the 9-step state machine and tool calls from profile normalization to the HITL approval request.'],
  'how.pipeTitle': ['판단 파이프라인 9단계 (상태 머신)', 'Decision pipeline — 9 steps (state machine)'],
  'how.readTitle': ['읽는 법 · 한계', 'How to read · limits'],
  'how.r0k': ['조용히 통과', 'Quiet'],
  'how.r1k': ['알림', 'Alert'],
  'how.r2k': ['판단 갈림', 'Needs review'],
  'how.r3k': ['의도적으로 안 하는 것', 'Deliberately not done'],
  'how.r4k': ['한계', 'Limits'],

};

const CAT_LABEL = {
  region: ['소재지·지역', 'Region'], career: ['업력', 'Career'], scale: ['매출·규모', 'Revenue & size'],
  prior: ['기수혜·중복', 'Prior & duplicate'], audience: ['대상(연령·법인·분야)', 'Audience'],
  ai: ['AI 비중·출품 규정', 'AI share rule'], mixed: ['복합', 'Mixed'],
  quiet: ['조용한 시나리오', 'Quiet scenario'], ambiguous: ['판단 갈림', 'Needs review'],
};
const CAT_ORDER = ['region', 'career', 'scale', 'prior', 'audience', 'ai', 'mixed', 'quiet', 'ambiguous'];

let lang = 'ko';
let theme = 'dark';

const t = (key) => {
  const v = I18N[key];
  if (!v) return key;
  return lang === 'en' ? v[1] : v[0];
};
const L = (ko, en) => (lang === 'en' ? en : ko);
const reasonLabel = (k) => (lang === 'en' ? (REASON_LABELS_EN[k] || REASON_LABELS[k] || k) : (REASON_LABELS[k] || k));
const quietLabel = (k) => (lang === 'en' ? (QUIET_LABELS_EN[k] || QUIET_LABELS[k] || k) : (QUIET_LABELS[k] || k));
const grayLabel = (k) => (lang === 'en' ? (GRAY_LABELS_EN[k] || GRAY_LABELS[k] || k) : (GRAY_LABELS[k] || k));
const catLabel = (c) => (CAT_LABEL[c] ? (lang === 'en' ? CAT_LABEL[c][1] : CAT_LABEL[c][0]) : c);

// ────────────────────────────── 초기 상태 ──────────────────────────────

function seed() {
  const learned = learnFromEpisodes(LEARNING_EPISODES, SCENARIOS);
  const blocked = learned.log.filter((l) => l.rule && !l.accepted).map((l) => l.rule);
  return { active: learned.activeRules, blocked, decisions: [] };
}

const state = {
  active: [], blocked: [], decisions: [],
  selected: 'G21', last: null, step: 0, rejectOpen: null, lastValidation: null, playing: null, timer: null, view: 'triage',
};

function loadSaved() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.active) && Array.isArray(s.blocked)) {
        state.active = s.active; state.blocked = s.blocked; state.decisions = s.decisions || [];
        return;
      }
    }
  } catch { /* 저장본이 깨졌으면 초기 상태로 */ }
  const s = seed();
  state.active = s.active; state.blocked = s.blocked; state.decisions = s.decisions;
}
function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify({ active: state.active, blocked: state.blocked, decisions: state.decisions })); } catch { /* 저장 불가 환경은 그냥 진행 */ }
}
function resetLearning() {
  const s = seed();
  state.active = s.active; state.blocked = s.blocked; state.decisions = s.decisions;
  state.lastValidation = null; state.rejectOpen = null;
  try { localStorage.removeItem(LS_KEY); } catch { /* noop */ }
  runSelected(); renderRules();
}

const scenarioById = (id) => SCENARIOS.find((s) => s.id === id);
const currentScenario = () => scenarioById(state.selected) || SCENARIOS[0];

// ────────────────────────────── 테마 · 언어 ──────────────────────────────

function setTheme(next) {
  theme = next === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#101b2c' : '#0a0d12');
  const btn = $('#theme-toggle');
  if (btn) {
    btn.textContent = theme === 'light' ? L('어둡게', 'Dark') : L('밝게', 'Light');
    btn.setAttribute('aria-label', theme === 'light' ? L('어두운 테마로 전환', 'Switch to dark theme') : L('밝은 테마로 전환', 'Switch to light theme'));
  }
  try { localStorage.setItem(LS_THEME, theme); } catch { /* noop */ }
}

function applyI18nStatic() {
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-i18n-source', lang);
  document.title = lang === 'en' ? 'Grant Radar Agent' : '지원사업 레이더 — Grant Radar Agent';
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', lang === 'en'
    ? 'Match a solo founder or creator profile against grant and contest notices. Only actionable notices become alerts with evidence and a shortlist card; ineligible, duplicate or closed ones are quietly skipped. Rejections become rules after regression tests.'
    : '1인 기업·창작자 프로필과 지원사업·공모전 공고를 대조해 지금 움직여야 하는 공고만 근거와 신청 준비 카드로 알리고, 부적격·중복·마감은 조용히 통과시키는 지원사업 자격 대조 에이전트.');
  const lb = $('#lang-toggle');
  if (lb) { lb.textContent = lang === 'en' ? '한국어' : 'EN'; lb.setAttribute('aria-label', lang === 'en' ? '한국어로 전환' : 'Switch to English'); }
  const pb = $('#replay-play');
  if (pb && !state.playing) pb.textContent = t('replay.play');
}

function setLang(next) {
  lang = next === 'en' ? 'en' : 'ko';
  try { localStorage.setItem(LS_LANG, lang); } catch { /* noop */ }
  try {
    const u = new URL(location.href);
    if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
    history.replaceState(null, '', u.toString());
  } catch { /* noop */ }
  applyI18nStatic();
  setTheme(theme);
  runSelected();
  renderRules();
  renderBench();
  renderReplay();
}

// ────────────────────────────── 공고 대조 화면 ──────────────────────────────

function shortTitle(s) {
  const title = lang === 'en' ? s.titleEn : s.title;
  const parts = title.split(' — ');
  return parts.length > 1 ? parts.slice(1).join(' — ') : title;
}

function renderScenarioList() {
  const box = $('#scenario-list');
  let html = '';
  for (const cat of CAT_ORDER) {
    const items = SCENARIOS.filter((s) => s.category === cat);
    if (!items.length) continue;
    html += `<div class="group">${esc(catLabel(cat))} · ${items.length}</div>`;
    for (const s of items) {
      html += `<button type="button" class="scenario-item" data-scenario="${esc(s.id)}" aria-pressed="${s.id === state.selected ? 'true' : 'false'}"><span class="sid">${esc(s.id)}</span>${esc(shortTitle(s))}</button>`;
    }
  }
  box.innerHTML = html;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
  const musts = SCENARIOS.reduce((a, s) => a + s.mustFlag.length, 0);
  const anns = SCENARIOS.reduce((a, s) => a + s.announcements.length, 0);
  $('#scenario-count-note').textContent = L(`${SCENARIOS.length}개 시나리오 · 공고 ${anns}건 · 정답 적격 알림 ${musts}건`, `${SCENARIOS.length} scenarios · ${anns} notices · ${musts} eligible alerts`);
}

function profilePanel(sc) {
  const a = sc.applicant;
  const label = lang === 'en' ? (a.labelEn || a.label) : a.label;
  const region = lang === 'en' ? (a.regionEn || a.region) : a.region;
  const field = lang === 'en' ? (a.fieldEn || a.field) : a.field;
  const revenue = a.revenue >= 100000000 ? `${+(a.revenue / 100000000).toFixed(1)}${L('억원', '00M')}` : `${Math.round(a.revenue / 10000).toLocaleString(lang === 'en' ? 'en-US' : 'ko-KR')}${L('만원', '0k')}`;
  const chips = [
    `<span class="chip neutral">${esc(entityLabel(a.entityType, lang))}</span>`,
    `<span class="chip neutral">${esc(region)}</span>`,
    `<span class="chip neutral">${L(`업력 ${a.years}년`, `${a.years} yr in business`)}</span>`,
    `<span class="chip neutral">${L(`매출 ${revenue}`, `revenue ${revenue}`)}</span>`,
    `<span class="chip neutral">${L(`만 ${a.age}세`, `age ${a.age}`)}</span>`,
    `<span class="chip neutral">${esc(field)}</span>`,
    `<span class="chip neutral">${L(`AI 비중 ${a.aiRatio == null ? '?' : `${a.aiRatio}%`}`, `AI share ${a.aiRatio == null ? '?' : `${a.aiRatio}%`}`)}</span>`,
    `<span class="chip neutral">${L('무료 공모전만', 'Free contests only')}</span>`,
  ].join('');
  const rows = [];
  for (const b of a.priorBenefits || []) {
    rows.push(`<li><span class="ci-name">${L('기수혜', 'Prior benefit')} — ${esc(lang === 'en' ? (b.programNameEn || b.programName) : b.programName)}</span><span class="ci-meta">${b.year}</span></li>`);
  }
  for (const b of a.activeApplications || []) {
    rows.push(`<li><span class="ci-name">${L('신청 중', 'In progress')} — ${esc(lang === 'en' ? (b.programNameEn || b.programName) : b.programName)}</span><span class="ci-meta">${L('현재 신청 중', 'active application')}</span></li>`);
  }
  return `<div class="notice">
    <div class="notice-head"><span class="lbl">${L('신청자 프로필', 'Applicant profile')}</span>${chips}</div>
    <p class="notice-notes">${esc(label)}${a.employees ? ` · ${L(`직원 ${a.employees}명`, `${a.employees} staff`)}` : ''}</p>
    ${rows.length ? `<ul class="notice-items">${rows.join('')}</ul>` : ''}
  </div>`;
}

function noticePanel(sc) {
  return `<div class="notice">
    <div class="notice-head"><span class="lbl">${L(`공고 ${sc.announcements.length}건 — 자격 요건`, `${sc.announcements.length} notices — eligibility rules`)}</span>
      <span class="chip neutral">${L('모두 이번 주 접수', 'all received this week')}</span></div>
  </div>`;
}

function annMeta(ann) {
  const bits = [kindLabel(ann.kind, lang)];
  if (ann.fee > 0) bits.push(L(`참가비 ${ann.fee.toLocaleString('ko-KR')}원`, `fee ₩${ann.fee.toLocaleString('en-US')}`));
  if (ann.extended) bits.push(L('마감 연장', 'extended'));
  if (ann.extraRound) bits.push(L('추가 선발', 'extra round'));
  if (ann.alreadyApplied) bits.push(L('이미 신청함', 'already applied'));
  bits.push(L(`준비물 ${ann.checklist ? ann.checklist.length : 0}가지`, `${ann.checklist ? ann.checklist.length : 0} documents`));
  return bits.join(' · ');
}

function verdictChip(finding) {
  if (!finding) return `<span class="chip neutral verdict">${L('분석 전', 'Not analyzed')}</span>`;
  if (finding.disposition === 'quiet' && finding.ruleId) return `<span class="chip quiet verdict">${esc(L('학습 규칙', 'Learned rule'))} ${esc(finding.ruleId)} · ${L('조용히', 'quiet')}</span>`;
  if (finding.disposition === 'quiet') return `<span class="chip quiet verdict">${L('조용히 통과', 'Quiet')} · ${esc(finding.runbookId)}</span>`;
  if (finding.reasonType === 'gray') return `<span class="chip warn verdict">${L('판단 갈림', 'Needs review')} · ${esc(finding.runbookId)}</span>`;
  return `<span class="chip alert verdict">${L('알림', 'Alert')} · ${esc(finding.runbookId)}</span>`;
}

function annCard(ann, finding) {
  const title = lang === 'en' ? ann.titleEn : ann.title;
  const host = lang === 'en' ? ann.hostEn : ann.host;
  const reqs = describeRequirements({
    ...ann,
    title: ann.title, titleEn: ann.titleEn, host: ann.host, hostEn: ann.hostEn,
  }, lang);
  const dl = ann.daysLeft >= 0 ? `D-${ann.daysLeft}` : `D+${-ann.daysLeft}`;
  return `<article class="ann" data-ann="${esc(ann.id)}">
    <div class="ann-head">
      <span class="eid">${esc(ann.id)}</span>
      <span class="lamount">${esc(host)}</span>
      <span class="deadline">${esc(dl)}</span>
    </div>
    <h3 class="etitle">${esc(title)}</h3>
    <div class="line-meta">${esc(annMeta(ann))}</div>
    <ul class="req-list">${reqs.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
    <div class="actions"><span class="decision-tag">${L('판정', 'Verdict')}</span>${verdictChip(finding)}</div>
  </article>`;
}

function renderScenario() {
  const sc = currentScenario();
  const res = state.last && state.last.scenarioId === sc.id ? state.last : null;
  const byAnn = {};
  if (res) res.findings.forEach((f) => { byAnn[f.annId] = f; });
  const title = lang === 'en' ? sc.titleEn : sc.title;
  $('#sc-title').textContent = `${sc.id} · ${title}`;
  const applicantLabel = lang === 'en' ? (sc.applicant.labelEn || sc.applicant.label) : sc.applicant.label;
  $('#sc-meta').textContent = {
    text: L(
      `${catLabel(sc.category)} · ${applicantLabel} · 공고 ${sc.announcements.length}건 · 정답 적격 알림 ${sc.mustFlag.length}건`,
      `${catLabel(sc.category)} · ${applicantLabel} · ${sc.announcements.length} notices · ${sc.mustFlag.length} expected eligible alert(s)`,
    ),
  }.text;
  $('#sc-profile').innerHTML = profilePanel(sc);  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
  $('#sc-notices').innerHTML = noticePanel(sc) + `<div class="ann-list">${sc.announcements.map((a) => annCard(a, byAnn[a.id])).join('')}</div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
}

function latestDecision(scenarioId, findingId) {
  for (let i = state.decisions.length - 1; i >= 0; i--) {
    const d = state.decisions[i];
    if (d.scenarioId === scenarioId && d.findingId === findingId) return d;
  }
  return null;
}

function checksTable(f) {
  const ann = f.evidence.announcement;
  const checks = f.evidence.checks || [];
  if (!checks.length) return '';
  const ck = { pass: '√', fail: '×', unknown: '?' };
  const rows = checks.map((c) => `<li class="${esc(c.status)}"><span class="ck">${ck[c.status] || '·'}</span><span>${esc(c.detail)}</span></li>`).join('');
  return `<div class="evidence-box">
    <span class="lbl">${esc(ann.title)} · ${esc(ann.host)} · ${esc(kindLabel(ann.kind, lang))} · ${ann.daysLeft >= 0 ? `D-${ann.daysLeft}` : `D+${-ann.daysLeft}`}</span>
    <ul class="check-list">${rows}</ul>
  </div>`;
}

function prepareHtml(f) {
  const p = f.prepare;
  if (!p) return '';
  return `<div class="prepare-box">
    <div class="pb-head"><span class="chip neutral">${L('신청 준비 카드', 'Shortlist card')}${p.tentative ? L(' · 제안', ' · tentative') : ''}</span><span class="pb-file">${esc(p.deadline)}</span>${p.benefit ? `<span class="pb-file">${esc(p.benefit)}</span>` : ''}</div>
    ${p.note ? `<div class="pb-note">${esc(p.note)}</div>` : ''}
    <div class="pb-body">
      <span class="lbl">${L('준비물', 'Documents')}</span>
      <ul class="checklist">${p.checklist.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <span class="del">- ${esc(p.before)}</span>
      <span class="add">+ ${esc(p.after)}</span>
    </div>
    <div class="pb-verify">${L('접수처', 'Where to apply')} — <code>${esc(p.applyTo)}</code> · ${esc(p.verify)}</div>
  </div>`;
}

function findingCard(f) {
  const sc = currentScenario();
  const dec = latestDecision(sc.id, f.id);
  const isQuiet = f.disposition === 'quiet';
  const isGray = f.reasonType === 'gray';
  const sevCls = isQuiet ? ' quiet-item' : isGray ? ' gray-item' : '';
  let badge;
  if (isQuiet) {
    badge = f.ruleId
      ? `<span class="chip quiet">${L('학습 규칙으로 조용히', 'Quiet by learned rule')}</span><span class="chip neutral">${esc(f.ruleId)}</span>`
      : `<span class="chip quiet">${L('조용히 통과', 'Quiet')}</span><span class="chip neutral">${esc(f.runbookId)}</span><span class="chip neutral">${esc(quietLabel(f.quietClass))}</span>`;
  } else {
    badge = `<span class="chip ${isGray ? 'warn' : 'alert'}">${isGray ? L('판단 갈림', 'Needs review') : L('알림', 'Alert')}</span><span class="chip neutral">${esc(f.runbookId)}</span><span class="chip neutral">${esc(reasonLabel(f.reasonType))}</span>`;
  }
  const meta = [];
  meta.push(`${f.annId} · ${f.annTitle} · ${f.host}`);
  if (isQuiet && f.quietReason) meta.push(f.quietReason);
  if (isGray && f.grayClass) meta.push(grayLabel(f.grayClass));
  let actions = '';
  if (!isQuiet) {
    if (dec && dec.decision === 'approve') {
      actions = `<div class="actions"><span class="chip ok">${L('승인됨', 'Approved')}</span><span class="decision-tag">${L('신청 준비 카드가 검토 목록에 담겼습니다 — 자동 신청 없음', 'Shortlist card added to your list — no auto-apply')}</span></div>`;
    } else {
      const blockedNote = dec && dec.decision === 'reject' && dec.accepted === false ? `<span class="chip alert">${esc(L(`거절했지만 규칙 차단됨 (${dec.ruleId || ''})`, `Rejected — ruled blocked (${dec.ruleId || ''})`))}</span>` : '';
      actions = `<div class="actions">
        <button class="btn small primary" type="button" data-action="approve" data-fid="${esc(f.id)}">${L('타당 · 신청 준비 승인', 'Valid — add to shortlist')}</button>
        <button class="btn small danger" type="button" data-action="open-reject" data-fid="${esc(f.id)}">${L('거절…', 'Reject…')}</button>
        ${blockedNote}
      </div>`;
      if (state.rejectOpen === f.id) actions += rejectBoxHtml(f);
    }
  }
  const val = state.lastValidation && state.lastValidation.scenarioId === sc.id && state.lastValidation.findingId === f.id ? validationHtml(state.lastValidation) : '';
  return `<article class="finding${sevCls}" data-fid="${esc(f.id)}" data-ann="${esc(f.annId)}">
    <div class="finding-head">${badge}<span class="title">${esc(f.title)}</span></div>
    <p class="detail">${esc(f.detail)}</p>
    ${checksTable(f)}
    ${isQuiet ? '' : prepareHtml(f)}
    <div class="meta">${esc(meta.join(' · '))}</div>
    ${actions}
    ${val}
  </article>`;
}

function rejectBoxHtml(f) {  // nextsast:ignore ULTRA-GOV-004 — reject* 함수명(단어 경계 없는 reject 정규식 오탐)
  const options = REJECT_REASONS.map((r, i) => `<label class="reason-option">
      <input type="radio" name="reason-${esc(f.id)}" value="${esc(r.code)}" ${i === 0 ? 'checked' : ''} />
      <span><span class="rl">${esc(rejectLabel(r.code, lang))}</span><span class="rh">${esc(rejectHint(r, lang))}</span></span>
    </label>`).join('');
  return `<div class="reject-box" data-reject-for="${esc(f.id)}">
    <fieldset>
      <legend>${L('왜 거절하나요? 이유가 규칙 후보가 됩니다', 'Why reject? The reason becomes a rule candidate')}</legend>
      ${options}
    </fieldset>
    <input type="text" placeholder="${L('메모(선택) — 예: 지역 우선 공고는 내가 직접 확인합니다', 'Memo (optional) — e.g. I check region-priority notices myself')}" aria-label="${L('거절 메모', 'Rejection memo')}" />
    <div class="actions">
      <button class="btn small accent" type="button" data-action="submit-reject" data-fid="${esc(f.id)}">${L('거절하고 회귀시험 돌리기', 'Reject and run regression')}</button>
      <button class="btn small ghost" type="button" data-action="cancel-reject">${L('취소', 'Cancel')}</button>
    </div>
  </div>`;
}

function validationHtml(v) {
  const val = v.validation;
  const pass = val.passed;
  const miss = val.missList && val.missList.length
    ? `<ul>${val.missList.map((m) => `<li>${esc(m.scenarioId)} ${esc(m.title)} — ${L('공고', 'notice')} ${esc(m.ann || '')} · ${esc(reasonLabel(m.type))} ${esc(m.note || '')}</li>`).join('')}</ul>` : '';
  const fixed = val.fpFixed && val.fpFixed.length
    ? `<ul>${val.fpFixed.slice(0, 4).map((x) => `<li>${esc(x.scenarioId)} · ${esc((x.text || '').slice(0, 70))}</li>`).join('')}</ul>` : '';
  return `<div class="validation ${pass ? 'pass' : 'fail'}">
    <div class="vh"><span class="chip ${pass ? 'ok' : 'alert'}">${pass ? L('규칙 활성화', 'Rule activated') : L('규칙 차단', 'Rule blocked')}</span> ${esc(v.rule.id)} · ${esc(v.rule.reasonText)}</div>
    <div class="vb">${L(`과거 ${val.cases}개 시나리오 회귀시험 — 오탐 <b>${val.fpBefore} → ${val.fpAfter}</b> (${val.fpReduced > 0 ? `-${val.fpReduced}` : '변화 없음'}) · 미탐 <b>${val.misses}</b> · ${esc(val.reason)}`, `Regression on ${val.cases} past scenarios — false positives <b>${val.fpBefore} → ${val.fpAfter}</b> (${val.fpReduced > 0 ? `-${val.fpReduced}` : 'no change'}) · misses <b>${val.misses}</b> · ${esc(val.reason)}`)}</div>
    ${miss}${fixed}
  </div>`;
}

function renderResult() {
  const root = $('#result-root');
  const res = state.last;
  if (!res) { root.innerHTML = ''; return; }
  const sc = currentScenario();
  const isApproved = (f) => { const d = latestDecision(sc.id, f.id); return d && d.decision === 'approve'; };
  const alerts = res.alerts.filter((f) => !isApproved(f));
  const approved = res.alerts.filter((f) => isApproved(f));
  const quiet = res.findings.filter((f) => f.disposition === 'quiet');
  const s = res.summary;
  const bar = `<div class="summary-bar" role="group" aria-label="${L('공고 대조 요약', 'Triage summary')}">
    <div class="cell"><div class="v">${s.announcements}</div><div class="k">${L('분석한 공고', 'Notices checked')}</div></div>
    <div class="cell"><div class="v alert">${res.alerts.length}</div><div class="k">${L('사람에게 묻는 알림', 'Alerts for you')}</div></div>
    <div class="cell"><div class="v">${s.gray}</div><div class="k">${L('판단 갈림', 'Needs review')}</div></div>
    <div class="cell"><div class="v quiet">${s.closed}</div><div class="k">${L('조용히 통과', 'Quiet')}</div></div>
    <div class="cell"><div class="v">${s.rulesApplied}</div><div class="k">${L('학습 규칙 적용', 'Learned rules applied')}</div></div>
  </div>`;
  const head = alerts.length
    ? `<div class="section-title">${L('알림 — 신청 준비 승인 대기', 'Alerts — waiting for your shortlist approval')} <span class="count">${L(`${alerts.length}건 — 높은 확신 ${alerts.filter((f) => f.reasonType !== 'gray').length} · 판단 갈림 ${alerts.filter((f) => f.reasonType === 'gray').length} · 신청 준비 카드 ${s.cards}건`, `${alerts.length} — high-confidence ${alerts.filter((f) => f.reasonType !== 'gray').length} · needs review ${alerts.filter((f) => f.reasonType === 'gray').length} · shortlist cards ${s.cards}`)}</span></div>${alerts.map(findingCard).join('')}`
    : `<div class="panel" style="margin-top: 20px"><h3 style="font-size: 17px">${L('알릴 것이 없습니다 — 지금 움직일 공고가 없습니다', 'Nothing to alert — no notice to act on now')}</h3><p class="hint" style="margin-top: 8px">${L(`이번에 조용히 통과한 공고 ${quiet.length}건은 아래에 이유와 함께 기록했습니다.`, `${quiet.length} notice(s) were quietly skipped — each with its reason below.`)}</p></div>`;
  const approvedHtml = approved.length
    ? `<div class="section-title">${L('승인한 신청 준비 카드', 'Approved shortlist cards')} <span class="count">${L(`${approved.length}건 — 검토 목록`, `${approved.length} — in your shortlist`)}</span></div>${approved.map(findingCard).join('')}` : '';
  const quietHtml = quiet.length
    ? `<div class="section-title">${L('조용히 통과한 공고', 'Quietly skipped notices')} <span class="count">${L(`${quiet.length}건 — 이유가 적힌 것만`, `${quiet.length} — with reasons`)}</span></div>${quiet.map(findingCard).join('')}` : '';
  root.innerHTML = bar + head + approvedHtml + quietHtml;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
}

function runSelected() {
  const sc = currentScenario();
  state.last = analyzeGrant(sc, { rules: state.active, lang });
  state.step = 0; state.rejectOpen = null;
  renderScenarioList(); renderScenario(); renderResult(); renderReplay(); updateHeroStats();
}

function approveFinding(fid) {  // nextsast:ignore ULTRA-GOV-004 — approve/reject* 함수명 정의(단어 경계 없는 정규식 오탐)
  const sc = currentScenario();
  const f = state.last && state.last.findings.find((x) => x.id === fid);
  if (!f) return;
  state.decisions.push({
    scenarioId: sc.id, findingId: fid, annId: f.annId, reasonType: f.reasonType,
    title: f.title, decision: 'approve', at: new Date().toISOString(),
  });
  save(); renderResult(); renderRules();
}

function submitReject(fid) {
  const sc = currentScenario();
  const f = state.last && state.last.findings.find((x) => x.id === fid);
  if (!f) return;
  const box = document.querySelector(`[data-reject-for="${fid}"]`);
  if (!box) return;
  const picked = box.querySelector('input[type="radio"]:checked');
  const reasonCode = picked ? picked.value : 'this_only';
  const memo = (box.querySelector('input[type="text"]') || {}).value || '';
  const existing = [...state.active, ...state.blocked];
  const candidate = buildRuleCandidate(f, reasonCode, memo, sc.id, existing);
  const validation = validateCandidate(candidate, SCENARIOS, state.active);
  candidate.validation = validation;
  candidate.status = validation.passed ? 'active' : 'blocked';
  state.decisions.push({
    scenarioId: sc.id, findingId: fid, annId: f.annId, reasonType: f.reasonType, title: f.title,
    decision: 'reject', reasonCode: candidate.reasonCode, reasonText: candidate.reasonText,
    ruleId: candidate.id, accepted: validation.passed, at: new Date().toISOString(),
  });
  if (validation.passed) state.active.push(candidate); else state.blocked.push(candidate);
  state.lastValidation = { scenarioId: sc.id, findingId: fid, rule: candidate, validation };
  state.rejectOpen = null;
  save();
  state.last = analyzeGrant(sc, { rules: state.active, lang });
  renderScenario(); renderResult(); renderRules(); renderReplay();
  const vbox = document.querySelector(`[data-fid="${fid}"] .validation`) || document.querySelector('.validation');
  if (vbox && vbox.scrollIntoView) vbox.scrollIntoView({ block: 'nearest' });
}

// ────────────────────────────── 재생 화면 ──────────────────────────────

function renderReplay() {
  if (!state.last) return;
  const res = state.last;
  const sc = currentScenario();
  $('#replay-scenario-note').textContent = L(
    `${sc.id} · ${lang === 'en' ? sc.titleEn : sc.title} — 도구 호출 ${res.trace.length}단계 · 총 ${res.latencyMs}ms · 알림 ${res.alerts.length} · 조용히 통과 ${res.quies.length}`,
    `${sc.id} · ${sc.titleEn} — ${res.trace.length} tool steps · ${res.latencyMs} ms total · alerts ${res.alerts.length} · quiet ${res.quies.length}`,
  );
  const list = $('#timeline-list');
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음 */ list.innerHTML = res.trace.map((tStep, i) => `<button type="button" class="tl-step" role="listitem" data-step="${i}" aria-current="${i === state.step ? 'step' : 'false'}">
      <span class="tl-num">${String(tStep.seq).padStart(2, '0')}</span>
      <span><span class="tl-tool">${esc(tStep.tool)}</span><br><span class="tl-detail">${esc(tStep.detail)}</span></span>
      <span class="tl-ms">${esc(String(tStep.ms))}ms</span>
    </button>`).join('');
  const scrub = $('#replay-scrub');
  scrub.max = String(res.trace.length - 1);
  scrub.value = String(state.step);
  $('#replay-pos').textContent = `${state.step + 1} / ${res.trace.length}`;
  const cur = res.trace[state.step];
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음 */ $('#replay-stage').innerHTML = `
    <div class="stage-step">${L('단계', 'Step')} ${String(cur.seq).padStart(2, '0')} · ${esc(cur.tool)} · ${esc(String(cur.ms))}ms</div>
    <h3>${esc(cur.label)}</h3>
    <p class="stage-detail">${esc(cur.detail)}</p>
    <pre>${esc(JSON.stringify(cur.data, null, 2))}</pre>`;
}

function setStep(i) {
  if (!state.last) return;
  const n = state.last.trace.length;
  state.step = Math.max(0, Math.min(n - 1, i));
  renderReplay();
}

function stopPlay() {
  if (state.timer) { clearInterval(state.timer); state.timer = null; }
  state.playing = false;
  const btn = $('#replay-play');
  if (btn) btn.textContent = t('replay.play');
}
function startPlay() {
  if (!state.last) return;
  if (state.playing) { stopPlay(); return; }
  state.playing = true;
  $('#replay-play').textContent = t('replay.pause');
  if (state.step >= state.last.trace.length - 1) state.step = 0;
  renderReplay();
  state.timer = setInterval(() => {
    if (state.step >= state.last.trace.length - 1) { stopPlay(); return; }
    state.step += 1;
    renderReplay();
  }, 900);
}

// ────────────────────────────── 규칙 화면 ──────────────────────────────

function scopeDesc(scope) {
  if (!scope) return '';
  if (scope.exact) {
    const g = scope.grayClass ? ` / ${grayLabel(scope.grayClass)}` : '';
    return L(
      `이 공고 한 건에만 · 시나리오 ${scope.scenarioId || ''} · 공고 ${scope.annId || ''} · ${reasonLabel(scope.reasonType) || ''}${g}`,
      `this one notice only · scenario ${scope.scenarioId || ''} · notice ${scope.annId || ''} · ${reasonLabel(scope.reasonType) || ''}${g}`,
    );
  }
  const parts = [];
  if (scope.reasonType) parts.push(L(`알림 유형 ${reasonLabel(scope.reasonType)}`, `alert type ${reasonLabel(scope.reasonType)}`));
  if (scope.grayClass) parts.push(L(`판단 갈림 분류 ${grayLabel(scope.grayClass)}`, `review class ${grayLabel(scope.grayClass)}`));
  return parts.join(' · ') || L('전체', 'all');
}

function ruleCard(r) {
  const v = r.validation;
  const stats = v ? `<div class="rule-stats">
      <span>${L('시험한 시나리오', 'Scenarios tested')} <b>${v.cases}</b></span>
      <span>${L('오탐', 'FP')} <b>${v.fpBefore} → ${v.fpAfter}</b></span>
      <span>${L('미탐', 'Misses')} <b>${v.misses}</b></span>
      <span>${v.passed ? L('판정 통과', 'Passed') : L('판정 차단', 'Blocked')}</span>
    </div>` : '';
  const cls = r.status === 'blocked' ? 'alert' : 'ok';
  const from = r.fromFinding ? L(`출처 ${r.fromFinding.scenarioId} · 공고 ${r.fromFinding.annId || ''} · ${r.fromFinding.title || ''}`, `from ${r.fromFinding.scenarioId} · notice ${r.fromFinding.annId || ''} · ${r.fromFinding.title || ''}`) : '';
  const missList = v && v.missList && v.missList.length
    ? `<div class="vb" style="margin-top: 8px"><b>${L('차단 사유 — 놓치게 되는 정답 적격 공고', 'Why it was blocked — eligible notices it would miss')}</b><ul>${v.missList.map((m) => `<li>${esc(m.scenarioId)} ${esc(m.title)} · ${L('공고', 'notice')} ${esc(m.ann || '')} ${esc(reasonLabel(m.type))} ${esc(m.note || '')}</li>`).join('')}</ul></div>` : '';
  const fixed = v && v.fpFixed && v.fpFixed.length
    ? `<div class="vb" style="margin-top: 8px"><b>${L('조용히 내려간 오탐', 'False positives turned quiet')}</b><ul>${v.fpFixed.slice(0, 5).map((x) => `<li>${esc(x.scenarioId)} ${esc((x.text || '').slice(0, 80))}</li>`).join('')}</ul></div>` : '';
  return `<article class="rule">
    <div class="rule-head"><span class="rule-id">${esc(r.id)}</span><span class="chip ${cls}">${r.status === 'blocked' ? L('차단됨', 'Blocked') : L('활성', 'Active')}</span><strong>${esc(r.reasonText)}</strong></div>
    <div class="rule-scope">${L('규칙 범위', 'Rule scope')} — ${esc(scopeDesc(r.scope))}</div>
    <div class="why">${from}</div>
    ${stats}${missList}${fixed}
  </article>`;
}

function renderRules() {
  $('#active-count').textContent = L(`${state.active.length}건`, `${state.active.length}`);
  $('#blocked-count').textContent = L(`${state.blocked.length}건`, `${state.blocked.length}`);
  $('#active-rules').innerHTML = state.active.length ? state.active.map(ruleCard).join('') : `<p class="empty">${L('활성 규칙이 없습니다.', 'No active rules.')}</p>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
  $('#blocked-rules').innerHTML = state.blocked.length ? state.blocked.map(ruleCard).join('') : `<p class="empty">${L('차단된 후보가 없습니다.', 'No blocked candidates.')}</p>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
  const eps = BENCHMARK.learning.episodes;
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음 */ $('#learning-log').innerHTML = eps.map((e) => `<article class="rule">
      <div class="rule-head"><span class="rule-id">${esc(e.scenarioId)}</span><span class="chip ${e.accepted ? 'ok' : 'alert'}">${e.accepted ? L('규칙 활성화', 'Rule activated') : L('규칙 차단', 'Rule blocked')}</span><span class="chip neutral">${esc(rejectLabel(e.reasonCode, lang))}</span>${e.ruleId ? `<span class="rule-id">${esc(e.ruleId)}</span>` : ''}<strong>${esc(e.message)}</strong></div>
      <p class="why">${esc(e.why)}</p>
    </article>`).join('');
  const ds = state.decisions.slice().reverse();
  $('#decision-count').textContent = L(`${state.decisions.length}건`, `${state.decisions.length}`);
  $('#decision-log').innerHTML = ds.length  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
    ? ds.map((d) => `<article class="rule"><div class="rule-head"><span class="rule-id">${esc(d.scenarioId)}</span><span class="chip ${d.decision === 'approve' ? 'ok' : d.accepted === false ? 'alert' : 'warn'}">${d.decision === 'approve' ? L('승인', 'Approved') : d.accepted === false ? L('거절 · 규칙 차단', 'Rejected · rule blocked') : L('거절 · 규칙 활성', 'Rejected · rule active')}</span><strong>${esc(d.title || '')}</strong>${d.ruleId ? `<span class="rule-id">${esc(d.ruleId)}</span>` : ''}</div><p class="why">${esc(d.reasonText || '')} · ${esc((d.at || '').slice(0, 19).replace('T', ' '))}</p></article>`).join('')
    : `<p class="empty">${L('아직 사람이 내린 결정이 없습니다. 공고 대조 화면에서 알림을 승인하거나 거절해 보세요.', 'No human decisions yet. Approve or reject an alert on the Triage screen.')}</p>`;
}

// ────────────────────────────── 벤치마크 화면 ──────────────────────────────

function pct(x) { return `${(x * 100).toFixed(1)}%`; }

function renderBench() {
  const b = BENCHMARK;
  const s = b.systems;
  const sys = [s.baseline, s.agentBase, s.agentLearned];
  const names = {
    baseline: L('단순 Baseline (공고문 키워드 매칭)', 'Simple baseline (notice keyword match)'),
    'agent-base': L('에이전트 · 기본 규칙', 'Agent · base rules'),
    'agent-learned': L('에이전트 · 학습 규칙 후', 'Agent · after learned rules'),
  };
  $('#bench-note').textContent = L(
    `코퍼스 ${b.corpus.scenarios}개 시나리오 · 공고 ${b.corpus.announcements}건 · 정답 적격 알림 ${b.corpus.mustFlag}건 · 시스템마다 ${b.repeat}회 반복(총 ${b.repeat * b.corpus.scenarios}회/시스템) · ${(b.generatedAt || '').slice(0, 10)} 실측`,
    `Corpus: ${b.corpus.scenarios} scenarios · ${b.corpus.announcements} notices · ${b.corpus.mustFlag} expected eligible alerts · ${b.repeat} repeats per system (${b.repeat * b.corpus.scenarios} runs/system) · measured ${(b.generatedAt || '').slice(0, 10)}`,
  );
  const rows = sys.map((x) => `<tr class="${x.name === 'agent-learned' ? 'best' : ''}">
      <td><b>${esc(names[x.name])}</b></td>
      <td class="num">${x.precision.toFixed(3)}</td><td class="num">${x.recall.toFixed(3)}</td><td class="num"><b>${x.f1.toFixed(3)}</b></td>
      <td class="num">${x.tp}</td><td class="num">${x.fp}</td><td class="num">${x.fn}</td>
      <td class="num">${pct(x.falseAlarmRate)}</td><td class="num">${x.latencyMs.median.toFixed(2)}</td><td class="num">${x.latencyMs.p95.toFixed(2)}</td>
    </tr>`).join('');
  const bar = (label, value, cls) => `<div class="bar-row"><span>${esc(label)}</span><span class="bar-track"><span class="bar-fill ${cls}" style="display:block;width:${Math.round(value * 100)}%"></span></span><span class="bv">${value.toFixed(3)}</span></div>`;
  const runs = s.agentLearned.perRun.map((r, i) => `<tr><td class="num">${i + 1}</td><td class="num">${r.precision.toFixed(3)}</td><td class="num">${r.recall.toFixed(3)}</td><td class="num">${r.f1.toFixed(3)}</td><td class="num">${r.tp}</td><td class="num">${r.fp}</td><td class="num">${r.fn}</td><td class="num">${r.meanLatencyMs.toFixed(3)}</td></tr>`).join('');
  const ps = (sysName, i) => { const x = s[sysName].perScenario[i]; return `${x.fp}/${x.fn}`; };
  const tableRows = SCENARIOS.map((sc, i) => {
    const cat = catLabel(sc.category);
    const a = s.agentLearned.perScenario[i];
    const mark = a.fp || a.fn ? ' style="background: var(--warn-soft)"' : '';
    return `<tr${mark}><td class="num">${esc(sc.id)}</td><td class="wrap">${esc(lang === 'en' ? sc.titleEn : sc.title)}</td><td>${esc(cat)}</td><td class="num">${ps('baseline', i)}</td><td class="num">${ps('agentBase', i)}</td><td class="num">${ps('agentLearned', i)}</td></tr>`;
  }).join('');
  const learnRows = b.learning.episodes.map((e) => `<tr><td class="num">${esc(e.scenarioId)}</td><td class="num">${esc(e.annId || '')}</td><td>${esc(rejectLabel(e.reasonCode, lang))}</td><td>${e.accepted ? L('활성화 ', 'activated ') + esc(e.ruleId || '') : L('차단 ', 'blocked ') + esc(e.ruleId || '')}</td><td class="wrap">${esc(e.message)}</td></tr>`).join('');
  const catChips = Object.entries(b.corpus.byCategory).map(([k, v]) => `<span class="chip neutral">${esc(catLabel(k))} ${v}</span>`).join(' ');
  const typeChips = Object.entries(b.corpus.mustByType).map(([k, v]) => `<span class="chip neutral">${esc(reasonLabel(k))} ${v}</span>`).join(' ');
  const quietChips = Object.entries(b.corpus.quietByClass).map(([k, v]) => `<span class="chip neutral">${esc(quietLabel(k))} ${v}</span>`).join(' ');
  const grayChips = Object.entries(b.corpus.grayByClass || {}).map(([k, v]) => `<span class="chip neutral">${esc(grayLabel(k))} ${v}</span>`).join(' ');
  const lat = s.agentLearned.latencyMs;
  const baseLat = s.baseline.latencyMs;
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음 */ $('#bench-root').innerHTML = `
    <div class="panel">
      <div class="panel-head"><h2 style="font-size: 20px">${L(`세 시스템 비교 — 같은 ${b.corpus.scenarios}개 시나리오, 같은 채점`, `Three systems — the same ${b.corpus.scenarios} scenarios, the same scoring`)}</h2><span class="note">${L('오알람률 = 오탐 / 전체 알림 (불필요한 알림률)', 'False alarm rate = FP / all alerts')}</span></div>
      <div class="table-wrap"><table>
        <thead><tr><th>${L('시스템', 'System')}</th><th class="num">${L('정밀도', 'Precision')}</th><th class="num">${L('재현율', 'Recall')}</th><th class="num">F1</th><th class="num">TP</th><th class="num">FP</th><th class="num">FN</th><th class="num">${L('오알람률', 'False alarm')}</th><th class="num">${L('지연 중앙(ms)', 'Latency median (ms)')}</th><th class="num">p95(ms)</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <div class="bars" style="margin-top: 20px">
        ${bar(names.baseline, s.baseline.f1, 'b1')}
        ${bar(names.agentBase, s.agentBase.f1, 'b2')}
        ${bar(names.agentLearned, s.agentLearned.f1, 'b3')}
      </div>
      <div class="legend"><span><i style="background: var(--accent)"></i>${L('Baseline F1', 'Baseline F1')}</span><span><i style="background: var(--warn)"></i>${L('에이전트 기본 F1', 'Agent base F1')}</span><span><i style="background: var(--ok)"></i>${L('에이전트 학습 후 F1', 'Agent learned F1')}</span></div>
      <p class="hint" style="margin-top: 12px">${L(
        `기본 규칙만으로도 정답 적격 알림 ${s.agentBase.tp}건을 모두 잡고(재현율 ${s.agentBase.recall.toFixed(2)}), 남은 오탐 ${s.agentBase.fp}건(지역 우선·중복 확인·AI 비중 경계) 중 사람이 거절한 두 사유가 규칙이 되어 ${s.agentLearned.fp}건으로 줄었습니다. Baseline 은 공고문에 관심 키워드나 ‘모집·공모’가 보이면 자격을 가리지 않고 올려 조용히 통과할 공고 ${s.baseline.fp}건을 오탐으로 내고, 키워드가 없는 공고문의 적격 ${s.baseline.fn}건은 놓칩니다.`,
        `Even the base rules catch all ${s.agentBase.tp} eligible alerts (recall ${s.agentBase.recall.toFixed(2)}); the remaining ${s.agentBase.fp} false positives (region priority, duplicate check, AI share near the limit) drop to ${s.agentLearned.fp} once two human rejections become rules. The baseline raises every notice whose text mentions an interest keyword or “contest”, flagging ${s.baseline.fp} notices that should stay quiet, and misses ${s.baseline.fn} eligible notices whose text has no keyword.`,
      )}</p>
    </div>

    <div class="panel">
      <div class="panel-head"><h2 style="font-size: 20px">${L('코퍼스 구성', 'Corpus')}</h2><span class="note">${L(`공고 ${b.corpus.announcements}건 · 정답 적격 ${b.corpus.mustFlag}건 · 조용히 통과 ${b.corpus.quietAnns}건 · 판단 갈림 ${b.corpus.grayAlerts}건`, `${b.corpus.announcements} notices · ${b.corpus.mustFlag} eligible · ${b.corpus.quietAnns} quiet · ${b.corpus.grayAlerts} needs review`)}</span></div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">${catChips}</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px">${typeChips}</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px">${quietChips}</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px">${grayChips}</div>
      <p class="hint" style="margin-top: 12px">${L('정답 적격 알림(mustFlag)은 자격 충족(W1)·마감 임박(W2)·재신청 가능(W3)·추가 모집·마감 연장(W4)입니다. 그 밖의 알림 — 판단 갈림을 포함해 — 모두 오탐(FP)으로 셉니다.', 'Expected eligible alerts (mustFlag) are W1 eligible, W2 closing soon, W3 reapply window, W4 extra round / extended. Any other alert — including needs-review — counts as a false positive.')}</p>
    </div>

    <div class="panel">
      <div class="panel-head"><h2 style="font-size: 20px">${L(`다회 반복 — 에이전트(학습 후) ${b.repeat}회`, `Repeated runs — agent (learned) × ${b.repeat}`)}</h2><span class="note">${L(`지연 평균 ${lat.mean.toFixed(3)}ms ± ${lat.sd.toFixed(3)}ms · 범위 ${lat.min.toFixed(2)}–${lat.max.toFixed(2)}ms`, `Latency mean ${lat.mean.toFixed(3)} ms ± ${lat.sd.toFixed(3)} ms · range ${lat.min.toFixed(2)}–${lat.max.toFixed(2)} ms`)}</span></div>
      <div class="table-wrap"><table>
        <thead><tr><th class="num">${L('회차', 'Run')}</th><th class="num">${L('정밀도', 'Precision')}</th><th class="num">${L('재현율', 'Recall')}</th><th class="num">F1</th><th class="num">TP</th><th class="num">FP</th><th class="num">FN</th><th class="num">${L('시나리오 평균 지연(ms)', 'Mean latency per scenario (ms)')}</th></tr></thead>
        <tbody>${runs}</tbody>
      </table></div>
      <p class="hint" style="margin-top: 12px">${L('판단은 결정적이라 정밀도·재현율은 회차마다 같습니다. 지연만 회차마다 달라집니다.', 'Decisions are deterministic, so precision and recall are identical each run; only latency varies.')} ${L(`Baseline 지연 중앙 ${baseLat.median.toFixed(2)}ms — 에이전트는 1ms 아래입니다.`, `Baseline latency median ${baseLat.median.toFixed(2)} ms — the agent stays under 1 ms.`)}</p>
    </div>

    <div class="panel">
      <div class="panel-head"><h2 style="font-size: 20px">${L('시나리오별 오탐/미탐 (FP/FN)', 'False positives / misses per scenario (FP/FN)')}</h2><span class="note">${L('노란 줄 = 학습 후에도 남은 오탐 1건(AI 비중 경계)', 'Highlighted row = the 1 false positive left after learning (AI share near limit)')}</span></div>
      <div class="table-wrap"><table>
        <thead><tr><th class="num">ID</th><th>${L('시나리오', 'Scenario')}</th><th>${L('분류', 'Category')}</th><th class="num">Baseline</th><th class="num">${L('에이전트 기본', 'Agent base')}</th><th class="num">${L('에이전트 학습 후', 'Agent learned')}</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table></div>
    </div>

    <div class="panel">
      <div class="panel-head"><h2 style="font-size: 20px">${L('거절 → 규칙 → 회귀시험 기록', 'Reject → rule → regression record')}</h2><span class="note">${L(`스크립트 에피소드 3건 — ${b.repeat}회 반복에서 매번 같은 결과`, `3 scripted episodes — same result on every one of ${b.repeat} repeats`)}</span></div>
      <div class="table-wrap"><table>
        <thead><tr><th class="num">${L('시나리오', 'Scenario')}</th><th class="num">${L('공고', 'Notice')}</th><th>${L('거절 사유', 'Reason')}</th><th>${L('판정', 'Verdict')}</th><th>${L('회귀시험 결과', 'Regression result')}</th></tr></thead>
        <tbody>${learnRows}</tbody>
      </table></div>
      <p class="hint" style="margin-top: 12px">${L('세 번째 거절은 G13 A1 웹툰 창작 지원 알림을 넘기려 한 시도입니다. 그대로 규칙이 되면 그 공고를 놓치게 되어 미탐 1건으로 차단됩니다.', 'The third rejection tries to skip the G13 A1 Webtoon Creation Grant alert. As a rule it would miss that notice, so it is blocked with 1 miss.')}</p>
    </div>`;
}

// ────────────────────────────── 공통 ──────────────────────────────

function updateHeroStats() {
  const s = BENCHMARK.systems;
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음 */ $('#hero-stats').innerHTML = `
    <div class="cell"><div class="v">${s.agentLearned.f1.toFixed(3)}</div><div class="k">${L('에이전트 F1 (학습 규칙 후)', 'Agent F1 (after learned rules)')}</div></div>
    <div class="cell"><div class="v">${s.baseline.f1.toFixed(3)}</div><div class="k">${L('단순 Baseline F1', 'Simple baseline F1')}</div></div>
    <div class="cell"><div class="v">${s.agentLearned.tp} / ${BENCHMARK.corpus.mustFlag}</div><div class="k">${L(`정답 적격 재현 (미탐 ${s.agentLearned.fn})`, `Eligible alerts found (misses ${s.agentLearned.fn})`)}</div></div>
    <div class="cell"><div class="v">${BENCHMARK.repeat}${L('회', '×')}</div><div class="k">${L(`반복 실측 · ${BENCHMARK.corpus.scenarios}개 시나리오`, `Repeated runs · ${BENCHMARK.corpus.scenarios} scenarios`)}</div></div>`;
}

function showView(name) {
  const views = ['triage', 'replay', 'rules', 'benchmark', 'how'];
  if (!views.includes(name)) name = 'triage';
  state.view = name;
  for (const v of views) {
    const sec = document.getElementById(`view-${v}`);
    if (sec) sec.hidden = v !== name;
  }
  document.querySelectorAll('[data-view-link]').forEach((a) => {
    if (a.dataset.viewLink === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  if (name === 'replay') renderReplay();
  if (name === 'rules') renderRules();
  if (name === 'benchmark') renderBench();
  if (name !== 'replay') stopPlay();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function onRoute() {
  const h = (location.hash || '#triage').replace('#', '');
  showView(h);
}

// ────────────────────────────── 이벤트 연결 ──────────────────────────────

function bindEvents() {
  $('#scenario-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-scenario]');
    if (!btn) return;
    state.selected = btn.dataset.scenario;
    state.last = null; state.lastValidation = null; state.rejectOpen = null;
    renderScenarioList(); renderScenario();
    $('#result-root').innerHTML = `<div class="panel" style="margin-top: 20px"><p class="hint">${L('시나리오를 골랐습니다. <b>공고 대조 실행</b>을 누르면 공고 요건과 프로필을 대조합니다.', 'Scenario selected. Press <b>Run triage</b> to match the notice rules against the profile.')}</p></div>`;  // nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(SCENARIOS)·esc() 처리 값만 템플릿에 넣음 — 사용자 입력 없음
  });
  $('#run-btn').addEventListener('click', () => { runSelected(); });
  $('#reset-state-btn').addEventListener('click', () => { resetLearning(); });
  $('#rules-reset-btn').addEventListener('click', () => { resetLearning(); });

  $('#result-root').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'approve') approveFinding(btn.dataset.fid);
    else if (action === 'open-reject') { state.rejectOpen = btn.dataset.fid; renderResult(); }
    else if (action === 'cancel-reject') { state.rejectOpen = null; renderResult(); }
    else if (action === 'submit-reject') submitReject(btn.dataset.fid);
  });

  $('#timeline-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-step]');
    if (!btn) return;
    stopPlay();
    setStep(Number(btn.dataset.step));
  });
  $('#replay-scrub').addEventListener('input', (e) => { stopPlay(); setStep(Number(e.target.value)); });
  $('#replay-play').addEventListener('click', startPlay);
  $('#replay-prev').addEventListener('click', () => { stopPlay(); setStep(state.step - 1); });
  $('#replay-next').addEventListener('click', () => { stopPlay(); setStep(state.step + 1); });

  $('#theme-toggle').addEventListener('click', () => { setTheme(theme === 'light' ? 'dark' : 'light'); });
  $('#lang-toggle').addEventListener('click', () => { setLang(lang === 'en' ? 'ko' : 'en'); });

  window.addEventListener('hashchange', onRoute);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.rejectOpen) { state.rejectOpen = null; renderResult(); }
  });
}

function init() {
  // 언어: 주소의 ?lang=en → 저장된 값 → 한국어
  let qLang = null;
  try { qLang = new URL(location.href).searchParams.get('lang'); } catch { /* noop */ }
  let savedLang = null;
  try { savedLang = localStorage.getItem(LS_LANG); } catch { /* noop */ }
  lang = (qLang || savedLang) === 'en' ? 'en' : 'ko';
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(LS_THEME); } catch { /* noop */ }
  theme = savedTheme === 'light' ? 'light' : 'dark';

  loadSaved();
  applyI18nStatic();
  setTheme(theme);
  bindEvents();
  updateHeroStats();
  renderScenarioList();
  const sc = currentScenario();
  state.last = analyzeGrant(sc, { rules: state.active, lang });
  state.step = 0;
  renderScenario();
  renderResult();
  renderRules();
  renderBench();
  renderReplay();
  onRoute();
  window.__UIA_READY__ = { version: VERSION, scenarios: SCENARIOS.length, activeRules: state.active.length, lang, theme };
}

init();
