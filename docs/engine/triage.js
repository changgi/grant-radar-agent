// 지원사업 레이더 — 1인 기업·창작자 자격 대조 에이전트 핵심 (브라우저·Node 공용, 의존성 0)
// 신청자 프로필 1명과 지원사업·공모전 공고 4건을 받아
// ① 지금 움직여야 하는 공고(적격 · 마감 임박 · 재신청 · 추가모집/연장)만 근거·신청 준비 카드와 함께 Alert
// ② 부적격·마감·중복·기수혜·유료 참가비는 이유와 함께 Quiet(무음)
// ③ 조건이 걸리는 공고(지역 우선 · 중복 확인 · 기수혜 확인 · AI 비중 경계)는 판단 갈림으로 사람에게 묻는다
// 파이프라인의 판단 과정을 9단계 trace 로 남긴다. 신청·포기 결정은 사람 승인(HITL) 뒤에만 한다.

import { nfc, squeeze, clip, won } from './text.js';
import {
  REASON_LABELS, REASON_LABELS_EN, QUIET_LABELS, QUIET_LABELS_EN, GRAY_LABELS, GRAY_LABELS_EN,
  GRAY_REASONS, GRAY_REASONS_EN, QUIET_REASONS, QUIET_REASONS_EN,
} from './lexicon.js';

export const VERSION = '1.0.0';
export const CURRENT_YEAR = 2026;

const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
const round = (x) => Math.round(x * 100) / 100;
const L = (lang, ko, en) => (lang === 'en' ? en : ko);

const ENTITY_LABELS = { pre: ['예비창업자', 'Pre-founder'], sole: ['개인사업자', 'Sole proprietor'], corp: ['법인', 'Corporation'] };
export function entityLabel(type, lang = 'ko') {
  const e = ENTITY_LABELS[type] || [type, type];
  return lang === 'en' ? e[1] : e[0];
}
const KIND_LABELS = { '지원사업': 'Grant', '공모전': 'Contest', '해커톤': 'Hackathon', '바우처': 'Voucher', 'R&D': 'R&D' };
export function kindLabel(kind, lang = 'ko') {
  return lang === 'en' ? (KIND_LABELS[kind] || kind) : kind;
}

// ───────────────────────────── 상태 머신 ─────────────────────────────
// 공고 하나가 거치는 상태 전이. 파이프라인은 이 표에 있는 전이만 허용한다.

export const STATE_MACHINE = {
  initial: 'ingested',
  states: ['ingested', 'normalized', 'parsed', 'matched', 'signalized', 'scored', 'triaged', 'policy_checked', 'alert_pending', 'closed', 'approved', 'rejected'],
  transitions: {
    ingested: ['normalized'],
    normalized: ['parsed'],
    parsed: ['matched'],
    matched: ['signalized'],
    signalized: ['scored'],
    scored: ['triaged'],
    triaged: ['policy_checked'],
    policy_checked: ['alert_pending', 'closed'],
    alert_pending: ['approved', 'rejected'],
    closed: [],
    approved: [],
    rejected: [],
  },
};

function walkStates(steps) {
  let cur = STATE_MACHINE.initial;
  const path = [cur];
  for (const next of steps) {
    const allowed = STATE_MACHINE.transitions[cur] || [];
    if (!allowed.includes(next)) throw new Error(`invalid state transition ${cur} → ${next}`);
    cur = next;
    path.push(cur);
  }
  return path;
}

// ───────────────────────────── 런북 규칙표 ─────────────────────────────

export const RUNBOOK = [
  { id: 'Q1', kind: 'quiet', quietClass: 'closed', name: '마감된 공고', when: '마감일이 지나 접수가 끝남' },
  { id: 'Q2', kind: 'quiet', quietClass: 'region', name: '소재지·지역 제한', when: '내 소재지가 대상 지역 밖(우선 공고 아님)' },
  { id: 'Q3', kind: 'quiet', quietClass: 'career', name: '업력 조건', when: '업력이 최소·최대 범위 밖' },
  { id: 'Q4', kind: 'quiet', quietClass: 'scale', name: '매출·규모 조건', when: '매출 상한 또는 직원 수 상한을 넘음' },
  { id: 'Q5', kind: 'quiet', quietClass: 'audience', name: '대상(연령·법인형태·분야)', when: '연령·법인형태·분야 등 대상 조건에 맞지 않음' },
  { id: 'Q6', kind: 'quiet', quietClass: 'prior', name: '기수혜·중복 제한', when: '동일 사업 수혜 이력이 제한 기간 안이거나 이미 신청함' },
  { id: 'Q7', kind: 'quiet', quietClass: 'ai_rule', name: 'AI 비중·출품 규정', when: '출품작 AI 생성 비중이 상한·하한을 벗어남' },
  { id: 'Q8', kind: 'quiet', quietClass: 'paid_fee', name: '유료 참가비', when: '참가비가 있는 공모전 — 무료 공모전만 찾는 설정' },
  { id: 'W1', kind: 'alert', reasonType: 'eligible', name: '자격 충족', when: '모든 필수 요건을 통과하고 마감 전 — 지금 신청 가능' },
  { id: 'W2', kind: 'alert', reasonType: 'deadline', name: '마감 임박(D-3 이내)', when: '자격 충족이며 마감이 3일 이내' },
  { id: 'W3', kind: 'alert', reasonType: 'reapply', name: '기수혜 제한 경과 · 재신청 가능', when: '같은 사업 수혜 후 제한 기간이 지나 다시 신청할 수 있음' },
  { id: 'W4', kind: 'alert', reasonType: 'extended', name: '추가 모집·마감 연장', when: '추가 모집이거나 마감이 연장되어 신청 창이 다시 열림' },
  { id: 'G1', kind: 'gray', reasonType: 'gray', name: '판단 갈림', when: '지역 우선·중복 확인·기수혜 확인·AI 비중 경계 — 사람이 정함' },
];

const ALERT_RUNBOOK = { eligible: 'W1', deadline: 'W2', reapply: 'W3', extended: 'W4' };
const ALERT_HIGH = new Set(['deadline', 'reapply', 'extended']);
const QUIET_RUNBOOK = { closed: 'Q1', region: 'Q2', career: 'Q3', scale: 'Q4', audience: 'Q5', prior: 'Q6', ai_rule: 'Q7', paid_fee: 'Q8' };

// ───────────────────────────── 정규화 ─────────────────────────────

