# 지원사업 레이더 — Grant Radar Agent

> 1인 기업·창작자의 프로필과 지원사업·공모전 공고를 대조해 **지금 움직여야 하는 공고만** 근거와 신청 준비 카드로 알리고, 부적격·중복·마감은 이유와 함께 조용히 통과시키는 지원사업 자격 대조 에이전트.
> 2026 LangChain Personal Agent Hackathon **타산지석 7호** — 모티브: 알고몽 개인 비서 (나설 때 vs 조용히 있을 때 · 거절 이유 → 규칙화 → 과거 케이스 회귀 테스트 · Baseline 대비 실측).

- 라이브: https://changgi.github.io/grant-radar-agent/
- 저장소: https://github.com/changgi/grant-radar-agent

## 한눈에

- **타깃 1점 고통**: 공고마다 제각각인 자격 요건(업력·매출·소재지·연령·법인형태·분야·기수혜 이력·출품작 AI 비중·유료/무료·중복 지원 제한)을 매번 읽고 대조하다 부적격 공고에 시간을 쓰거나 마감을 놓치는 일.
- **Quiet vs Alert + HITL**: 적격·마감 임박·재신청·추가 모집/연장만 알림. 마감·지역·업력·매출·대상·기수혜·AI 규정·유료 참가비는 조용히 통과. 조건이 걸리는 공고(지역 우선·중복 확인·기수혜 확인·AI 비중 경계)는 판단 갈림으로 사람에게. 신청·포기 결정은 사람 승인 — 자동 신청·결제 없음.
- **거절 → 규칙 → 회귀시험**: 알림을 거절하면 규칙 후보가 되고, 과거 32개 시나리오 전체에 다시 돌려 **오탐은 줄고 미탐은 0건**일 때만 활성화. 정답 공고를 놓치는 거절은 차단.
- **실측 (32개 시나리오 · 공고 128건 · 정답 적격 알림 26건 · 7회 반복)**:

| 시스템 | 정밀도 | 재현율 | F1 | 오알람률 |
| --- | ---: | ---: | ---: | ---: |
| 단순 Baseline (공고문 키워드 매칭) | 0.158 | 0.615 | 0.252 | 84.2% |
| 에이전트 · 기본 규칙 | 0.839 | 1.000 | 0.912 | 16.1% |
| **에이전트 · 학습 규칙 후** | **0.963** | **1.000** | **0.981** | **3.7%** |

자세한 수치·회차별 반복·시나리오별 오탐/미탐은 [`BENCHMARK_REPORT.md`](BENCHMARK_REPORT.md), 증빙 모음은 [`EVIDENCE.md`](EVIDENCE.md).

## 화면

`docs/index.html` — GitHub Pages 정적 웹(브라우저 안에서 결정적으로 실행, 서버·외부 호출 없음). 다크/라이트 테마, 한국어/영어(`?lang=en` 또는 상단 `EN` 버튼), 375px 좁은 화면 대응.

- **공고 대조**: 시나리오 32개(각 신청자 프로필 1명 + 공고 4건) 중 하나를 골라 실행 → 알림(신청 준비 카드: 마감·준비물·접수처·제출 전 확인·지금→승인 후) / 판단 갈림 / 조용히 통과(사유)를 한눈에. 알림은 **타당 · 신청 준비 승인** 또는 **거절…**(사유 선택 → 회귀시험 결과 표시).
- **재생**: 9단계 상태 머신 trace 타임라인과 단계별 데이터(JSON) 재생.
- **규칙**: 활성 규칙 / 차단된 후보 / 스크립트 학습 기록 3건 / 사람의 결정 기록.
- **벤치마크**: 세 시스템 비교표·F1 막대·회차별 반복·시나리오별 FP/FN·거절 학습 표.
- **작동 방식**: 5대 필승 구조, 9단계 파이프라인, 읽는 법·한계.

## 구조

