# EVIDENCE — 지원사업 레이더 (grant-radar-agent)

> 2026-12-25 타산지석 7호 · 2026 LangChain Personal Agent Hackathon
> 모든 수치는 실제 실행 결과다 — 재현 명령을 함께 적는다.

## 한눈에

- **제품**: 「지원사업 레이더 — Grant Radar Agent」 — 1인 기업·창작자 프로필과 지원사업·공모전 공고를 대조해 **지금 움직여야 하는 공고만** 근거·신청 준비 카드로 알리고, 부적격·중복·마감은 이유와 함께 조용히 통과시키는 지원사업 자격 대조 에이전트.
- **저장소**: https://github.com/changgi/grant-radar-agent (public, MIT) — 로컬 `/workspace/repos/grant-radar-agent`
- **라이브**: https://changgi.github.io/grant-radar-agent/ (GitHub Pages, source `main` / `docs`)
- **구조**: `docs/engine/{triage,policy,baseline,evaluate,lexicon,text}.js` · `docs/data/scenarios.js` · `docs/app/{app.js,styles.css}` · `docs/index.html` · `server/server.mjs` · `scripts/{build_corpus.mjs,benchmark.mjs,verify_doc_sync.py}` · `tests/`(단위 4파일 + `e2e_ui.py`) · `docs/{PRODUCT,SECURITY,WEEKLY_MAINTENANCE}.md` · `DESIGN.md` · `AGENTS.md`

## 1. 실측 (32개 시나리오 · 공고 128건 · 정답 적격 알림 26건 · 7회 반복)