export function normalizeApplicant(a, lang = 'ko') {
  const x = a || {};
  return {
    id: nfc(x.id || 'P1'),
    label: nfc(x.label || ''),
    labelEn: nfc(x.labelEn || ''),
    entityType: x.entityType || 'sole',
    region: nfc(x.region || ''),
    regionEn: nfc(x.regionEn || ''),
    age: x.age == null ? null : Number(x.age),
    years: Number(x.years || 0),
    revenue: Number(x.revenue || 0),
    employees: Number(x.employees || 0),
    field: nfc(x.field || ''),
    fieldEn: nfc(x.fieldEn || ''),
    aiRatio: x.aiRatio == null ? null : Number(x.aiRatio),
    priorBenefits: (Array.isArray(x.priorBenefits) ? x.priorBenefits : []).map((b) => ({
      programId: nfc(b.programId || ''), programName: nfc(b.programName || ''), programNameEn: nfc(b.programNameEn || b.programName || ''), year: Number(b.year || 0),
    })),
    activeApplications: (Array.isArray(x.activeApplications) ? x.activeApplications : []).map((b) => ({
      programId: nfc(b.programId || ''), programName: nfc(b.programName || ''), programNameEn: nfc(b.programNameEn || b.programName || ''),
    })),
    freeOnly: x.freeOnly === true,
    interests: (Array.isArray(x.interests) ? x.interests : []).map((s) => nfc(s)),
  };
}

export function normalizeAnnouncement(an, i) {
  const x = an || {};
  const c = x.criteria || {};
  const num = (v) => (v == null || v === '' ? null : Number(v));
  return {
    id: nfc(x.id || `A${i + 1}`),
    title: nfc(x.title || ''),
    titleEn: nfc(x.titleEn || x.title || ''),
    host: nfc(x.host || ''),
    hostEn: nfc(x.hostEn || x.host || ''),
    kind: nfc(x.kind || '지원사업'),
    daysLeft: Number.isFinite(Number(x.daysLeft)) ? Number(x.daysLeft) : 0,
    fee: Number(x.fee || 0),
    extended: x.extended === true,
    extraRound: x.extraRound === true,
    alreadyApplied: x.alreadyApplied === true,
    benefit: nfc(x.benefit || ''),
    benefitEn: nfc(x.benefitEn || x.benefit || ''),
    applyTo: nfc(x.applyTo || ''),
    applyToEn: nfc(x.applyToEn || x.applyTo || ''),
    caution: nfc(x.caution || ''),
    cautionEn: nfc(x.cautionEn || x.caution || ''),
    lines: (Array.isArray(x.lines) ? x.lines : []).map(nfc),
    linesEn: (Array.isArray(x.linesEn) ? x.linesEn : []).map(nfc),
    checklist: (Array.isArray(x.checklist) ? x.checklist : []).map(nfc),
    checklistEn: (Array.isArray(x.checklistEn) ? x.checklistEn : x.checklist || []).map(nfc),
    criteria: {
      region: c.region ? {
        allowed: (c.region.allowed || []).map(nfc),
        allowedEn: (c.region.allowedEn || c.region.allowed || []).map(nfc),
        priority: c.region.priority === true,
      } : null,
      entityTypes: Array.isArray(c.entityTypes) ? c.entityTypes.map(nfc) : null,
      yearsMin: num(c.yearsMin),
      yearsMax: num(c.yearsMax),
      revenueMax: num(c.revenueMax),
      ageMin: num(c.ageMin),
      ageMax: num(c.ageMax),
      employeesMax: num(c.employeesMax),
      fields: Array.isArray(c.fields) ? c.fields.map(nfc) : null,
      fieldsEn: Array.isArray(c.fieldsEn) ? c.fieldsEn.map(nfc) : (Array.isArray(c.fields) ? c.fields.map(nfc) : null),
      priorBenefit: c.priorBenefit ? {
        programId: nfc(c.priorBenefit.programId || ''),
        programName: nfc(c.priorBenefit.programName || ''),
        programNameEn: nfc(c.priorBenefit.programNameEn || c.priorBenefit.programName || ''),
        withinYears: Number(c.priorBenefit.withinYears == null ? 3 : c.priorBenefit.withinYears),
      } : null,
      duplicateApplication: c.duplicateApplication === true || c.duplicateApplication === 'restricted',
      aiRatioMax: num(c.aiRatioMax),
      aiRatioMin: num(c.aiRatioMin),
    },
  };
}

// ───────────────────────────── 요건 문장 (화면·trace 공용) ─────────────────────────────

/** 공고의 자격 요건을 사람이 읽는 문장 목록으로 — lang 에 맞춰 한국어/영어 */
export function describeRequirements(ann, lang = 'ko') {
  const c = ann.criteria || {};
  const out = [];
  const en = lang === 'en';
  out.push(en ? `Deadline: ${ann.daysLeft >= 0 ? `D-${ann.daysLeft}` : `D+${-ann.daysLeft}`}` : `마감: ${ann.daysLeft >= 0 ? `D-${ann.daysLeft}` : `D+${-ann.daysLeft}`}`);
  if (c.region) {
    const names = en ? (c.region.allowedEn || c.region.allowed) : c.region.allowed;
    const pri = c.region.priority;
    out.push(en
      ? `Region: ${names.join(' · ')}${pri ? ' (locals prioritized, others may apply)' : ' only'}`
      : `소재지: ${names.join(' · ')}${pri ? ' (거주자 우선, 타 지역도 신청 가능)' : ' 소재'}`);
  }
  if (c.entityTypes) out.push(en ? `Entity: ${c.entityTypes.map((t) => entityLabel(t, 'en')).join(' · ')}` : `대상 법인형태: ${c.entityTypes.map((t) => entityLabel(t, 'ko')).join(' · ')}`);
  if (c.yearsMin != null || c.yearsMax != null) {
    const lo = c.yearsMin == null ? 0 : c.yearsMin;
    const hi = c.yearsMax == null ? null : c.yearsMax;
    out.push(en ? `Business age: ${lo}${hi == null ? ' yrs or more' : `–${hi} yrs`}` : `업력: ${lo}${hi == null ? '년 이상' : `~${hi}년`}`);
  }
  if (c.revenueMax != null) out.push(en ? `Revenue: up to ₩${Math.round(c.revenueMax / 10000).toLocaleString('en-US')}0k` : `연 매출: ${won(c.revenueMax)} 이하`);
  if (c.ageMin != null || c.ageMax != null) {
    out.push(en ? `Age: ${c.ageMin != null ? c.ageMin : 'any'}–${c.ageMax != null ? c.ageMax : 'any'}` : `연령: 만 ${c.ageMin != null ? c.ageMin : 0}~${c.ageMax != null ? c.ageMax : '제한 없음'}세`);
  }
  if (c.employeesMax != null) out.push(en ? `Employees: up to ${c.employeesMax}` : `직원 수: ${c.employeesMax}명 이하`);
  if (c.fields) out.push(en ? `Field: ${(c.fieldsEn || c.fields).join(' · ')}` : `분야: ${c.fields.join(' · ')}`);
  if (c.priorBenefit) {
    const nm = en ? (c.priorBenefit.programNameEn || c.priorBenefit.programName || c.priorBenefit.programId) : (c.priorBenefit.programName || c.priorBenefit.programId);
    out.push(en ? `Prior benefit: same program (${nm}) excluded within ${c.priorBenefit.withinYears} yrs` : `기수혜 제한: 같은 사업(${nm}) ${c.priorBenefit.withinYears}년 내 재수혜 제외`);
  }
  if (c.duplicateApplication) out.push(en ? 'Duplicate: no other government grant application in progress' : '중복 지원: 타 정부지원사업 중복 지원 불가');
  if (c.aiRatioMax != null) out.push(en ? `AI share: at most ${c.aiRatioMax}% of the work` : `출품 규정: AI 생성물 비중 ${c.aiRatioMax}% 이하`);
  if (c.aiRatioMin != null) out.push(en ? `AI share: at least ${c.aiRatioMin}% of the work` : `출품 규정: AI 생성물 비중 ${c.aiRatioMin}% 이상`);
  if (ann.fee > 0) out.push(en ? `Entry fee: ₩${ann.fee.toLocaleString('en-US')}` : `참가비: ${won(ann.fee)}`);
  if (ann.extended) out.push(en ? 'Deadline extended' : '마감 연장 공고');
  if (ann.extraRound) out.push(en ? 'Extra round of recruitment' : '추가 모집 공고');
  return out;
}

