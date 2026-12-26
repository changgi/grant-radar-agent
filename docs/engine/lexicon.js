// 지원사업 레이더 — 어휘 사전 (알림 유형 · 조용히 통과 사유 · 판단 갈림 분류 · 거절 사유)
// "조용히 통과" 와 "알림" 을 가르는 근거가 되는 이름표. 한국어·영어 두 벌.

/** 알림 유형 — 지금 움직여야 하는 이유 */
export const REASON_LABELS = {
  eligible: '자격 충족',
  deadline: '마감 임박(D-3 이내)',
  reapply: '기수혜 제한 경과 · 재신청 가능',
  extended: '추가 모집·마감 연장',
  gray: '판단 갈림',
};
export const REASON_LABELS_EN = {
  eligible: 'Eligible',
  deadline: 'Closing soon (D-3)',
  reapply: 'Reapply window open',
  extended: 'Extra round / extended',
  gray: 'Needs review',
};

/** 조용히 통과시키는 이유 */
export const QUIET_LABELS = {
  closed: '마감된 공고',
  region: '소재지·지역 제한',
  career: '업력 조건',
  scale: '매출·규모 조건',
  audience: '대상(연령·법인형태·분야)',
  prior: '기수혜·중복 제한',
  ai_rule: 'AI 비중·출품 규정',
  paid_fee: '유료 참가비',
};
export const QUIET_LABELS_EN = {
  closed: 'Closed',
  region: 'Region restriction',
  career: 'Business age',
  scale: 'Revenue / size',
  audience: 'Audience (age · entity · field)',
  prior: 'Prior benefit / duplicate',
  ai_rule: 'AI ratio rule',
  paid_fee: 'Paid entry fee',
};

export const QUIET_REASONS = {
  closed: '마감일이 지난 공고입니다 — 지금 신청할 수 없습니다',
  region: '소재지·지역 제한(대상 지역) 밖이라 신청할 수 없습니다',
  career: '업력 조건(최소·최대 업력)에 맞지 않습니다',
  scale: '매출·직원 수 등 규모 조건을 넘습니다',
  audience: '연령·법인형태·사업 분야 등 대상 조건에 맞지 않습니다',
  prior: '기수혜·중복 지원 제한에 걸립니다(이미 신청한 공고 포함)',
  ai_rule: '출품작 AI 생성 비중 규정(상한·하한)을 벗어납니다',
  paid_fee: '참가비가 있는 유료 공모전입니다 — 무료 공모전만 찾는 설정입니다',
};
export const QUIET_REASONS_EN = {
  closed: 'The deadline has passed — no longer accepting applications',
  region: 'Your location is outside the eligible region',
  career: 'Business age is outside the allowed range',
  scale: 'Revenue or headcount exceeds the limit',
  audience: 'Age, entity type or field does not match the target audience',
  prior: 'Blocked by prior-benefit or duplicate-application rules (includes already applied)',
  ai_rule: 'The AI-generated share of your work is outside the allowed range',
  paid_fee: 'This contest charges an entry fee — your profile only looks for free ones',
};

/** 판단이 갈리는 알림의 분류 */
export const GRAY_LABELS = {
  region_priority: '지역 우선 — 타 지역도 신청 가능',
  duplicate_check: '타 지원사업 중복 확인 필요',
  prior_check: '기수혜 이력 확인 필요',
  ai_check: 'AI 비중 경계 — 확인 필요',
  unclassified: '미분류 판단 갈림',
};
export const GRAY_LABELS_EN = {
  region_priority: 'Region priority — other regions may apply',
  duplicate_check: 'Duplicate-application check needed',
  prior_check: 'Prior-benefit history check needed',
  ai_check: 'AI share near the limit — check needed',
  unclassified: 'Unclassified judgment call',
};

