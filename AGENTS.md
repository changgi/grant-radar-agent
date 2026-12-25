# AGENTS.md — grant-radar-agent

지원사업 레이더(Grant Radar Agent). 1인 기업·창작자의 프로필과 지원사업·공모전 공고를 대조해 지금 움직여야 하는 공고만 근거와 신청 준비 카드로 알리고, 부적격·마감·기수혜·중복·AI 규정·유료 참가비는 이유와 함께 조용히 통과시키며, 조건이 걸리는 공고는 사람에게 묻는다.

## 빠른 명령

```bash
npm test                                          # 단위 시험 82개 (node:test)
node scripts/benchmark.mjs --gate --no-write      # 벤치마크 게이트 6/6 (보고서는 쓰지 않음)
node scripts/benchmark.mjs                        # 벤치마크 7회 반복 → reports/benchmark.json · docs/reports/benchmark.js
python3 scripts/verify_doc_sync.py --gate         # 문서 수치 ↔ 실측 대조
HOST=127.0.0.1 PORT=8787 node server/server.mjs   # 로컬 서버 + 정적 화면(docs/)
python3 tests/e2e_ui.py --base http://127.0.0.1:8787 --shots docs/screenshots   # Chromium 47검사
```

## 작업 규칙

- 판단 로직은 `docs/engine/` 안에서만 바꾼다. 브라우저(`docs/app/app.js`)와 서버(`server/server.mjs`)는 같은 엔진을 부른다 — 한쪽에만 로직을 두지 않는다.
- 코퍼스(`docs/data/scenarios.js`)는 `node scripts/build_corpus.mjs` 로만 만든다. 시나리오를 바꾸면 생성기에서 고치고, `node scripts/benchmark.mjs` 로 다시 잰 뒤 `BENCHMARK_REPORT.md` · `README.md` · `docs/PRODUCT.md` 수치를 함께 고치고 `verify_doc_sync.py --gate` 로 확인한다.
- 의존성 0 을 지킨다(Node 20+ 표준 라이브러리, 브라우저 표준 API). 외부 요청·LLM 호출을 추가하지 않는다.
- 새 조용히 통과 규칙(Q1–Q8)·알림 규칙(W1–W4)·판단 갈림(G1)이나 거절 사유를 넣으면 `docs/engine/lexicon.js` · `docs/engine/triage.js` 의 `RUNBOOK` 에 근거를 남기고 단위 시험을 더한다.
- 상태 전이는 `STATE_MACHINE` 표에만 추가한다. 표에 없는 전이는 `walkStates` 가 거부한다.
- 자격 대조는 `deriveSignals` 의 요건 순서(마감 → 이미 신청 → 소재지 → 법인형태 → 업력 → 매출 → 연령 → 직원 → 분야 → 기수혜 → 중복 → AI 비중 → 참가비)를 지킨다. 첫 번째 불충족이 조용히 통과 사유가 된다.
- 알림 유형 우선순위: 추가 모집·마감 연장(`extended`) → 재신청(`reapply`) → 마감 임박(`deadline`, D-3 이내) → 자격 충족(`eligible`).
- 한국어/영어 두 벌 문장을 함께 유지한다(`L(ko, en)` · `*_EN` 라벨). `?lang=en` 에서 한글 비율 5% 미만이어야 한다.
- 커밋 전 `npm test` · `benchmark --gate` · `doc-sync` 를 돌린다. 화면을 고쳤으면 E2E 47검사도 돌린다.

<!-- agentic-repo-standard:start -->
## 원칙 문서와 verify (먼저 읽을 것)

판단이 갈리면 아래 문서가 기준이다. 새 기능 · 버그 수정 전에 읽는다.

- `docs/PRODUCT.md` — 무엇을 왜 만드는가, 하지 않는 것, 성공 지표
- `DESIGN.md` — 색 · 글꼴 · 간격 · 컴포넌트 · 접근성 규칙 (다크/라이트 두 벌)
- `docs/SECURITY.md` — 자산 · 행위자 · 신뢰 경계 · 위협(STRIDE) · 비밀 관리
- `.claude/skills/verify/SKILL.md` — 끝내기 전에 `verify.recipe.json` 대로 **실제로 실행**해 확인한다. 건너뜀은 통과가 아니다.
<!-- agentic-repo-standard:end -->
