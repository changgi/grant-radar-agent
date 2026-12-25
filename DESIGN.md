# grant-radar-agent — 디자인 규칙 (DESIGN.md)

> 화면의 색 · 글꼴 · 간격 · 컴포넌트를 이 문서의 토큰만으로 정한다. 토큰은 `docs/app/styles.css` 의 `:root` 와 `:root[data-theme="light"]` 에 있다.
> 최종 갱신: 2026-12-25

## 색 (Color)

- **다크(기본)** — 깊은 남색 검정 바탕 `--bg #0e1116` · `--surface #151a21` · `--surface-2 #1c232d`, 연한 청백 글자 `--ink #edf1f5`, 보조 글자 `--muted #8f9cab`, 헤어라인 `--line #26303b` · `--line-strong #3b4a5a`.
- **라이트** (`data-theme="light"`) — 바탕 `--bg #f5f7fa` · `--surface #ffffff` · `--surface-2 #eef2f7`, 글자 `--ink #131a23`, 보조 `--muted #556372`, 헤어라인 `--line #d9e0e8`.
- 강조는 코발트 하나: `--accent #6ea8fe` / `--accent-ink #9cc2ff` / `--accent-soft #15233d` (라이트: `--accent #2f5fd0`, `--accent-soft #e3ebfb`).
- 상태색: 알림 `--alert #ff8f7e`(`--alert-soft #351b19`), 주의·판단 갈림 `--warn #e8b95a`(`--warn-soft #2c2612`), 통과·학습 후 `--ok #7fd6a1`(`--ok-soft #12291d`), 조용히 통과 `--quiet #9fb4c8`(`--quiet-soft #182630`).
- 신청 준비 카드 전/후 색: 지금 상태 `--del-bg #3a1d1b` · `--del-ink #ffa196`, 승인 후 `--ins-bg #14302a` · `--ins-ink #8fe0cb`.
- 상단 바 `--header-bg #0a0d12` · 청백 글자 `--header-ink #eef3f8` (라이트 `#101b2c`). 그라데이션·번지는 그림자·유리 효과는 쓰지 않는다.

## 글꼴 (Font)

- 제목: `--serif` (Noto Serif KR → Nanum Myeongjo → Apple SD Gothic Neo → Georgia). 굵기 600, 자간 −0.01em, `word-break: keep-all`.
- 본문: `--sans` (Apple SD Gothic Neo → Malgun Gothic → Noto Sans KR → system). 15px / 줄 높이 1.6 / 굵기 400.
- 도구 이름·마감 D-day·요건·코드·파일 경로: `--mono` (ui-monospace 계열). 12–13px.
- 크기 단계: h1 `clamp(28px, 4.2vw, 46px)`, 화면 제목 34px, 섹션 20–24px, 본문 15px, 보조 13px, 라벨 12px. 굵기 800/900·자간 넓은 대문자·이탤릭은 쓰지 않는다.

## 간격 (Spacing)

- 4px 눈금: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64px. 카드 안 여백 14–24px, 카드 사이 12–20px, 섹션 사이 28–32px.
- 본문 폭 최대 1240px, 좌우 여백 24px(640px 이하 16px). 960px 이하에서 두 단 → 한 단, 375px·390px 에서 가로 넘침 0.
- 모서리: 작은 요소 8px, 카드 12px, 패널 16px. 알약(999px) 반지름은 쓰지 않는다.

## 컴포넌트 (Component)

- **버튼** `.btn` — 최소 높이 40px(작은 버튼 32px), 10px 모서리, 1px 헤어라인. 변형: `primary`(신청 준비 승인), `accent`(공고 대조 실행·거절 검증), `danger`(거절), `ghost`. 호버는 색·테두리만 바뀐다(0.16s). 상단 바의 `EN`·테마 버튼은 작은 ghost.
- **패널** `.panel` — 바탕 + 1px 헤어라인 + 16px 모서리, 안 여백 24px.
- **신청자 프로필** `.notice` — 프로필 칩(법인형태·소재지·업력·매출·연령·분야·AI 비중·무료 공모전만), 이름 줄, 기수혜·신청 중 목록.
- **공고 카드** `.ann` — 번호(A1)·개최처, 마감 D-day(모노, 오른쪽), 공고 제목(세리프 17px), 유형·참가비·준비물 수 메타, 자격 요건 목록 `.req-list`(왼쪽 2px 띠), 판정 칩(알림 W1 / 판단 갈림 G1 / 조용히 통과 Q2 / 학습 규칙 R-1).
- **요약 띠** `.summary-bar` — 1px 간격의 셀 5개(분석한 공고·사람에게 묻는 알림·판단 갈림·조용히 통과·학습 규칙 적용), 숫자는 세리프 24px.
- **알림 카드** `.finding` — 왼쪽 4px 띠(알림·판단 갈림 주의·조용히 통과 회색), 배지 칩, 제목(세리프 17px), 설명, 요건 대조표 `.evidence-box`(`√` 통과 · `×` 불충족 · `?` 확인 필요), 신청 준비 카드 `.prepare-box`(준비물 체크리스트·지금/승인 후 두 줄·접수처·제출 전 확인), 승인/거절 버튼. 거절 상자 `.reject-box` 는 사유 라디오 5개 + 메모 + 회귀시험 버튼.
- **회귀시험 결과** `.validation.pass|fail` — 규칙 번호·사유·오탐 전/후·미탐·차단 사유 목록.
- **재생 타임라인** `.tl-step` — 번호·도구 이름(모노)·설명·ms. 현재 단계는 코발트 테두리와 옅은 바탕. 스테이지는 단계 데이터 JSON 을 보여 준다.
- **표** — 헤어라인만, 숫자 칸은 모노 오른쪽 정렬. 가장 좋은 행은 `--ok-soft` 바탕.
- 상태 칩 `.chip` — ok / warn / alert / quiet / neutral 5종. 8px 모서리, 12px 굵기 600.

## 접근성 (Accessibility)

- 본문 대비 4.5:1 이상(다크: `--ink #edf1f5` on `--surface #151a21` 약 14:1, `--muted #8f9cab` on `--surface` 약 6:1; 라이트: `--ink #131a23` on `#ffffff` 약 17:1, `--muted #556372` on `#ffffff` 약 6:1).
- 키보드 초점 표시 `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`, 본문 건너뛰기 링크, `aria-pressed`(시나리오 목록), `aria-current`(내비게이션·재생 단계), `aria-live="polite"`(결과 영역).
- `<h1>` 은 화면에 하나(공고 대조), 나머지 화면 제목은 `<h2 class="h-lg">`. 모든 입력에 `aria-label` 또는 연결된 라벨. 언어 전환 시 `<html lang>` 도 바꾼다.
- `prefers-reduced-motion: reduce` 에서 모든 전환·스크롤 애니메이션을 끈다. 터치 요소 `touch-action: manipulation`, 최소 높이 32–40px. 이미지 없음(alt 이슈 없음).
