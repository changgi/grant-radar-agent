// 지원사업 레이더 — 텍스트 도구 (브라우저·Node 공용, 의존성 0)
// 정규화 · 비교용 형태 · 잘라내기 · HTML 이스케이프

export function nfc(s) {
  return (s == null ? '' : String(s)).normalize('NFC');
}

const PUNCT_SQUEEZE = /[\s\u00a0\u3000]+|[「」『』"'“”‘’()\[\]{}<>《》〈〉·•,，、;；:：.!?。！？…~\-–—_/\\|@]/g;

/** 공백·문장부호를 걷어낸 비교용 형태 */
export function squeeze(s) {
  return nfc(s).toLowerCase().replace(PUNCT_SQUEEZE, '');
}

export function clip(s, n = 100) {
  const t = nfc(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1) + '…' : t;
}

export function tokenize(s) {
  return nfc(s).toLowerCase().match(/[가-힣a-z0-9_./@-]+/g) || [];
}

/** 원화 금액 — "4,200만원" 처럼 */
export function won(n) {
  const x = Number(n || 0);
  if (x >= 100000000) return `${+(x / 100000000).toFixed(1)}억원`;
  if (x >= 10000) return `${Math.round(x / 10000).toLocaleString('ko-KR')}만원`;
  return `${x.toLocaleString('ko-KR')}원`;
}

export function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