// ───────────────────────────── 신호 추출 ─────────────────────────────
// 공고 요건과 신청자 프로필을 요건별로 맞대어 통과·불충족·확인 필요를 가른다.

export function deriveSignals(sc, ann) {
  const p = sc.applicant;
  const c = ann.criteria;
  const checks = [];
  const fails = [];
  const grays = [];
  let reapply = false;
  let reapplyInfo = null;

  const pass = (axis, ko, en) => checks.push({ axis, status: 'pass', detail: ko, detailEn: en });
  const fail = (axis, ko, en) => { fails.push({ axis, detail: ko, detailEn: en }); checks.push({ axis, status: 'fail', detail: ko, detailEn: en }); };
  const gray = (grayClass, ko, en) => { grays.push({ grayClass, detail: ko, detailEn: en }); checks.push({ axis: 'gray', grayClass, status: 'unknown', detail: ko, detailEn: en }); };

  const regionTxt = (en) => (en ? (p.regionEn || p.region) : p.region);
  const namesKo = (list) => list.join('·');

  // 1) 마감
  if (ann.daysLeft < 0) {
    fail('closed', `마감 ${-ann.daysLeft}일 지남 — 접수 종료`, `Deadline passed ${-ann.daysLeft} days ago — closed`);
  } else {
    pass('deadline', `마감 D-${ann.daysLeft}`, `D-${ann.daysLeft} left`);
  }

  // 2) 이미 신청함
  if (ann.alreadyApplied) {
    fail('prior', '이미 신청한 공고입니다 — 중복 신청', 'You have already applied — duplicate application');
  }

  // 3) 소재지·지역
  if (c.region) {
    const allowed = c.region.allowed || [];
    const allowedEn = c.region.allowedEn || allowed;
    if (allowed.includes('전국')) {
      pass('region', '지역 제한 없음(전국)', 'No region restriction (nationwide)');
    } else if (allowed.includes(p.region)) {
      pass('region', `소재지 ${p.region} ∈ 대상 지역(${namesKo(allowed)})`, `Location ${p.regionEn || p.region} is within ${allowedEn.join(' · ')}`);
    } else if (c.region.priority) {
      gray('region_priority',
        `"${ann.title}" — ${namesKo(allowed)} 거주자 우선이지만 타 지역도 신청할 수 있습니다(우선순위 낮음)`,
        `"${ann.titleEn}" — locals of ${allowedEn.join(' · ')} are prioritized, but other regions can still apply (lower priority)`);
    } else {
      fail('region', `소재지 ${p.region} 은 대상 지역(${namesKo(allowed)}) 밖입니다`, `Location ${p.regionEn || p.region} is outside ${allowedEn.join(' · ')}`);
    }
  } else {
    pass('region', '지역 제한 없음', 'No region restriction');
  }

  // 4) 법인형태(대상)
  if (c.entityTypes) {
    if (c.entityTypes.includes(p.entityType)) {
      pass('audience', `대상 법인형태(${c.entityTypes.map((t) => entityLabel(t, 'ko')).join('·')}) 해당 — 내 유형: ${entityLabel(p.entityType, 'ko')}`, `Entity type allowed — you are ${entityLabel(p.entityType, 'en')}`);
    } else {
      fail('audience', `대상 법인형태(${c.entityTypes.map((t) => entityLabel(t, 'ko')).join('·')}) 가 아닙니다 — 내 유형: ${entityLabel(p.entityType, 'ko')}`, `Requires ${c.entityTypes.map((t) => entityLabel(t, 'en')).join(' · ')} — you are ${entityLabel(p.entityType, 'en')}`);
    }
  }

  // 5) 업력
  if (c.yearsMin != null && p.years < c.yearsMin) {
    fail('career', `업력 ${p.years}년 < 최소 ${c.yearsMin}년`, `Business age ${p.years} yr < minimum ${c.yearsMin} yr`);
  } else if (c.yearsMax != null && p.years > c.yearsMax) {
    fail('career', `업력 ${p.years}년 > 최대 ${c.yearsMax}년`, `Business age ${p.years} yr > maximum ${c.yearsMax} yr`);
  } else if (c.yearsMin != null || c.yearsMax != null) {
    pass('career', `업력 ${p.years}년 — ${c.yearsMin != null ? c.yearsMin : 0}~${c.yearsMax != null ? c.yearsMax : '제한 없음'}년 조건 충족`, `Business age ${p.years} yr fits the range`);
  }

  // 6) 매출 상한
  if (c.revenueMax != null) {
    if (p.revenue > c.revenueMax) fail('scale', `연 매출 ${won(p.revenue)} > 상한 ${won(c.revenueMax)}`, `Revenue ${won(p.revenue)} exceeds the cap ${won(c.revenueMax)}`);
    else pass('scale', `연 매출 ${won(p.revenue)} ≤ 상한 ${won(c.revenueMax)}`, `Revenue ${won(p.revenue)} is within the cap ${won(c.revenueMax)}`);
  }

  // 7) 연령
  if (c.ageMin != null && p.age != null && p.age < c.ageMin) fail('audience', `만 ${p.age}세 < 최소 만 ${c.ageMin}세`, `Age ${p.age} < minimum ${c.ageMin}`);
  else if (c.ageMax != null && p.age != null && p.age > c.ageMax) fail('audience', `만 ${p.age}세 > 최대 만 ${c.ageMax}세`, `Age ${p.age} > maximum ${c.ageMax}`);
  else if ((c.ageMin != null || c.ageMax != null) && p.age != null) pass('audience', `만 ${p.age}세 — 연령 조건 충족`, `Age ${p.age} fits`);

  // 8) 직원 수
  if (c.employeesMax != null) {
    if (p.employees > c.employeesMax) fail('scale', `직원 ${p.employees}명 > 상한 ${c.employeesMax}명`, `Employees ${p.employees} > cap ${c.employeesMax}`);
    else pass('scale', `직원 ${p.employees}명 ≤ 상한 ${c.employeesMax}명`, `Employees ${p.employees} within cap ${c.employeesMax}`);
  }

  // 9) 분야
  if (c.fields) {
    if (c.fields.includes(p.field)) pass('audience', `분야 ${p.field} — 대상 분야(${c.fields.join('·')}) 해당`, `Field ${p.fieldEn || p.field} matches ${(c.fieldsEn || c.fields).join(' · ')}`);
    else fail('audience', `분야(${c.fields.join('·')}) 대상이 아닙니다 — 내 분야: ${p.field}`, `Requires field ${(c.fieldsEn || c.fields).join(' · ')} — you are in ${p.fieldEn || p.field}`);
  }

  // 10) 기수혜 제한
  if (c.priorBenefit) {
    const pb = c.priorBenefit;
    if (!pb.programId) {
      if (p.priorBenefits.length) {
        gray('prior_check', `동일 사업 수혜 이력이 있는지 확인이 필요합니다 — 내 수혜 이력 ${p.priorBenefits.length}건`, `Needs a prior-benefit check — you have ${p.priorBenefits.length} prior benefit(s)`);
      } else {
        pass('prior', '기수혜 이력 없음', 'No prior benefit');
      }
    } else {
      const match = p.priorBenefits.find((b) => b.programId === pb.programId);
      const age = match ? CURRENT_YEAR - match.year : null;
      if (match && age < pb.withinYears) {
        fail('prior', `${match.year}년 ${match.programName} 수혜 — ${pb.withinYears}년 내 동일 사업 재수혜 제한`, `Received ${match.programNameEn} in ${match.year} — same program excluded within ${pb.withinYears} yrs`);
      } else if (match) {
        reapply = true;
        reapplyInfo = match;
        pass('prior', `${match.year}년 ${match.programName} 수혜 — ${pb.withinYears}년 제한 경과 · 재신청 가능`, `Received ${match.programNameEn} in ${match.year} — ${pb.withinYears}-yr window has passed · may reapply`);
      } else {
        pass('prior', '동일 사업 수혜 이력 없음', 'No prior benefit for this program');
      }
    }
  }

  // 11) 중복 지원 제한
  if (c.duplicateApplication) {
    if (!p.activeApplications.length) {
      pass('prior', '현재 신청 중인 다른 지원사업 없음', 'No other grant application in progress');
    } else {
      const names = p.activeApplications.map((a) => a.programName || a.programId).join(', ');
      const namesEn = p.activeApplications.map((a) => a.programNameEn || a.programName || a.programId).join(', ');
      gray('duplicate_check',
        `현재 신청 중인 지원사업 ${p.activeApplications.length}건(${names}) — 타 정부지원사업 중복 지원 제한에 걸리는지 확인이 필요합니다`,
        `You have ${p.activeApplications.length} other application in progress (${namesEn}) — check the duplicate-application rule`);
    }
  }

  // 12) AI 비중 상한·하한
  const aiCheck = (kind, limit) => {
    if (p.aiRatio == null) {
      gray('ai_check', '출품작 AI 생성 비중 정보가 없습니다 — 확인이 필요합니다', 'AI-generated share of your work is unknown — needs a check');
      return;
    }
    if (kind === 'max') {
      if (p.aiRatio > limit) fail('ai_rule', `AI 생성물 비중 ${p.aiRatio}% > 상한 ${limit}%`, `AI share ${p.aiRatio}% > limit ${limit}%`);
      else if (limit - p.aiRatio <= 10) gray('ai_check', `AI 비중 ${p.aiRatio}% — 상한 ${limit}% 에 근접(10%p 이내) · 증빙 확인 필요`, `AI share ${p.aiRatio}% is within 10 points of the ${limit}% limit — check the evidence`);
      else pass('ai_rule', `AI 비중 ${p.aiRatio}% ≤ 상한 ${limit}%`, `AI share ${p.aiRatio}% ≤ ${limit}%`);
    } else {
      if (p.aiRatio < limit) fail('ai_rule', `AI 생성물 비중 ${p.aiRatio}% < 하한 ${limit}%`, `AI share ${p.aiRatio}% < minimum ${limit}%`);
      else if (p.aiRatio - limit <= 10) gray('ai_check', `AI 비중 ${p.aiRatio}% — 하한 ${limit}% 에 근접(10%p 이내) · 증빙 확인 필요`, `AI share ${p.aiRatio}% is within 10 points of the ${limit}% minimum — check the evidence`);
      else pass('ai_rule', `AI 비중 ${p.aiRatio}% ≥ 하한 ${limit}%`, `AI share ${p.aiRatio}% ≥ ${limit}%`);
    }
  };
  if (c.aiRatioMax != null) aiCheck('max', c.aiRatioMax);
  if (c.aiRatioMin != null) aiCheck('min', c.aiRatioMin);

  // 13) 유료 참가비 — 무료 공모전만 찾는 설정이면 조용히 거른다
  if (ann.fee > 0) {
    if (p.freeOnly) fail('paid_fee', `참가비 ${won(ann.fee)} — 무료 공모전만 찾는 설정입니다`, `Entry fee ₩${ann.fee.toLocaleString('en-US')} — your profile only looks for free contests`);
    else pass('fee', `참가비 ${won(ann.fee)} — 유료 허용 설정`, `Entry fee ₩${ann.fee.toLocaleString('en-US')} — paid entries allowed`);
  } else {
    pass('fee', '참가비 무료', 'No entry fee');
  }

  const eligible = fails.length === 0;
  let reasonType = null;
  if (eligible && grays.length === 0) {
    if (ann.extended || ann.extraRound) reasonType = 'extended';
    else if (reapply) reasonType = 'reapply';
    else if (ann.daysLeft <= 3) reasonType = 'deadline';
    else reasonType = 'eligible';
  }

  return {
    checks, fails, grays, eligible, reasonType, reapply, reapplyInfo,
    deadline: { daysLeft: ann.daysLeft, closed: ann.daysLeft < 0, urgent: ann.daysLeft >= 0 && ann.daysLeft <= 3 },
  };
}

