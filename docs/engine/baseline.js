// 단순 키워드 매칭 Baseline — "공고 제목·공고문에 내 관심 키워드나 '모집·공모' 가 보이면 후보로 올린다"
// 흔한 첫 공고 알림 봇이다. 자격 요건(소재지·업력·매출·대상·기수혜·AI 규정)과 마감·중복·유료 여부를 보지 않아
// 부적격·마감 공고를 후보로 올리고(오탐), 공고문에 관심 키워드가 없는 적격 공고는 놓친다(미탐).

const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());

const GENERIC_KEYWORDS = ['모집', '공모'];

/** 내 관심 키워드 + '모집'·'공모' — Baseline 이 찾는 문자열 */
export function baselineKeywords(sc) {
  const p = (sc && sc.applicant) || {};
  const keys = new Set(GENERIC_KEYWORDS);
  for (const w of (p.interests || [])) {
    const k = String(w || '').trim().toLowerCase();
    if (k) keys.add(k);
  }
  return [...keys];
}

/** 공고문 텍스트(제목 + 공고문 줄) */
export function baselineText(ann) {
  return [ann.title || '', ...(ann.lines || [])].join(' ').toLowerCase();
}

export function baselineAnalyze(sc) {
  const t0 = now();
  const keys = baselineKeywords(sc);
  const flags = [];
  for (const ann of (sc && sc.announcements) || []) {
    const text = baselineText(ann);
    const hit = keys.find((k) => k && text.includes(k));
    if (hit) {
      flags.push({
        annId: ann.id,
        reason: 'keyword_hit',
        keyword: hit,
        text: `${ann.title} — 공고문에 "${hit}" 가 보임`,
      });
    }
  }
  const t1 = now();
  return { flags, keywords: keys.length, latencyMs: Math.round((t1 - t0) * 100) / 100 };
}
