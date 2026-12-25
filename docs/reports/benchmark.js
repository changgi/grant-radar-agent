export const BENCHMARK = {
  "generatedAt": "2026-12-25T12:38:36.617Z",
  "corpus": {
    "scenarios": 32,
    "mustFlag": 26,
    "announcements": 128,
    "quietAnns": 97,
    "grayAlerts": 5,
    "byCategory": {
      "region": 3,
      "career": 3,
      "scale": 3,
      "prior": 4,
      "audience": 3,
      "ai": 4,
      "mixed": 3,
      "quiet": 5,
      "ambiguous": 4
    },
    "byAnnouncementKind": {
      "지원사업": 81,
      "공모전": 44,
      "R&D": 2,
      "바우처": 1
    },
    "mustByType": {
      "eligible": 17,
      "deadline": 5,
      "extended": 2,
      "reapply": 2
    },
    "quietByClass": {
      "region": 16,
      "closed": 13,
      "career": 15,
      "scale": 11,
      "prior": 13,
      "audience": 14,
      "ai_rule": 13,
      "paid_fee": 2
    },
    "grayByClass": {
      "ai_check": 1,
      "region_priority": 2,
      "duplicate_check": 2
    }
  },
  "repeat": 7,
  "systems": {
    "baseline": {
      "name": "baseline",
      "runs": 7,
      "scenarios": 32,
      "mustFlag": 26,
      "tp": 16,
      "fp": 85,
      "fn": 10,
      "precision": 0.158,
      "recall": 0.615,
      "f1": 0.252,
      "falseAlarmRate": 0.842,
      "falseAlarmPerScenario": 2.656,
      "scenariosWithFalseAlarm": 30,
      "latencyMs": {
        "n": 224,
        "mean": 0.007,
        "sd": 0.01,
        "min": 0,
        "median": 0.01,
        "p95": 0.02,
        "max": 0.12
      },
      "precisionRange": [
        0.158,
        0.158
      ],
      "recallRange": [
        0.615,
        0.615
      ],
      "f1Range": [
        0.252,
        0.252
      ],
      "perRun": [
        {
          "tp": 16,
          "fp": 85,
          "fn": 10,
          "precision": 0.158,
          "recall": 0.615,
          "f1": 0.252,
          "meanLatencyMs": 0.016
        },
        {
          "tp": 16,
          "fp": 85,
          "fn": 10,
          "precision": 0.158,
          "recall": 0.615,
          "f1": 0.252,
          "meanLatencyMs": 0.011
        },
        {
          "tp": 16,
          "fp": 85,
          "fn": 10,
          "precision": 0.158,
          "recall": 0.615,
          "f1": 0.252,
          "meanLatencyMs": 0.008
        },
        {
          "tp": 16,
          "fp": 85,
          "fn": 10,
          "precision": 0.158,
          "recall": 0.615,
          "f1": 0.252,
          "meanLatencyMs": 0.002
        },
        {
          "tp": 16,
          "fp": 85,
          "fn": 10,
          "precision": 0.158,
          "recall": 0.615,
          "f1": 0.252,
          "meanLatencyMs": 0
        },
        {
          "tp": 16,
          "fp": 85,
          "fn": 10,
          "precision": 0.158,
          "recall": 0.615,
          "f1": 0.252,
          "meanLatencyMs": 0.005
        },
        {
          "tp": 16,
          "fp": 85,
          "fn": 10,
          "precision": 0.158,
          "recall": 0.615,
          "f1": 0.252,
          "meanLatencyMs": 0.01
        }
      ],
      "perScenario": [
        {
          "id": "G01",
          "title": "세종 1인 영상 스튜디오 — 세종 공고만 적격, 타 지역 3건 제한",
          "category": "region",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 서울 미디어 콘텐츠 육성사업 — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 경기 콘텐츠 스타트업 지원 — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 부산 영상 산업 지원사업 — 공고문에 \"콘텐츠\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G02",
          "title": "서울 브랜딩 디자이너 — 전국 공모 적격, 대구·광주·마감 3건",
          "category": "region",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 대구 섬유·패션 디자인 지원사업 — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 광주 디자인 비즈니스 육성 — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2026 서울 디자인 어워드 — 공고문에 \"디자인\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G03",
          "title": "세종 예비창업자 — 세종·충남 아이디어 공모 마감 임박(D-2)",
          "category": "region",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 대전 스타트업 액셀러레이터 지원 — 공고문에 \"스타트업\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 전북 앱 개발 지원사업 — 공고문에 \"saas\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2026 SaaS 창업 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G04",
          "title": "경기 웹툰 작가 5년차 — 업력 3년 이하 공고 3건 탈락, 중장년 지원 적격",
          "category": "career",
          "tp": 0,
          "fp": 2,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2026 웹툰 스타트업 육성 (3년 이내) — 공고문에 \"웹툰\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 웹툰 작가 데뷔 지원 — 공고문에 \"웹툰\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "만 40세 이상 · 업력 제한 없음"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G05",
          "title": "부산 예비창업자 공예가 — 예비창업패키지 마감 임박(D-1)",
          "category": "career",
          "tp": 0,
          "fp": 1,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 공예·디자인 공모전 (업력 3년 이상) — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "deadline",
              "note": "부산·울산 · 예비창업자 · 마감 D-1"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G06",
          "title": "서울 2년차 법인 — R&D 공고 적격, 업력 3년 이상 3건 탈락",
          "category": "career",
          "tp": 0,
          "fp": 0,
          "fn": 1,
          "falsePositives": [],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "법인 · 업력 7년 이하"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G07",
          "title": "대전 1인 콘텐츠 사업자 — 매출 상한 공고 3건 탈락, 바우처 적격",
          "category": "scale",
          "tp": 0,
          "fp": 2,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 영세 창작자 지원사업 — 공고문에 \"창작\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 콘텐츠 소기업 지원 — 공고문에 \"콘텐츠\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "연 매출 1억원 이하 · 매출 4,800만원"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G08",
          "title": "경기 디자인 법인(직원 12명) — 소규모·영세 공고 3건 탈락",
          "category": "scale",
          "tp": 0,
          "fp": 2,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 소규모 디자인 스튜디오 지원 — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 영세 사업자 브랜딩 지원 — 공고문에 \"브랜딩\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "매출 3억 이하 · 직원 50명 이하"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G09",
          "title": "세종 웹툰 작가 — 매출 1.5억 상한 공고 적격, 마감 임박(D-3)",
          "category": "scale",
          "tp": 1,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 웹툰 스튜디오 지원 — 공고문에 \"웹툰\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G10",
          "title": "예비창업패키지 수혜자 — 동일 사업 3건 제외, 추가 선발 적격",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G11",
          "title": "부산 메이커 예비창업자 — 이미 신청·기수혜 3건, 패키지 적격",
          "category": "prior",
          "tp": 0,
          "fp": 2,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 부산 메이커 창업 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2026 메이커 창업 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "부산 · 예비창업자 · 다른 사업 기수혜는 무관"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G12",
          "title": "대구 디자인 사업자 — 기수혜 제한 경과, 재신청 가능",
          "category": "prior",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 콘텐츠 브랜딩 지원 — 공고문에 \"브랜딩\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 디자인 브랜딩 지원 — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 브랜드 마케팅 지원 — 공고문에 \"브랜딩\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G13",
          "title": "세종 웹툰 작가 2년차 — 웹툰 창작 지원 적격 (거절 시험용)",
          "category": "prior",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2026 웹툰 창작 지원사업 — 공고문에 \"웹툰\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 일러스트 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2026 웹툰 신인 공모전 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G14",
          "title": "서울 52세 콘텐츠 사업자 — 중장년 적격, 청년 공고 3건 탈락",
          "category": "audience",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 청년 콘텐츠 창작 지원 — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 청년 영상 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 청년 AI 창작 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G15",
          "title": "경기 SaaS 법인 — 법인 대상 적격, 개인·예비 3건 탈락",
          "category": "audience",
          "tp": 0,
          "fp": 2,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 개인사업자 AI 활용 지원 — 공고문에 \"ai\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 예비창업자 앱 개발 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "법인 대상"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G16",
          "title": "세종 공예·굿즈 작가 — 분야 일치 공고 마감 임박(D-3)",
          "category": "audience",
          "tp": 1,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 웹툰 창작 지원 — 공고문에 \"창작\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 AI 영상 공모전 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G17",
          "title": "서울 웹툰 작가(AI 70%) — AI 비중 규정 3건 탈락, 신인 선발 적격",
          "category": "ai",
          "tp": 0,
          "fp": 3,
          "fn": 1,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 AI 웹툰 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 디지털 일러스트 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 창작 웹툰 지원 — 공고문에 \"웹툰\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "AI 비중 규정 없음 · 웹툰·일러스트"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G18",
          "title": "대전 영상 작가(AI 0%) — AI 활용 공모 3건 탈락, 다큐 선발 적격",
          "category": "ai",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 AI 영상 공모전 (AI 비중 50% 이상) — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 AI 창작 웹드라마 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 AI 네이티브 광고 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G19",
          "title": "부산 영상 창작자(AI 60%) — 숏폼 지원 적격, AI 상한 3건 탈락",
          "category": "ai",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 AI 영상 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 영상 콘텐츠 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 AI 창작 영상제 — 공고문에 \"영상\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G20",
          "title": "세종 웹툰 작가(AI 25%) — AI 고지 공모 적격, AI 금지 3건 탈락",
          "category": "ai",
          "tp": 1,
          "fp": 3,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 순수 창작 일러스트 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 핸드드로잉 웹툰 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 오리지널 일러스트 어워드 — 공고문에 \"일러스트\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G21",
          "title": "세종 콘텐츠 스튜디오 — 적격 2건 + AI 비중 경계 1 + AI 규정 1",
          "category": "mixed",
          "tp": 2,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 AI 영상 챌린지 — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 AI 100% 생성 영상 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G22",
          "title": "서울 예비창업자 — 예창패 적격 + 청년 창업 재신청 가능",
          "category": "mixed",
          "tp": 0,
          "fp": 1,
          "fn": 2,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 법인 대상 SaaS 지원 — 공고문에 \"saas\" 가 보임"
            }
          ],
          "misses": [
            {
              "ann": "A1",
              "type": "eligible",
              "note": "서울 · 예비창업자"
            },
            {
              "ann": "A2",
              "type": "reapply",
              "note": "2024년 수혜 · 제한 1년 경과 → 재신청 가능"
            }
          ],
          "latencyMs": 0.01
        },
        {
          "id": "G23",
          "title": "경기 디자인 사업자 — 마감 연장 공모 + 저작권 지원 적격",
          "category": "mixed",
          "tp": 2,
          "fp": 2,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 창업 3년 이내 디자인 지원 — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2026 브랜드 디자인 어워드 — 공고문에 \"디자인\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G24",
          "title": "세종 콘텐츠 사업자 — 마감된 공고 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2026 콘텐츠 제작 지원사업 — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2026 영상 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2026 AI 창작 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2026 세종 창작 지원사업 — 공고문에 \"창작\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G25",
          "title": "세종 디자인 사업자 — 타 지역 공고 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 서울 디자인 지원사업 — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 경기 브랜딩 지원 — 공고문에 \"브랜딩\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 부산 창작 스튜디오 지원 — 공고문에 \"창작\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 대구 AI 디자인 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G26",
          "title": "서울 8년차 SaaS 법인 — 업력·매출·직원 조건 탈락 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 스타트업 액셀러레이터 지원 — 공고문에 \"스타트업\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 SaaS 스케일업 지원 — 공고문에 \"saas\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 앱 서비스 지원사업 — 공고문에 \"앱\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 AI 솔루션 지원 — 공고문에 \"ai\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G27",
          "title": "대전 공예 사업자 — 기수혜·이미 신청·타 지역 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 공예 창작 지원사업 — 공고문에 \"공예\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 굿즈 디자인 지원 — 공고문에 \"공예\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 공예 박람회 참가 지원 — 공고문에 \"공예\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 제주 디자인 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G28",
          "title": "부산 21세 웹툰 지망생 — 대상·유료 참가비 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 중장년 웹툰 지원사업 — 공고문에 \"웹툰\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 법인 웹툰 스튜디오 지원 — 공고문에 \"웹툰\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 웹툰 신인 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 SaaS 웹툰 앱 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G29",
          "title": "서울 콘텐츠 사업자 — 세종 거주자 우선 공고(판단 갈림)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 세종 창작자 지원사업 (세종 거주자 우선) — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 세종 영상 지원사업 — 공고문에 \"영상\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2026 콘텐츠 공모 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 콘텐츠 창작 지원 (업력 5년 이상) — 공고문에 \"콘텐츠\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G30",
          "title": "경기 디자인 사업자 — 부산 거주자 우선 공고(판단 갈림)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 부산 디자인 진흥 지원 (부산 거주자 우선) — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2026 디자인 어워드 — 공고문에 \"디자인\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 브랜딩 지원 (업력 5년 이상) — 공고문에 \"브랜딩\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 대구 디자인 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G31",
          "title": "세종 콘텐츠 사업자 — 타 지원사업 신청 중(중복 확인)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 영상 제작 지원사업 — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 부산 콘텐츠 지원사업 — 공고문에 \"콘텐츠\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2026 영상 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2027 창작 지원 (업력 5년 이상) — 공고문에 \"창작\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        },
        {
          "id": "G32",
          "title": "대전 공예 예비창업자 — 타 지원사업 신청 중(중복 확인)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 4,
          "fn": 0,
          "falsePositives": [
            {
              "type": "any",
              "grayClass": null,
              "annId": "A1",
              "text": "2027 공예 창업 지원사업 — 공고문에 \"공예\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A2",
              "text": "2027 법인 공예 지원 — 공고문에 \"공예\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A3",
              "text": "2027 굿즈 디자인 공모전 — 공고문에 \"공모\" 가 보임"
            },
            {
              "type": "any",
              "grayClass": null,
              "annId": "A4",
              "text": "2026 공예 공모 — 공고문에 \"공모\" 가 보임"
            }
          ],
          "misses": [],
          "latencyMs": 0.01
        }
      ]
    },
    "agentBase": {
      "name": "agent-base",
      "runs": 7,
      "scenarios": 32,
      "mustFlag": 26,
      "tp": 26,
      "fp": 5,
      "fn": 0,
      "precision": 0.839,
      "recall": 1,
      "f1": 0.912,
      "falseAlarmRate": 0.161,
      "falseAlarmPerScenario": 0.156,
      "scenariosWithFalseAlarm": 5,
      "latencyMs": {
        "n": 224,
        "mean": 0.518,
        "sd": 6.892,
        "min": 0.03,
        "median": 0.04,
        "p95": 0.1,
        "max": 103.19
      },
      "precisionRange": [
        0.839,
        0.839
      ],
      "recallRange": [
        1,
        1
      ],
      "f1Range": [
        0.912,
        0.912
      ],
      "perRun": [
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.057
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.091
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.051
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 3.274
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.051
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.047
        },
        {
          "tp": 26,
          "fp": 5,
          "fn": 0,
          "precision": 0.839,
          "recall": 1,
          "f1": 0.912,
          "meanLatencyMs": 0.051
        }
      ],
      "perScenario": [
        {
          "id": "G01",
          "title": "세종 1인 영상 스튜디오 — 세종 공고만 적격, 타 지역 3건 제한",
          "category": "region",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.07
        },
        {
          "id": "G02",
          "title": "서울 브랜딩 디자이너 — 전국 공모 적격, 대구·광주·마감 3건",
          "category": "region",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G03",
          "title": "세종 예비창업자 — 세종·충남 아이디어 공모 마감 임박(D-2)",
          "category": "region",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G04",
          "title": "경기 웹툰 작가 5년차 — 업력 3년 이하 공고 3건 탈락, 중장년 지원 적격",
          "category": "career",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G05",
          "title": "부산 예비창업자 공예가 — 예비창업패키지 마감 임박(D-1)",
          "category": "career",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.06
        },
        {
          "id": "G06",
          "title": "서울 2년차 법인 — R&D 공고 적격, 업력 3년 이상 3건 탈락",
          "category": "career",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G07",
          "title": "대전 1인 콘텐츠 사업자 — 매출 상한 공고 3건 탈락, 바우처 적격",
          "category": "scale",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G08",
          "title": "경기 디자인 법인(직원 12명) — 소규모·영세 공고 3건 탈락",
          "category": "scale",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G09",
          "title": "세종 웹툰 작가 — 매출 1.5억 상한 공고 적격, 마감 임박(D-3)",
          "category": "scale",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G10",
          "title": "예비창업패키지 수혜자 — 동일 사업 3건 제외, 추가 선발 적격",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G11",
          "title": "부산 메이커 예비창업자 — 이미 신청·기수혜 3건, 패키지 적격",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G12",
          "title": "대구 디자인 사업자 — 기수혜 제한 경과, 재신청 가능",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G13",
          "title": "세종 웹툰 작가 2년차 — 웹툰 창작 지원 적격 (거절 시험용)",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G14",
          "title": "서울 52세 콘텐츠 사업자 — 중장년 적격, 청년 공고 3건 탈락",
          "category": "audience",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G15",
          "title": "경기 SaaS 법인 — 법인 대상 적격, 개인·예비 3건 탈락",
          "category": "audience",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G16",
          "title": "세종 공예·굿즈 작가 — 분야 일치 공고 마감 임박(D-3)",
          "category": "audience",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.28
        },
        {
          "id": "G17",
          "title": "서울 웹툰 작가(AI 70%) — AI 비중 규정 3건 탈락, 신인 선발 적격",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G18",
          "title": "대전 영상 작가(AI 0%) — AI 활용 공모 3건 탈락, 다큐 선발 적격",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G19",
          "title": "부산 영상 창작자(AI 60%) — 숏폼 지원 적격, AI 상한 3건 탈락",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G20",
          "title": "세종 웹툰 작가(AI 25%) — AI 고지 공모 적격, AI 금지 3건 탈락",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G21",
          "title": "세종 콘텐츠 스튜디오 — 적격 2건 + AI 비중 경계 1 + AI 규정 1",
          "category": "mixed",
          "tp": 2,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "ai_check",
              "annId": "A3",
              "text": "2027 AI 영상 챌린지 — AI 비중 경계 — 확인 필요 2027 AI 영상 챌린지 AI 비중 45% — 상한 50% 에 근접(10%p 이내) · 증빙 확인 필요"
            }
          ],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G22",
          "title": "서울 예비창업자 — 예창패 적격 + 청년 창업 재신청 가능",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G23",
          "title": "경기 디자인 사업자 — 마감 연장 공모 + 저작권 지원 적격",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G24",
          "title": "세종 콘텐츠 사업자 — 마감된 공고 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G25",
          "title": "세종 디자인 사업자 — 타 지역 공고 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G26",
          "title": "서울 8년차 SaaS 법인 — 업력·매출·직원 조건 탈락 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G27",
          "title": "대전 공예 사업자 — 기수혜·이미 신청·타 지역 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G28",
          "title": "부산 21세 웹툰 지망생 — 대상·유료 참가비 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.1
        },
        {
          "id": "G29",
          "title": "서울 콘텐츠 사업자 — 세종 거주자 우선 공고(판단 갈림)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "region_priority",
              "annId": "A1",
              "text": "2027 세종 창작자 지원사업 (세종 거주자 우선) — 지역 우선 — 타 지역도 신청 가능 2027 세종 창작자 지원사업 (세종 거주자 우선) \"2027 세종 창작자 지원사업 (세종 거주자 우선)\" — 세종 거주자 "
            }
          ],
          "misses": [],
          "latencyMs": 0.07
        },
        {
          "id": "G30",
          "title": "경기 디자인 사업자 — 부산 거주자 우선 공고(판단 갈림)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "region_priority",
              "annId": "A1",
              "text": "2027 부산 디자인 진흥 지원 (부산 거주자 우선) — 지역 우선 — 타 지역도 신청 가능 2027 부산 디자인 진흥 지원 (부산 거주자 우선) \"2027 부산 디자인 진흥 지원 (부산 거주자 우선)\" — 부산 거"
            }
          ],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G31",
          "title": "세종 콘텐츠 사업자 — 타 지원사업 신청 중(중복 확인)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "duplicate_check",
              "annId": "A1",
              "text": "2027 영상 제작 지원사업 — 타 지원사업 중복 확인 필요 2027 영상 제작 지원사업 현재 신청 중인 지원사업 1건(2026 청년창업 지원사업) — 타 정부지원사업 중복 지원 제한에 걸리는지 확인이 필요합니다"
            }
          ],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G32",
          "title": "대전 공예 예비창업자 — 타 지원사업 신청 중(중복 확인)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "duplicate_check",
              "annId": "A1",
              "text": "2027 공예 창업 지원사업 — 타 지원사업 중복 확인 필요 2027 공예 창업 지원사업 현재 신청 중인 지원사업 1건(2026 메이커 창업 공모) — 타 정부지원사업 중복 지원 제한에 걸리는지 확인이 필요합니다"
            }
          ],
          "misses": [],
          "latencyMs": 0.07
        }
      ]
    },
    "agentLearned": {
      "name": "agent-learned",
      "runs": 7,
      "scenarios": 32,
      "mustFlag": 26,
      "tp": 26,
      "fp": 1,
      "fn": 0,
      "precision": 0.963,
      "recall": 1,
      "f1": 0.981,
      "falseAlarmRate": 0.037,
      "falseAlarmPerScenario": 0.031,
      "scenariosWithFalseAlarm": 1,
      "latencyMs": {
        "n": 224,
        "mean": 0.484,
        "sd": 6.382,
        "min": 0.03,
        "median": 0.04,
        "p95": 0.11,
        "max": 95.56
      },
      "precisionRange": [
        0.963,
        0.963
      ],
      "recallRange": [
        1,
        1
      ],
      "f1Range": [
        0.981,
        0.981
      ],
      "perRun": [
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.05
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.04
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.047
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 3.041
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.064
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.049
        },
        {
          "tp": 26,
          "fp": 1,
          "fn": 0,
          "precision": 0.963,
          "recall": 1,
          "f1": 0.981,
          "meanLatencyMs": 0.096
        }
      ],
      "perScenario": [
        {
          "id": "G01",
          "title": "세종 1인 영상 스튜디오 — 세종 공고만 적격, 타 지역 3건 제한",
          "category": "region",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.11
        },
        {
          "id": "G02",
          "title": "서울 브랜딩 디자이너 — 전국 공모 적격, 대구·광주·마감 3건",
          "category": "region",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G03",
          "title": "세종 예비창업자 — 세종·충남 아이디어 공모 마감 임박(D-2)",
          "category": "region",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G04",
          "title": "경기 웹툰 작가 5년차 — 업력 3년 이하 공고 3건 탈락, 중장년 지원 적격",
          "category": "career",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G05",
          "title": "부산 예비창업자 공예가 — 예비창업패키지 마감 임박(D-1)",
          "category": "career",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 1.35
        },
        {
          "id": "G06",
          "title": "서울 2년차 법인 — R&D 공고 적격, 업력 3년 이상 3건 탈락",
          "category": "career",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.1
        },
        {
          "id": "G07",
          "title": "대전 1인 콘텐츠 사업자 — 매출 상한 공고 3건 탈락, 바우처 적격",
          "category": "scale",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.06
        },
        {
          "id": "G08",
          "title": "경기 디자인 법인(직원 12명) — 소규모·영세 공고 3건 탈락",
          "category": "scale",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G09",
          "title": "세종 웹툰 작가 — 매출 1.5억 상한 공고 적격, 마감 임박(D-3)",
          "category": "scale",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G10",
          "title": "예비창업패키지 수혜자 — 동일 사업 3건 제외, 추가 선발 적격",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G11",
          "title": "부산 메이커 예비창업자 — 이미 신청·기수혜 3건, 패키지 적격",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.11
        },
        {
          "id": "G12",
          "title": "대구 디자인 사업자 — 기수혜 제한 경과, 재신청 가능",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G13",
          "title": "세종 웹툰 작가 2년차 — 웹툰 창작 지원 적격 (거절 시험용)",
          "category": "prior",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G14",
          "title": "서울 52세 콘텐츠 사업자 — 중장년 적격, 청년 공고 3건 탈락",
          "category": "audience",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G15",
          "title": "경기 SaaS 법인 — 법인 대상 적격, 개인·예비 3건 탈락",
          "category": "audience",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G16",
          "title": "세종 공예·굿즈 작가 — 분야 일치 공고 마감 임박(D-3)",
          "category": "audience",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G17",
          "title": "서울 웹툰 작가(AI 70%) — AI 비중 규정 3건 탈락, 신인 선발 적격",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.08
        },
        {
          "id": "G18",
          "title": "대전 영상 작가(AI 0%) — AI 활용 공모 3건 탈락, 다큐 선발 적격",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G19",
          "title": "부산 영상 창작자(AI 60%) — 숏폼 지원 적격, AI 상한 3건 탈락",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G20",
          "title": "세종 웹툰 작가(AI 25%) — AI 고지 공모 적격, AI 금지 3건 탈락",
          "category": "ai",
          "tp": 1,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G21",
          "title": "세종 콘텐츠 스튜디오 — 적격 2건 + AI 비중 경계 1 + AI 규정 1",
          "category": "mixed",
          "tp": 2,
          "fp": 1,
          "fn": 0,
          "falsePositives": [
            {
              "type": "gray",
              "grayClass": "ai_check",
              "annId": "A3",
              "text": "2027 AI 영상 챌린지 — AI 비중 경계 — 확인 필요 2027 AI 영상 챌린지 AI 비중 45% — 상한 50% 에 근접(10%p 이내) · 증빙 확인 필요"
            }
          ],
          "misses": [],
          "latencyMs": 0.06
        },
        {
          "id": "G22",
          "title": "서울 예비창업자 — 예창패 적격 + 청년 창업 재신청 가능",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.04
        },
        {
          "id": "G23",
          "title": "경기 디자인 사업자 — 마감 연장 공모 + 저작권 지원 적격",
          "category": "mixed",
          "tp": 2,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G24",
          "title": "세종 콘텐츠 사업자 — 마감된 공고 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G25",
          "title": "세종 디자인 사업자 — 타 지역 공고 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G26",
          "title": "서울 8년차 SaaS 법인 — 업력·매출·직원 조건 탈락 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G27",
          "title": "대전 공예 사업자 — 기수혜·이미 신청·타 지역 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.03
        },
        {
          "id": "G28",
          "title": "부산 21세 웹툰 지망생 — 대상·유료 참가비 4건",
          "category": "quiet",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.19
        },
        {
          "id": "G29",
          "title": "서울 콘텐츠 사업자 — 세종 거주자 우선 공고(판단 갈림)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.09
        },
        {
          "id": "G30",
          "title": "경기 디자인 사업자 — 부산 거주자 우선 공고(판단 갈림)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G31",
          "title": "세종 콘텐츠 사업자 — 타 지원사업 신청 중(중복 확인)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.05
        },
        {
          "id": "G32",
          "title": "대전 공예 예비창업자 — 타 지원사업 신청 중(중복 확인)",
          "category": "ambiguous",
          "tp": 0,
          "fp": 0,
          "fn": 0,
          "falsePositives": [],
          "misses": [],
          "latencyMs": 0.07
        }
      ]
    }
  },
  "learning": {
    "episodes": [
      {
        "scenarioId": "G29",
        "annId": "A1",
        "reasonCode": "region_priority_ok",
        "why": "세종 거주자 우선 공고는 우선순위만 낮을 뿐 신청할 수 있어 매번 올릴 필요가 없다",
        "accepted": true,
        "message": "오탐 2건 감소 · 미탐 0건",
        "ruleId": "R-1",
        "validation": {
          "passed": true,
          "misses": 0,
          "tpBefore": 26,
          "fpBefore": 5,
          "fnBefore": 0,
          "tpAfter": 26,
          "fpAfter": 3,
          "fnAfter": 0,
          "fpReduced": 2,
          "fpFixed": [
            {
              "scenarioId": "G29",
              "type": "gray",
              "grayClass": "region_priority",
              "text": "2027 세종 창작자 지원사업 (세종 거주자 우선) — 지역 우선 — 타 지역도 신청 가능 2027 세종 창작자 지원사업 (세종 거주자 우선) \"2027 세종 창"
            },
            {
              "scenarioId": "G30",
              "type": "gray",
              "grayClass": "region_priority",
              "text": "2027 부산 디자인 진흥 지원 (부산 거주자 우선) — 지역 우선 — 타 지역도 신청 가능 2027 부산 디자인 진흥 지원 (부산 거주자 우선) \"2027 부산"
            }
          ],
          "missList": [],
          "reason": "오탐 2건 감소 · 미탐 0건",
          "cases": 32
        }
      },
      {
        "scenarioId": "G31",
        "annId": "A1",
        "reasonCode": "duplicate_check_ok",
        "why": "신청 중인 사업과 실제로 겹치는지는 내가 안다 — 알림 대신 내가 확인한다",
        "accepted": true,
        "message": "오탐 2건 감소 · 미탐 0건",
        "ruleId": "R-2",
        "validation": {
          "passed": true,
          "misses": 0,
          "tpBefore": 26,
          "fpBefore": 3,
          "fnBefore": 0,
          "tpAfter": 26,
          "fpAfter": 1,
          "fnAfter": 0,
          "fpReduced": 2,
          "fpFixed": [
            {
              "scenarioId": "G31",
              "type": "gray",
              "grayClass": "duplicate_check",
              "text": "2027 영상 제작 지원사업 — 타 지원사업 중복 확인 필요 2027 영상 제작 지원사업 현재 신청 중인 지원사업 1건(2026 청년창업 지원사업) — 타 정부지"
            },
            {
              "scenarioId": "G32",
              "type": "gray",
              "grayClass": "duplicate_check",
              "text": "2027 공예 창업 지원사업 — 타 지원사업 중복 확인 필요 2027 공예 창업 지원사업 현재 신청 중인 지원사업 1건(2026 메이커 창업 공모) — 타 정부지"
            }
          ],
          "missList": [],
          "reason": "오탐 2건 감소 · 미탐 0건",
          "cases": 32
        }
      },
      {
        "scenarioId": "G13",
        "annId": "A1",
        "reasonCode": "this_only",
        "why": "G13 A1 웹툰 창작 지원 알림을 건너뛰려 함",
        "accepted": false,
        "message": "미탐 1건 발생 — 규칙 차단",
        "ruleId": "R-3",
        "validation": {
          "passed": false,
          "misses": 1,
          "tpBefore": 26,
          "fpBefore": 1,
          "fnBefore": 0,
          "tpAfter": 25,
          "fpAfter": 1,
          "fnAfter": 1,
          "fpReduced": 0,
          "fpFixed": [],
          "missList": [
            {
              "scenarioId": "G13",
              "title": "세종 웹툰 작가 2년차 — 웹툰 창작 지원 적격 (거절 시험용)",
              "ann": "A1",
              "type": "eligible",
              "note": "다른 사업 · 웹툰·일러스트 일치"
            }
          ],
          "reason": "미탐 1건 발생 — 규칙 차단",
          "cases": 32
        }
      }
    ],
    "activeRules": [
      {
        "id": "R-1",
        "reasonCode": "region_priority_ok",
        "reasonText": "거주자 우선(타 지역도 가능)은 알리지 않음",
        "scope": {
          "reasonType": "gray",
          "grayClass": "region_priority"
        }
      },
      {
        "id": "R-2",
        "reasonCode": "duplicate_check_ok",
        "reasonText": "중복 지원 확인은 알리지 않음",
        "scope": {
          "reasonType": "gray",
          "grayClass": "duplicate_check"
        }
      }
    ]
  }
};