// ───────────────────────────── 공고 분류 ─────────────────────────────

/**
 * 공고 하나를 런북(Q1..Q8 → W1..W4 → G1)에 태워 disposition·분류·설명을 정한다.
 * @returns {{disposition:'quiet'|'alert', reasonType:string|null, quietClass:string|null, grayClass:string|null, runbookId:string, confidence:string|null, detail:string, title:string}}
 */
export function classifyAnnouncement(sc, ann, sig, lang = 'ko') {
  const s = sig || deriveSignals(sc, ann);
  const en = lang === 'en';
  const tr = en ? ann.titleEn : ann.title;
  const tq = en ? ann.titleEn : ann.title;

  const A = (reasonType, detail) => {
    const runbookId = ALERT_RUNBOOK[reasonType];
    const label = en ? REASON_LABELS_EN[reasonType] : REASON_LABELS[reasonType];
    return {
      disposition: 'alert', reasonType, quietClass: null, grayClass: null, runbookId, confidence: 'high', detail,
      title: `${tr} — ${label}`,
    };
  };
  const G = (grayClass, detail) => ({
    disposition: 'alert', reasonType: 'gray', quietClass: null, grayClass, runbookId: 'G1', confidence: 'low', detail,
    title: `${tr} — ${en ? GRAY_LABELS_EN[grayClass] || grayClass : GRAY_LABELS[grayClass] || grayClass}`,
  });
  const Q = (quietClass, detail) => ({
    disposition: 'quiet', reasonType: null, quietClass, grayClass: null, runbookId: QUIET_RUNBOOK[quietClass], confidence: null, detail,
    title: `${tr} — ${en ? QUIET_LABELS_EN[quietClass] || quietClass : QUIET_LABELS[quietClass] || quietClass}`,
  });

  // 1) 불충족이 있으면 조용히 통과 — 첫 번째로 걸린 요건이 사유
  if (s.fails.length) {
    const f = s.fails[0];
    const reason = en ? QUIET_REASONS_EN[f.axis] : QUIET_REASONS[f.axis];
    const detail = en
      ? `${ann.titleEn} — ${f.detailEn} · ${reason}`
      : `${ann.title} — ${f.detail} · ${reason}`;
    return Q(f.axis, detail);
  }

  // 2) 불충족은 없지만 확인이 필요한 조건이 있으면 판단 갈림
  if (s.grays.length) {
    const g = s.grays[0];
    return G(g.grayClass, en ? g.detailEn : g.detail);
  }

  // 3) 지금 움직여야 하는 공고 — 알림
  const d = ann.daysLeft;
  if (s.reasonType === 'extended') {
    return A('extended', en
      ? `${ann.titleEn} — an extra round or extended deadline has reopened the window (D-${d}). Prepare your application now.`
      : `${ann.title} — 추가 모집·마감 연장으로 신청 창이 다시 열렸습니다(마감 D-${d}). 지금 준비를 시작하세요.`);
  }
  if (s.reasonType === 'reapply') {
    const info = s.reapplyInfo || {};
    const nm = en ? (info.programNameEn || info.programName || '') : (info.programName || '');
    return A('reapply', en
      ? `${ann.titleEn} — the exclusion window after your ${info.year} ${nm} award has passed. You may apply again (D-${d}).`
      : `${ann.title} — ${info.year}년 ${nm} 수혜 후 제한 기간이 지났습니다. 다시 신청할 수 있습니다(마감 D-${d}).`);
  }
  if (s.reasonType === 'deadline') {
    return A('deadline', en
      ? `${ann.titleEn} — all mandatory criteria are met and the deadline is only ${d === 0 ? 'today' : `${d} day(s) away`} (D-${d}). Start preparing today.`
      : `${ann.title} — 모든 필수 요건을 충족했고 마감이 ${d === 0 ? '오늘' : `${d}일 남았습니다`}(D-${d}). 오늘 준비를 시작하세요.`);
  }
  return A('eligible', en
    ? `${ann.titleEn} — all mandatory criteria are met (D-${d}). You can apply now.`
    : `${ann.title} — 모든 필수 요건을 충족합니다(마감 D-${d}). 지금 신청할 수 있습니다.`);
}