```
docs/                       GitHub Pages 사이트 (Pages source: main / docs)
  index.html                화면 (단일 h1 · 테마 · i18n)
  app/app.js, styles.css    화면 애플리케이션 · 디자인 토큰(다크/라이트)
  engine/triage.js          자격 대조 핵심 — 요건 파싱·대조·분류·9단계 trace·신청 준비 카드
  engine/baseline.js        단순 키워드 매칭 Baseline
  engine/policy.js          거절 → 규칙 → 과거 시나리오 회귀시험 → 활성화/차단
  engine/evaluate.js        Precision/Recall/F1/오알람률
  engine/lexicon.js         알림 유형·조용히 통과 사유·판단 갈림 분류·거절 사유 (한/영)
  engine/text.js            정규화·금액 표기·HTML 이스케이프
  data/scenarios.js         벤치마크 코퍼스 (scripts/build_corpus.mjs 자동 생성)
  reports/benchmark.js      브라우저용 벤치마크 사본
  PRODUCT.md · SECURITY.md · WEEKLY_MAINTENANCE.md · screenshots/
scripts/
  build_corpus.mjs          결정적 코퍼스 생성기 (mustFlag ↔ 엔진 교차 확인)
  benchmark.mjs             벤치마크 7회 반복 · --gate 6검사 · reports/benchmark.json
  verify_doc_sync.py        문서 수치 ↔ 실측 대조
server/server.mjs           로컬 서버(정적 + /api/health·scenarios·analyze·compare·decide·rules·reset)
tests/                      단위 시험 82개 (node:test) · e2e_ui.py (Chromium 47검사)
.claude/skills/verify/      verify 스킬 + verify.recipe.json (agentic-repo-standard)
```

## 빠른 명령

```bash
npm test                                          # 단위 시험 82개
node scripts/build_corpus.mjs                     # 코퍼스 재생성 (docs/data/scenarios.js)
node scripts/benchmark.mjs                        # 벤치마크 7회 반복 → reports/benchmark.json · docs/reports/benchmark.js
node scripts/benchmark.mjs --gate --no-write      # 게이트 6/6 (보고서는 쓰지 않음)
python3 scripts/verify_doc_sync.py --gate         # 문서 수치 ↔ 실측 대조
HOST=127.0.0.1 PORT=8787 node server/server.mjs   # 로컬 서버 + 정적 화면
python3 tests/e2e_ui.py --base http://127.0.0.1:8787 --shots docs/screenshots
```

## 도메인 규칙 요약

**알림 (W1–W4)** — 지금 움직여야 하는 공고: `eligible` 자격 충족 · `deadline` 마감 임박(D-3 이내) · `reapply` 기수혜 제한 경과 후 재신청 · `extended` 추가 모집·마감 연장.

**조용히 통과 (Q1–Q8)** — 마감(`closed`) · 소재지·지역(`region`) · 업력(`career`) · 매출·규모(`scale`) · 대상 연령·법인형태·분야(`audience`) · 기수혜·중복·이미 신청(`prior`) · AI 비중·출품 규정(`ai_rule`, 상한·하한, 경계 ±10%p 는 판단 갈림) · 유료 참가비(`paid_fee`, 무료 공모전만 찾는 설정).

**판단 갈림 (G1)** — `region_priority` 지역 우선(타 지역도 신청 가능) · `duplicate_check` 타 지원사업 신청 중(중복 확인 필요) · `prior_check` 기수혜 이력 확인 필요 · `ai_check` AI 비중 경계 · `unclassified`.

**거절 사유** — 지역 우선은 알리지 않음 · 중복 지원 확인은 알리지 않음 · AI 비중 확인은 알리지 않음 · 이 유형의 판단 갈림은 알리지 않음 · 이 공고만 넘어감.

## 경계

- 자동 신청·자동 결제·서류 자동 제출·계정 로그인은 하지 않는다. 신청 준비 카드(체크리스트·마감·접수처)만 제시하고 신청·포기 결정은 사람이 승인한다.
- 구조화된 자격 요건 기준이라 공고문에 없는 서류 심사·발표 평가는 다루지 못한다.
- 모든 판단은 결정적이며 외부 LLM·네트워크를 부르지 않는다(의존성 0, Node 20+ 표준 라이브러리 · 브라우저 표준 API).

## 라이선스

MIT — [`LICENSE`](LICENSE)