| 시스템 | 정밀도 | 재현율 | F1 | TP | FP | FN | 오알람률 | 지연 중앙(ms) | p95(ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 단순 Baseline (공고문 키워드 매칭) | 0.158 | 0.615 | 0.252 | 16 | 85 | 10 | 84.2% | 0.01 | 0.02 |
| 에이전트 · 기본 규칙 | 0.839 | 1.000 | 0.912 | 26 | 5 | 0 | 16.1% | 0.04 | 0.10 |
| **에이전트 · 학습 규칙 후** | **0.963** | **1.000** | **0.981** | **26** | **1** | **0** | **3.7%** | **0.04** | **0.11** |

- 원시 결과: `reports/benchmark.json` · `docs/reports/benchmark.js` · 상세: `BENCHMARK_REPORT.md`
- 거절 → 규칙 → 회귀시험 3건: R-1 활성(지역 우선, 오탐 5→3) · R-2 활성(중복 확인, 오탐 3→1) · R-3 **차단**(G13 A1 거절 → 미탐 1). 화면 E2E 흐름: G21 A3(AI 비중 경계) 거절 → R-4 활성(오탐 1→0) · G13 A1 거절 → R-5 차단(미탐 1).
- 코퍼스: 분류 9종(region 3 · career 3 · scale 3 · prior 4 · audience 3 · ai 4 · mixed 3 · quiet 5 · ambiguous 4) · 공고 유형(지원사업 81 · 공모전 44 · R&D 2 · 바우처 1) · 정답 유형(eligible 17 · deadline 5 · extended 2 · reapply 2) · 조용히 통과 97 · 판단 갈림 5(지역 우선 2 · 중복 확인 2 · AI 비중 경계 1)

## 2. 표준 · 품질

| 항목 | 결과 | 명령 |
| --- | --- | --- |
| `agentic-repo-standard` lint | **100.0 / 100** · PASS (RS-1~RS-10) | `python3 <툴킷>/skills/agentic-repo-standard/scripts/repo_standard.py lint --project . --json .verify/lint.json --md .verify/lint.md` |
| `agentic-repo-standard` run | **PASS** (checks 7/7 · 기동 224 ms / 한도 1500 · `ci_p90_minutes` N/A) | `… repo_standard.py run --project . --out .verify` |
| 단위 시험 | **82 / 82** (`node:test` · triage 41 · baseline 15 · policy 14 · server 12) | `npm test` |
| 벤치마크 게이트 | **6 / 6 PASS** | `node scripts/benchmark.mjs --gate --no-write` |
| 문서 수치 대조 | **55 / 55** (어긋남 0) | `python3 scripts/verify_doc_sync.py --gate` |
| 화면 E2E (로컬 Chromium) | **47 / 47** — `docs/screenshots/e2e-results.json` | `python3 tests/e2e_ui.py --base http://127.0.0.1:8787 --shots docs/screenshots` |
| AI 티 정적 스캔 (`slop_scan.py`) | 파일 11 · **fail 0 · warn 0 · info 0** | `python3 …/scripts/slop_scan.py check --path docs --gate` |
| `audit_ui_craft.py` (로컬) | **100.0 A+** · core 6/6 · extended 9/9 · release gate ok (failed 0 · warned 0) — `docs/ui-craft-local.json` | `python3 …/scripts/audit_ui_craft.py --url http://127.0.0.1:8787/ --json docs/ui-craft-local.json --gate` |
| verify 리포트 | `docs/verify-report.json` · `docs/verify-report.md` | `.verify/` |

## 3. 도메인 구현 요약

- **요건 대조(`deriveSignals`)**: 마감 → 이미 신청 → 소재지(지역 제한·지역 우선) → 법인형태 → 업력 → 매출 → 연령 → 직원 → 분야 → 기수혜(제한 기간 내 재수혜·제한 경과 재신청) → 중복 지원(신청 중인 사업) → AI 비중(상한·하한, 경계 ±10%p) → 참가비(무료만 설정).
- **알림 W1–W4**: 자격 충족 `eligible` · 마감 임박 `deadline`(D-3 이내) · 재신청 `reapply`(기수혜 제한 경과) · 추가 모집·마감 연장 `extended`. 알림마다 **신청 준비 카드**(마감·혜택·준비물 체크리스트·접수처·지금→승인 후·제출 전 확인)가 붙는다.
- **조용히 통과 Q1–Q8**: 마감 · 소재지·지역 · 업력 · 매출·규모 · 대상(연령·법인형태·분야) · 기수혜·중복·이미 신청 · AI 비중·출품 규정 · 유료 참가비.
- **판단 갈림 G1**: 지역 우선(타 지역도 가능) · 타 지원사업 중복 확인 필요 · 기수혜 이력 확인 필요 · AI 비중 경계 · 미분류.
- **상태 머신 12상태 · 9단계 trace**: `normalize_profile → parse_announcements → match_profile → extract_signals → assess_deadline → match_runbook → classify_impact → apply_policy → escalate_hitl`.
- **HITL**: 알림은 승인(신청 검토 목록에 담김 — 자동 신청·결제 없음) 또는 거절(사유 → 규칙 후보 → 32개 시나리오 회귀시험 → 활성/차단).
- **한국어/영어**: `?lang=en` 또는 상단 `EN` 버튼 — 화면·공고·요건·알림 문장이 영어로 바뀐다(한글 비율 0.0034 < 0.05). **다크/라이트** 테마 토글(`data-theme`).

## 4. 증빙 파일

- `BENCHMARK_REPORT.md` — 채점 정의 · 세 시스템 비교 · 회차별 반복 · 시나리오별 FP/FN · 게이트
- `reports/benchmark.json` · `docs/reports/benchmark.js` — 원시 벤치마크
- `docs/screenshots/` — 01-triage-desktop · 02-hitl-approved · 03-reject-reasons · 04-rule-activated · 05-rule-blocked · 06-replay · 07-rules · 08-benchmark · 09-how · 10-triage-390 · 11-triage-light · 12-triage-en · og-cover.png (1200×630) · `e2e-results.json` · `e2e-results-live.json`
- `docs/ui-craft-local.json` · `docs/ui-craft-live.json`
- `docs/verify-report.json` · `docs/verify-report.md` · `.verify/lint.json` · `.verify/lint.md`
- `.claude/skills/verify/{SKILL.md,verify.recipe.json}` — verify 스킬과 레시피
- `docs/PRODUCT.md` · `DESIGN.md` · `docs/SECURITY.md` · `docs/WEEKLY_MAINTENANCE.md` · `AGENTS.md`

## 5. 배포 (CI · Pages · 라이브)

- **CI**: `.github/workflows/ci.yml` — run [`51788554371`](https://github.com/changgi/grant-radar-agent/actions/runs/51788554371) (커밋 `ee5017d` `Add CI workflow`) **success** · 잡 `6초`(12:57:13→12:57:19 UTC) · 구문 검사 → `npm test`(82) → 벤치마크 게이트 → 문서 수치 대조 → 서버 health·화면 200 확인 모두 success. 워크플로 커밋은 GitHub App 권한으로 push 할 수 없어 웹 편집기로 `main` 에 커밋했고, 로컬 사본은 `ci/github-workflows/ci.yml` 과 글자까지 같다.
- **Pages**: `main` / `docs` (Deploy from a branch) — Pages build `51788429180` (`584acb6`) · `51788551808` (`ee5017d`) **success** → https://changgi.github.io/grant-radar-agent/ **HTTP 200** (15,969 B) · `/app/app.js` 200.
- **라이브 E2E**: `docs/screenshots/e2e-results-live.json` — **47 / 47** (같은 Chromium, GitHub Pages 대상: 승인·거절 활성/차단·재생·테마 전환·영어 전환·375px·390px).
- **라이브 ui-craft**: `docs/ui-craft-live.json` — **100.0 A+** · strict pass · release gate 5/5 pass (failed 0 · warned 0) — `mob_390_live` 390px 넘침 0px · `en_switch_live` ko=0.881 → en=0.001.
- **커밋 이력**: `584acb6` v1.0.0(53파일, 워크플로 제외) → `ee5017d` Add CI workflow(웹 편집기, 63줄) → 증빙 통합 커밋(이 문서·라이브 결과)
- **백업**: Google Drive `peacle` → [`2026_타산지석7호_grant-radar-agent_20261225`](https://drive.google.com/drive/folders/1i7Wa93D0thT5hp5YDeQRu5Kp3M9uLXmQ) (폴더 `1i7Wa93D0thT5hp5YDeQRu5Kp3M9uLXmQ`, 12파일 — 소스 zip · BENCHMARK_REPORT.md · EVIDENCE.md · README.md · benchmark.json · 스크린샷 7장) · `deliverables/hackathon-10-projects-20261225/grant-radar-agent_20261225.zip`

## 6. 재현 명령

```bash
npm test                                        # 단위 시험 82개
node scripts/build_corpus.mjs                   # 코퍼스 재생성 (mustFlag ↔ 엔진 교차 확인)
node scripts/benchmark.mjs --gate --no-write    # 벤치마크 게이트 6/6
node scripts/benchmark.mjs                      # 7회 반복 → reports/benchmark.json · docs/reports/benchmark.js
python3 scripts/verify_doc_sync.py --gate       # 문서 수치 ↔ 실측 대조 55/55
HOST=127.0.0.1 PORT=8787 node server/server.mjs
python3 tests/e2e_ui.py --base http://127.0.0.1:8787 --shots docs/screenshots   # 47검사
python3 /workspace/ui-craft-harness/scripts/audit_ui_craft.py --url http://127.0.0.1:8787/ --gate
python3 /workspace/ui-craft-harness/scripts/slop_scan.py check --path docs --gate
```