export function priorityOf(sc, ann, sig, cls, lang = 'ko') {
  const en = lang === 'en';
  const reasons = [];
  let level = 'low';
  if (cls.disposition === 'alert' && cls.reasonType !== 'gray') {
    level = ALERT_HIGH.has(cls.reasonType) ? 'high' : 'medium';
    reasons.push(en
      ? `${REASON_LABELS_EN[cls.reasonType] || cls.reasonType} — eligibility checks passed`
      : `${REASON_LABELS[cls.reasonType] || cls.reasonType} — 자격 대조 통과`);
  } else if (cls.reasonType === 'gray') {
    reasons.push(en ? (GRAY_LABELS_EN[cls.grayClass] || cls.grayClass) : (GRAY_LABELS[cls.grayClass] || cls.grayClass));
  } else {
    reasons.push(en ? (QUIET_LABELS_EN[cls.quietClass] || cls.quietClass) : (QUIET_LABELS[cls.quietClass] || cls.quietClass));
  }
  return { level, reasons };
}

// ───────────────────────────── 신청 준비 카드 ─────────────────────────────
// 승인하면 사람이 손으로 준비할 체크리스트·마감·접수처를 만든다 — 자동 신청·결제는 하지 않는다

export function buildPrepare(ann, reasonType, lang = 'ko') {
  const en = lang === 'en';
  const deadline = ann.daysLeft >= 0 ? `D-${ann.daysLeft}` : `D+${-ann.daysLeft}`;
  const checklist = (en ? ann.checklistEn : ann.checklist).length
    ? (en ? ann.checklistEn : ann.checklist)
    : [en ? 'Application form' : '신청서'];
  const note = en
    ? (ann.cautionEn || 'Double-check the notice for documents and the exact deadline time.')
    : (ann.caution || '공고문에서 제출 서류와 마감 시각을 다시 확인하세요.');
  const tentative = reasonType === 'gray';
  return {
    annId: ann.id,
    deadline,
    daysLeft: ann.daysLeft,
    benefit: en ? ann.benefitEn : ann.benefit,
    checklist,
    applyTo: en ? ann.applyToEn : ann.applyTo,
    before: en ? 'Now: not applied yet' : '지금: 아직 신청하지 않음',
    after: en ? 'On approval: added to your shortlist — no auto-apply, no payment' : '승인하면 "신청 검토 목록"에 담김 — 자동 신청·결제 없음',
    note,
    verify: en ? 'Pre-submit check — documents, deadline time, AI disclosure' : '제출 전 확인 — 서류 완성도 · 마감 시각 · AI 고지 문구',
    tentative,
  };
}