export const GRAY_REASONS = {
  region_priority: '지역 거주자 우선 공고지만 타 지역도 신청할 수 있습니다 — 우선순위를 감수할지 사람이 정합니다.',
  duplicate_check: '현재 다른 지원사업에 신청 중입니다 — 중복 지원 제한에 걸리는지 사람이 확인합니다.',
  prior_check: '동일 사업 수혜 이력이 있는지 공고만으로는 단정하기 어렵습니다 — 사람이 확인합니다.',
  ai_check: '출품작 AI 생성 비중이 규정 한도에 근접했거나 비중 정보가 없습니다 — 증빙을 사람이 확인합니다.',
  unclassified: '명확한 런북 규칙에 걸리지 않았습니다 — 사람이 확인합니다.',
};
export const GRAY_REASONS_EN = {
  region_priority: 'Locals are prioritized, but other regions can still apply — a human decides whether to accept the lower priority.',
  duplicate_check: 'You have another grant application in progress — a human checks whether the duplicate rule is violated.',
  prior_check: 'It is unclear from the notice whether you received the same program before — a human checks.',
  ai_check: 'Your AI-generated share is close to the limit or unknown — a human checks the evidence.',
  unclassified: 'No runbook rule matched — a human checks.',
};

/** 거절 사유 — 사람이 고르는 이유와 그것이 만드는 규칙의 범위 */
export const REJECT_REASONS = [
  {
    code: 'region_priority_ok', label: '지역 우선은 알리지 않음', labelEn: 'Do not alert on region-priority notices',
    hint: '거주자 우선(타 지역도 신청 가능) 공고는 앞으로 조용히 통과시킵니다.',
    hintEn: 'Region-priority notices (other regions may still apply) will be quietly skipped from now on.',
    scope: { reasonType: 'gray', grayClass: 'region_priority' },
  },
  {
    code: 'duplicate_check_ok', label: '중복 지원 확인은 알리지 않음', labelEn: 'Do not alert on duplicate checks',
    hint: '다른 사업에 신청 중이라는 이유만으로 올리는 중복 확인 알림은 앞으로 조용히 통과시킵니다.',
    hintEn: 'Duplicate-check alerts raised only because another application is in progress will be quietly skipped.',
    scope: { reasonType: 'gray', grayClass: 'duplicate_check' },
  },
  {
    code: 'ai_check_ok', label: 'AI 비중 확인은 알리지 않음', labelEn: 'Do not alert on AI-share checks',
    hint: 'AI 비중이 한도에 근접했다는 이유만으로 올리는 확인 알림은 앞으로 조용히 통과시킵니다.',
    hintEn: 'AI-share check alerts raised only because the share is near the limit will be quietly skipped.',
    scope: { reasonType: 'gray', grayClass: 'ai_check' },
  },
  {
    code: 'gray_ok', label: '이 유형의 판단 갈림은 알리지 않음', labelEn: 'Do not alert on this kind of judgment call',
    hint: '이 분류의 판단 갈림 공고를 앞으로 조용히 통과시킵니다.',
    hintEn: 'Judgment calls in this class will be quietly skipped from now on.',
    dynamicGray: true, scope: { reasonType: 'gray' },
  },
  {
    code: 'this_only', label: '이 공고만 넘어감', labelEn: 'Skip this announcement only',
    hint: '이 시나리오의 이 공고 한 건에만 적용합니다.',
    hintEn: 'Applies only to this one announcement in this scenario.',
    scope: { exact: true },
  },
];

/** 거절 사유 라벨(언어별) */
export function rejectLabel(code, lang) {  // nextsast:ignore ULTRA-GOV-004 — reject* 함수명(단어 경계 없는 reject 정규식 오탐)
  const r = REJECT_REASONS.find((x) => x.code === code);
  if (!r) return code || '';
  return lang === 'en' ? (r.labelEn || r.label) : r.label;
}

export function rejectHint(r, lang) {  // nextsast:ignore ULTRA-GOV-004 — approve/reject* 함수명 정의(단어 경계 없는 정규식 오탐)
  if (lang === 'en') return r.hintEn || r.hint;
  return r.hint;
}