// ───────────────────────────── 규칙 매칭 ─────────────────────────────

export function ruleMatches(rule, finding, scenarioId) {
  const s = rule.scope || {};
  if (s.scenarioId && s.scenarioId !== scenarioId) return false;
  if (s.reasonType && s.reasonType !== finding.reasonType) return false;
  if (s.grayClass && s.grayClass !== (finding.grayClass || null)) return false;
  if (s.annId && s.annId !== finding.annId) return false;
  if (s.quoteSq && squeeze(finding.quote || '') !== s.quoteSq) return false;
  return true;
}

// ───────────────────────────── 메인 ─────────────────────────────

export function analyzeGrant(input, opts = {}) {
  const lang = opts.lang === 'en' ? 'en' : 'ko';
  const en = lang === 'en';
  const started = now();
  const src = input || {};
  const id = src.id || 'adhoc';
  const title = en ? (src.titleEn || src.title || '') : (src.title || '');
  const rules = (opts.rules || []).filter((r) => r && r.status !== 'blocked');
  const trace = [];
  let seq = 0;
  const step = (tool, label, detail, data, ms) => {
    trace.push({ seq: ++seq, tool, label, detail, data, ms: round(ms || 0) });
  };

  // 1) 신청자 프로필·공고 정규화
  const t = now();
  const applicant = normalizeApplicant(src.applicant || {}, lang);
  const announcements = (Array.isArray(src.announcements) ? src.announcements : []).map(normalizeAnnouncement);
  const sc = { id, title, applicant, announcements, mustFlag: src.mustFlag || [], lang };
  const profileLabel = en ? (applicant.labelEn || applicant.label) : applicant.label;
  {
    const kinds = {};
    announcements.forEach((a) => { kinds[a.kind] = (kinds[a.kind] || 0) + 1; });
    step('normalize_profile', en ? 'Normalize applicant profile & notices' : '신청자 프로필·공고 정규화',
      en
        ? `${profileLabel} · ${entityLabel(applicant.entityType, 'en')} · ${applicant.regionEn || applicant.region} · ${applicant.years} yr in business · revenue ${won(applicant.revenue)} · AI share ${applicant.aiRatio == null ? '?' : `${applicant.aiRatio}%`} — ${announcements.length} notices`
        : `${profileLabel} · ${entityLabel(applicant.entityType)} · ${applicant.region} · 업력 ${applicant.years}년 · 매출 ${won(applicant.revenue)} · AI 비중 ${applicant.aiRatio == null ? '?' : `${applicant.aiRatio}%`} — 공고 ${announcements.length}건`,
      {
        applicant: {
          id: applicant.id, label: profileLabel, entityType: applicant.entityType, region: applicant.region,
          years: applicant.years, revenue: applicant.revenue, employees: applicant.employees, age: applicant.age,
          field: applicant.field, aiRatio: applicant.aiRatio, freeOnly: applicant.freeOnly,
          priorBenefits: applicant.priorBenefits, activeApplications: applicant.activeApplications,
        },
        announcements: announcements.map((a) => ({ id: a.id, title: en ? a.titleEn : a.title, host: en ? a.hostEn : a.host, kind: a.kind, daysLeft: a.daysLeft, fee: a.fee, extended: a.extended, extraRound: a.extraRound, alreadyApplied: a.alreadyApplied })),
        byKind: kinds,
      }, now() - t);
  }

  // 2) 공고문 → 자격 요건 파싱
  const requirementsById = {};
  {
    const t2 = now();
    let reqCount = 0;
    const rows = announcements.map((a) => {
      const reqs = describeRequirements(a, lang);
      requirementsById[a.id] = reqs;
      reqCount += reqs.length;
      return { annId: a.id, title: en ? a.titleEn : a.title, requirements: reqs };
    });
    step('parse_announcements', en ? 'Parse notices into eligibility criteria' : '공고문 → 자격 요건 파싱',
      en
        ? `${announcements.length} notices → ${reqCount} eligibility rules (region · business age · revenue · audience · prior benefit · duplicate · AI share · fee · deadline)`
        : `공고 ${announcements.length}건 → 자격 요건 ${reqCount}개 (소재지 · 업력 · 매출 · 대상 · 기수혜 · 중복 · AI 비중 · 참가비 · 마감)`,
      { announcements: rows, total: reqCount }, now() - t2);
  }

  // 3) 요건 ↔ 프로필 대조
  const signals = announcements.map((ann) => deriveSignals(sc, ann));
  {
    const t3 = now();
    const rows = announcements.map((a, i) => {
      const s = signals[i];
      const pass = s.checks.filter((c) => c.status === 'pass').length;
      const fail = s.checks.filter((c) => c.status === 'fail').length;
      const unknown = s.checks.filter((c) => c.status === 'unknown').length;
      return {
        annId: a.id, title: en ? a.titleEn : a.title,
        pass, fail, unknown,
        checks: s.checks.map((c) => ({ axis: c.axis, status: c.status, detail: en ? c.detailEn : c.detail })),
      };
    });
    const totals = rows.reduce((acc, r) => { acc.pass += r.pass; acc.fail += r.fail; acc.unknown += r.unknown; return acc; }, { pass: 0, fail: 0, unknown: 0 });
    step('match_profile', en ? 'Match eligibility rules against the profile' : '요건 ↔ 프로필 대조',
      en
        ? `${totals.pass} passed · ${totals.fail} failed · ${totals.unknown} need a check — across ${announcements.length} notices`
        : `요건 ${totals.pass + totals.fail + totals.unknown}개 중 통과 ${totals.pass} · 불충족 ${totals.fail} · 확인 필요 ${totals.unknown}`,
      { announcements: rows, totals }, now() - t3);
  }

  // 4) 조건 시그널 추출
  {
    const t4 = now();
    const rows = announcements.map((a, i) => {
      const s = signals[i];
      return {
        annId: a.id, title: en ? a.titleEn : a.title,
        eligible: s.eligible,
        failAxes: s.fails.map((f) => f.axis),
        grayClasses: s.grays.map((g) => g.grayClass),
        reapply: s.reapply,
        daysLeft: a.daysLeft,
        closed: a.daysLeft < 0,
        extended: a.extended, extraRound: a.extraRound,
      };
    });
    const count = (fn) => rows.filter(fn).length;
    step('extract_signals', en ? 'Extract eligibility signals' : '조건 시그널 추출',
      en
        ? `eligible ${count((r) => r.eligible && !r.grayClasses.length)} · needs review ${count((r) => r.eligible && r.grayClasses.length)} · ineligible ${count((r) => !r.eligible)} · closed ${count((r) => r.closed)} · reapply ${count((r) => r.reapply)}`
        : `적격 ${count((r) => r.eligible && !r.grayClasses.length)} · 판단 갈림 후보 ${count((r) => r.eligible && r.grayClasses.length)} · 부적격 ${count((r) => !r.eligible)} · 마감 ${count((r) => r.closed)} · 재신청 가능 ${count((r) => r.reapply)}`,
      { signals: rows }, now() - t4);
  }

  // 5) 마감 평가
  {
    const t5 = now();
    const buckets = { urgent: 0, open: 0, closed: 0 };
    for (const a of announcements) {
      if (a.daysLeft < 0) buckets.closed += 1;
      else if (a.daysLeft <= 3) buckets.urgent += 1;
      else buckets.open += 1;
    }
    step('assess_deadline', en ? 'Assess deadline urgency' : '마감 임박도 평가',
      en
        ? `closing within 3 days ${buckets.urgent} · open ${buckets.open} · closed ${buckets.closed}`
        : `마감 임박(D-3 이내) ${buckets.urgent}건 · 여유 ${buckets.open}건 · 마감 ${buckets.closed}건`,
      {
        buckets,
        deadlines: announcements.map((a) => ({ annId: a.id, title: en ? a.titleEn : a.title, daysLeft: a.daysLeft })),
      }, now() - t5);
  }

  // 6) 런북 매칭 → 7) Quiet vs Alert 분류
  const clsByAnn = announcements.map((ann, i) => classifyAnnouncement(sc, ann, signals[i], lang));
  const findings = [];
  let findingSeq = 0;
  {
    const t6 = now();
    const hits = [];
    announcements.forEach((ann, i) => {
      const cls = clsByAnn[i];
      const s = signals[i];
      const isAlert = cls.disposition === 'alert';
      const path = walkStates(['normalized', 'parsed', 'matched', 'signalized', 'scored', 'triaged', 'policy_checked', isAlert ? 'alert_pending' : 'closed']);
      const pri = priorityOf(sc, ann, s, cls, lang);
      const f = {
        id: `F-${String(++findingSeq).padStart(2, '0')}`,
        annId: ann.id,
        annTitle: en ? ann.titleEn : ann.title,
        host: en ? ann.hostEn : ann.host,
        kind: ann.kind,
        reasonType: isAlert ? cls.reasonType : null,
        grayClass: isAlert && cls.reasonType === 'gray' ? cls.grayClass : null,
        quietClass: isAlert ? null : cls.quietClass,
        runbookId: cls.runbookId,
        disposition: cls.disposition,
        confidence: cls.confidence,
        hitl: isAlert,
        decision: isAlert ? 'pending' : null,
        ruleId: null,
        quietReason: isAlert ? null : (en ? QUIET_REASONS_EN[cls.quietClass] : QUIET_REASONS[cls.quietClass]) || cls.quietClass,
        title: cls.title,
        detail: cls.detail,
        quote: `${ann.id} @ ${ann.title}`,
        prepare: null,
        priority: pri,
        evidence: {
          applicant: {
            id: applicant.id, label: profileLabel, entityType: applicant.entityType, region: applicant.region,
            years: applicant.years, revenue: applicant.revenue, employees: applicant.employees, age: applicant.age,
            field: applicant.field, aiRatio: applicant.aiRatio, freeOnly: applicant.freeOnly,
            priorBenefits: applicant.priorBenefits, activeApplications: applicant.activeApplications,
          },
          announcement: {
            id: ann.id, title: en ? ann.titleEn : ann.title, host: en ? ann.hostEn : ann.host, kind: ann.kind,
            daysLeft: ann.daysLeft, fee: ann.fee, extended: ann.extended, extraRound: ann.extraRound, alreadyApplied: ann.alreadyApplied,
            benefit: en ? ann.benefitEn : ann.benefit, applyTo: en ? ann.applyToEn : ann.applyTo,
            caution: en ? ann.cautionEn : ann.caution,
            lines: en ? ann.linesEn : ann.lines,
            checklist: en ? ann.checklistEn : ann.checklist,
            criteria: ann.criteria,
          },
          requirements: requirementsById[ann.id] || [],
          checks: s.checks.map((c) => ({ axis: c.axis, status: c.status, detail: en ? c.detailEn : c.detail })),
          signals: {
            eligible: s.eligible,
            failAxes: s.fails.map((x) => x.axis),
            grayClasses: s.grays.map((x) => x.grayClass),
            reapply: s.reapply,
            daysLeft: ann.daysLeft,
          },
        },
        states: path,
        state: path[path.length - 1],
      };
      if (isAlert) f.prepare = buildPrepare(ann, f.reasonType, lang);
      findings.push(f);
      hits.push({ annId: ann.id, ruleId: cls.runbookId, disposition: cls.disposition, reasonType: f.reasonType, quietClass: f.quietClass, grayClass: f.grayClass });
    });
    const rc = {};
    hits.forEach((h) => { rc[h.ruleId] = (rc[h.ruleId] || 0) + 1; });
    step('match_runbook', en ? 'Match runbook rules' : '런북 규칙 매칭',
      en
        ? `${Object.keys(rc).length} of ${RUNBOOK.length} runbook rules hit — ${Object.entries(rc).map(([k, v]) => `${k} ${v}`).join(' · ') || 'none'}`
        : `런북 ${RUNBOOK.length}종 중 ${Object.keys(rc).length}종 적중 — ${Object.entries(rc).map(([k, v]) => `${k} ${v}`).join(' · ') || '없음'}`,
      { hits, runbook: RUNBOOK.map((r) => ({ id: r.id, name: r.name, kind: r.kind })) }, now() - t6);
  }
  {
    const t7 = now();
    const alerts = findings.filter((f) => f.disposition === 'alert');
    const quies = findings.filter((f) => f.disposition === 'quiet');
    const byReason = {};
    alerts.forEach((f) => { byReason[f.reasonType] = (byReason[f.reasonType] || 0) + 1; });
    const byQuiet = {};
    quies.forEach((f) => { byQuiet[f.quietClass] = (byQuiet[f.quietClass] || 0) + 1; });
    step('classify_impact', en ? 'Quiet vs Alert classification' : 'Quiet vs Alert 분류',
      en
        ? `alerts ${alerts.length} (high-confidence ${alerts.filter((f) => f.confidence === 'high').length} · needs review ${alerts.filter((f) => f.reasonType === 'gray').length}) · quiet ${quies.length} (${Object.entries(byQuiet).map(([k, v]) => `${QUIET_LABELS_EN[k] || k} ${v}`).join(' · ') || 'none'})`
        : `알림 후보 ${alerts.length}건(높은 확신 ${alerts.filter((f) => f.confidence === 'high').length} · 판단 갈림 ${alerts.filter((f) => f.reasonType === 'gray').length}) · 조용히 통과 ${quies.length}건(${Object.entries(byQuiet).map(([k, v]) => `${QUIET_LABELS[k] || k} ${v}`).join(' · ') || '없음'})`,
      {
        alerts: alerts.map((f) => ({ id: f.id, annId: f.annId, title: f.annTitle, reasonType: f.reasonType, grayClass: f.grayClass, runbookId: f.runbookId })),
        quiet: quies.map((f) => ({ id: f.id, annId: f.annId, title: f.annTitle, quietClass: f.quietClass, runbookId: f.runbookId })),
        byReason, byQuiet,
      }, now() - t7);
  }

  // 8) 학습 규칙 적용
  {
    const t8 = now();
    const hits = [];
    for (const f of findings) {
      if (f.disposition !== 'alert') continue;
      for (const rule of rules) {
        if (!ruleMatches(rule, f, id)) continue;
        f.disposition = 'quiet';
        f.ruleId = rule.id;
        f.hitl = false;
        f.decision = null;
        f.confidence = null;
        f.quietReason = en ? `Learned rule ${rule.id} — ${rule.reasonText}` : `학습 규칙 ${rule.id} — ${rule.reasonText}`;
        f.state = 'closed';
        f.states = walkStates(['normalized', 'parsed', 'matched', 'signalized', 'scored', 'triaged', 'policy_checked', 'closed']);
        hits.push({ findingId: f.id, annId: f.annId, ruleId: rule.id, reason: rule.reasonText, title: f.annTitle });
        break;
      }
    }
    const quietN = findings.filter((f) => f.disposition === 'quiet').length;
    step('apply_policy', en ? 'Apply learned rules' : '학습 규칙 적용',
      en
        ? `${hits.length} of ${rules.length} active rules applied — quiet ${quietN} · alerts left ${findings.length - quietN}`
        : `활성 규칙 ${rules.length}건 중 적용 ${hits.length}건 — 조용히 ${quietN} · 남은 알림 ${findings.length - quietN}`,
      { activeRules: rules.map((r) => ({ id: r.id, reason: r.reasonText, scope: r.scope })), hits }, now() - t8);
  }

  // 9) HITL 승인 요청 — 신청 준비 카드와 함께 사람에게
  const alerts = findings.filter((f) => f.disposition === 'alert');
  const quies = findings.filter((f) => f.disposition === 'quiet');
  {
    const t9 = now();
    const gray = alerts.filter((f) => f.reasonType === 'gray').length;
    step('escalate_hitl', en ? 'Escalate to human approval (HITL)' : '사람 승인 요청(HITL)',
      alerts.length
        ? (en
          ? `asking for approval on ${alerts.length} notice(s) — high-confidence ${alerts.length - gray} · needs review ${gray} · shortlist cards ${alerts.filter((f) => f.prepare).length}`
          : `신청 검토 승인 요청 ${alerts.length}건 (높은 확신 ${alerts.length - gray} · 판단 갈림 ${gray} · 신청 준비 카드 ${alerts.filter((f) => f.prepare).length})`)
        : (en ? 'Nothing to alert — no actionable notice' : '알림 없음 — 지금 움직일 공고가 없습니다'),
      {
        pending: alerts.map((f) => ({
          id: f.id, annId: f.annId, title: f.title, reasonType: f.reasonType, confidence: f.confidence,
          deadline: f.prepare ? f.prepare.deadline : null, prepare: f.prepare,
        })),
        closed: quies.map((f) => ({ id: f.id, annId: f.annId, quietClass: f.quietClass, ruleId: f.ruleId })),
        applyNote: en
          ? 'Nothing is auto-applied or paid — only after a human approves a card does it go to the shortlist'
          : '자동 신청·결제 없음 — 사람이 "신청 준비 승인"을 누른 공고만 신청 검토 목록에 담긴다',
      }, now() - t9);
  }

  const totalMs = now() - started;
  return {
    version: VERSION,
    lang,
    scenarioId: id,
    title,
    applicant: {
      id: applicant.id, label: profileLabel, entityType: applicant.entityType, region: applicant.region,
      years: applicant.years, revenue: applicant.revenue, employees: applicant.employees, age: applicant.age,
      field: applicant.field, aiRatio: applicant.aiRatio, freeOnly: applicant.freeOnly,
      priorBenefits: applicant.priorBenefits, activeApplications: applicant.activeApplications,
    },
    findings,
    alerts,
    quies,
    summary: {
      announcements: announcements.length,
      alerts: alerts.length,
      urgent: alerts.filter((f) => f.reasonType !== 'gray').length,
      gray: alerts.filter((f) => f.reasonType === 'gray').length,
      closed: quies.length,
      rulesApplied: findings.filter((f) => f.ruleId).length,
      cards: alerts.filter((f) => f.prepare).length,
    },
    trace,
    latencyMs: round(totalMs),
  };
}

export { REASON_LABELS, QUIET_LABELS, GRAY_LABELS, GRAY_REASONS };
