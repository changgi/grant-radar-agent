// 벤치마크 코퍼스 — 32개 "지원사업·공모전 자격 대조" 시나리오 (신청자 프로필 1명 × 공고 4건 = 128건)
// 자동 생성: node scripts/build_corpus.mjs (결정적 · 수작업 금지)
//
//   scenario  : { id, title, titleEn, category, applicant, announcements[4], mustFlag[] }
//   applicant : { entityType:'pre'|'sole'|'corp', region, age, years, revenue, employees, field, aiRatio,
//                 priorBenefits, activeApplications, freeOnly, interests[] }
//   announcement: { id, title, titleEn, host, kind, daysLeft, fee, extended, extraRound, alreadyApplied,
//                   benefit, lines, criteria:{ region, entityTypes, yearsMin/Max, revenueMax, ageMin/Max,
//                   employeesMax, fields, priorBenefit, duplicateApplication, aiRatioMax/Min }, checklist }
//   mustFlag  : 사람에게 반드시 알려야 하는 정답 알림 — { ann:'A1', type:'eligible'|'deadline'|'reapply'|'extended', note }
//
// 분류: region · career · scale · prior · audience · ai · mixed · quiet · ambiguous

export const SCENARIOS = [
  {
    "id": "G01",
    "title": "세종 1인 영상 스튜디오 — 세종 공고만 적격, 타 지역 3건 제한",
    "titleEn": "Sejong solo video studio — only the Sejong grant fits; 3 out-of-region",
    "category": "region",
    "applicant": {
      "id": "G01",
      "label": "세종 1인 영상 스튜디오 무늬",
      "labelEn": "Muni Studio — Sejong solo video studio",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 34,
      "years": 2,
      "revenue": 48000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 40,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 콘텐츠 제작 지원사업 (세종)",
        "titleEn": "2027 Content Production Grant (Sejong)",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "제작비 최대 2,000만원 · 장비 대여",
        "benefitEn": "Up to ₩20M production cost · equipment rental",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "세종"
            ],
            "allowedEn": [
              "Sejong"
            ],
            "priority": false
          },
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 세종 소재 · 분야 콘텐츠·영상",
          "□ 지원내용: 제작비 최대 2,000만원 · 장비 대여",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Sejong based · field Content & Video",
          "- Support: Up to ₩20M production cost · equipment rental",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A2",
        "title": "2027 서울 미디어 콘텐츠 육성사업",
        "titleEn": "2027 Seoul Media Content Program",
        "host": "서울시",
        "hostEn": "Seoul Metropolitan Government",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "서울"
            ],
            "allowedEn": [
              "Seoul"
            ],
            "priority": false
          },
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 서울 소재 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Seoul based · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 경기 콘텐츠 스타트업 지원",
        "titleEn": "2027 Gyeonggi Content Startup Grant",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "경기",
              "인천"
            ],
            "allowedEn": [
              "Gyeonggi",
              "Incheon"
            ],
            "priority": false
          },
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 경기·인천 소재 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Gyeonggi · Incheon based · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      },
      {
        "id": "A4",
        "title": "2027 부산 영상 산업 지원사업",
        "titleEn": "2027 Busan Video Industry Grant",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 15,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "부산"
            ],
            "allowedEn": [
              "Busan"
            ],
            "priority": false
          },
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 부산 소재 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-15 까지"
        ],
        "linesEn": [
          "- Eligibility: Busan based · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-15"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "세종 소재 · 콘텐츠·영상 분야 일치"
      }
    ]
  },
  {
    "id": "G02",
    "title": "서울 브랜딩 디자이너 — 전국 공모 적격, 대구·광주·마감 3건",
    "titleEn": "Seoul branding designer — national contest fits; 3 blocked (region/closed)",
    "category": "region",
    "applicant": {
      "id": "G02",
      "label": "서울 브랜딩 디자이너 유담",
      "labelEn": "Yudam — Seoul branding designer",
      "entityType": "sole",
      "region": "서울",
      "regionEn": "Seoul",
      "age": 38,
      "years": 3,
      "revenue": 62000000,
      "employees": 0,
      "field": "디자인",
      "fieldEn": "Design",
      "aiRatio": 15,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "디자인",
        "브랜딩",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 전국 브랜딩 디자인 공모전",
        "titleEn": "2027 National Branding Design Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "상금 2,000만원 · 기업 매칭",
        "benefitEn": "₩20M prize · corporate matching",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "전국"
            ],
            "allowedEn": [
              "Nationwide"
            ],
            "priority": false
          },
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 소재 · 분야 디자인",
          "□ 지원내용: 상금 2,000만원 · 기업 매칭",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide based · field Design",
          "- Support: ₩20M prize · corporate matching",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A2",
        "title": "2027 대구 섬유·패션 디자인 지원사업",
        "titleEn": "2027 Daegu Textile & Fashion Design Grant",
        "host": "대구시",
        "hostEn": "Daegu Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "대구"
            ],
            "allowedEn": [
              "Daegu"
            ],
            "priority": false
          },
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 대구 소재 · 분야 디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Daegu based · field Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A3",
        "title": "2027 광주 디자인 비즈니스 육성",
        "titleEn": "2027 Gwangju Design Business Program",
        "host": "광주시",
        "hostEn": "Gwangju Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 7,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "광주"
            ],
            "allowedEn": [
              "Gwangju"
            ],
            "priority": false
          },
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 광주 소재 · 분야 디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-7 까지"
        ],
        "linesEn": [
          "- Eligibility: Gwangju based · field Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-7"
        ]
      },
      {
        "id": "A4",
        "title": "2026 서울 디자인 어워드",
        "titleEn": "2026 Seoul Design Award",
        "host": "서울시",
        "hostEn": "Seoul Metropolitan Government",
        "kind": "공모전",
        "daysLeft": -5,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "서울"
            ],
            "allowedEn": [
              "Seoul"
            ],
            "priority": false
          },
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 서울 소재 · 분야 디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+5)"
        ],
        "linesEn": [
          "- Eligibility: Seoul based · field Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+5)"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "전국 대상 · 디자인 분야"
      }
    ]
  },
  {
    "id": "G03",
    "title": "세종 예비창업자 — 세종·충남 아이디어 공모 마감 임박(D-2)",
    "titleEn": "Sejong pre-founder — Sejong–Chungnam idea contest closing soon (D-2)",
    "category": "region",
    "applicant": {
      "id": "G03",
      "label": "세종 예비창업자 김도윤 (SaaS 아이디어)",
      "labelEn": "Doyun Kim — pre-founder in Sejong (SaaS idea)",
      "entityType": "pre",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 29,
      "years": 0,
      "revenue": 0,
      "employees": 0,
      "field": "SaaS·앱",
      "fieldEn": "SaaS & Apps",
      "aiRatio": 30,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "SaaS",
        "앱",
        "AI",
        "스타트업"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 세종·충남 창업 아이디어 공모",
        "titleEn": "2027 Sejong–Chungnam Startup Idea Contest",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "공모전",
        "daysLeft": 2,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "상금 1,000만원 · 액셀러레이팅",
        "benefitEn": "₩10M prize · acceleration",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "세종",
              "충남"
            ],
            "allowedEn": [
              "Sejong",
              "Chungnam"
            ],
            "priority": false
          },
          "entityTypes": [
            "pre",
            "sole"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 세종·충남 소재 · 예비창업자·개인사업자",
          "□ 지원내용: 상금 1,000만원 · 액셀러레이팅",
          "□ 접수기간: D-2 까지"
        ],
        "linesEn": [
          "- Eligibility: Sejong · Chungnam based · Pre-founder · Sole proprietor",
          "- Support: ₩10M prize · acceleration",
          "- Deadline: D-2"
        ]
      },
      {
        "id": "A2",
        "title": "2027 대전 스타트업 액셀러레이터 지원",
        "titleEn": "2027 Daejeon Startup Accelerator Grant",
        "host": "대전시",
        "hostEn": "Daejeon Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 20,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "대전"
            ],
            "allowedEn": [
              "Daejeon"
            ],
            "priority": false
          },
          "entityTypes": [
            "pre",
            "sole",
            "corp"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 대전 소재 · 예비창업자·개인사업자·법인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-20 까지"
        ],
        "linesEn": [
          "- Eligibility: Daejeon based · Pre-founder · Sole proprietor · Corporation",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-20"
        ]
      },
      {
        "id": "A3",
        "title": "2027 전북 앱 개발 지원사업",
        "titleEn": "2027 Jeonbuk App Development Grant",
        "host": "전북특별자치도",
        "hostEn": "Jeonbuk Province",
        "kind": "지원사업",
        "daysLeft": 14,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "전북"
            ],
            "allowedEn": [
              "Jeonbuk"
            ],
            "priority": false
          },
          "fields": [
            "SaaS·앱"
          ],
          "fieldsEn": [
            "SaaS & Apps"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전북 소재 · 분야 SaaS·앱",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-14 까지"
        ],
        "linesEn": [
          "- Eligibility: Jeonbuk based · field SaaS & Apps",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-14"
        ]
      },
      {
        "id": "A4",
        "title": "2026 SaaS 창업 공모",
        "titleEn": "2026 SaaS Startup Contest",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "공모전",
        "daysLeft": -3,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "전국"
            ],
            "allowedEn": [
              "Nationwide"
            ],
            "priority": false
          }
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+3)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+3)"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "deadline",
        "note": "세종·충남 대상 · 예비창업자 · 마감 D-2"
      }
    ]
  },
  {
    "id": "G04",
    "title": "경기 웹툰 작가 5년차 — 업력 3년 이하 공고 3건 탈락, 중장년 지원 적격",
    "titleEn": "Gyeonggi webtoon artist (5 yrs) — 3 grants capped at 3 yrs fail",
    "category": "career",
    "applicant": {
      "id": "G04",
      "label": "경기 웹툰 작가 5년차 박하",
      "labelEn": "Hana Park — 5-yr webtoon artist in Gyeonggi",
      "entityType": "sole",
      "region": "경기",
      "regionEn": "Gyeonggi",
      "age": 41,
      "years": 5,
      "revenue": 120000000,
      "employees": 1,
      "field": "웹툰·일러스트",
      "fieldEn": "Webtoon & Illustration",
      "aiRatio": 20,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "웹툰",
        "일러스트",
        "콘텐츠",
        "AI"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 중장년 생활문화 예술인 지원사업",
        "titleEn": "2027 Mid-career Living Arts Grant",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "활동비 300만원 · 작업 공간 지원",
        "benefitEn": "₩3M activity grant · studio space",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "ageMin": 40
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 만 40~세",
          "□ 지원내용: 활동비 300만원 · 작업 공간 지원",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · age 40–any",
          "- Support: ₩3M activity grant · studio space",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A2",
        "title": "2027 경기 청년창업 지원사업",
        "titleEn": "2027 Gyeonggi Youth Startup Grant",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMax": 3
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 0~3년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 0–3 yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11"
        ]
      },
      {
        "id": "A3",
        "title": "2026 웹툰 스타트업 육성 (3년 이내)",
        "titleEn": "2026 Webtoon Startup Program (≤3 yrs)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMax": 3,
          "fields": [
            "웹툰·일러스트"
          ],
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 0~3년 · 분야 웹툰·일러스트",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 0–3 yrs · field Webtoon & Illustration",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A4",
        "title": "2027 웹툰 작가 데뷔 지원",
        "titleEn": "2027 Webtoon Artist Debut Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 13,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMax": 2
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 0~2년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-13 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 0–2 yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-13"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "만 40세 이상 · 업력 제한 없음"
      }
    ]
  },
  {
    "id": "G05",
    "title": "부산 예비창업자 공예가 — 예비창업패키지 마감 임박(D-1)",
    "titleEn": "Busan craft pre-founder — Pre-Founder Package closing (D-1)",
    "category": "career",
    "applicant": {
      "id": "G05",
      "label": "부산 예비창업자 공예가 이서",
      "labelEn": "Seo Lee — pre-founder craft maker in Busan",
      "entityType": "pre",
      "region": "부산",
      "regionEn": "Busan",
      "age": 33,
      "years": 0,
      "revenue": 0,
      "employees": 0,
      "field": "공예·굿즈",
      "fieldEn": "Craft & Goods",
      "aiRatio": 10,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "공예",
        "굿즈",
        "디자인",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 예비창업패키지 (부산·울산)",
        "titleEn": "2027 Pre-Founder Package (Busan–Ulsan)",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 1,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "부산",
              "울산"
            ],
            "allowedEn": [
              "Busan",
              "Ulsan"
            ],
            "priority": false
          },
          "entityTypes": [
            "pre"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 부산·울산 소재 · 예비창업자",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-1 까지"
        ],
        "linesEn": [
          "- Eligibility: Busan · Ulsan based · Pre-founder",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-1"
        ]
      },
      {
        "id": "A2",
        "title": "부산 창업도약패키지 (창업 3년~7년)",
        "titleEn": "Busan Startup Leap Package (3–7 yrs)",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 3,
          "yearsMax": 7
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 3~7년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 3–7 yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 소상공인 성장 지원 (업력 2년 이상)",
        "titleEn": "2027 Small Business Growth Grant (2+ yrs)",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 2
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 2~제한 없음년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 2–any yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A4",
        "title": "2027 공예·디자인 공모전 (업력 3년 이상)",
        "titleEn": "2027 Craft & Design Contest (3+ yrs)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 3,
          "fields": [
            "공예·굿즈"
          ],
          "fieldsEn": [
            "Craft & Goods"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 3~제한 없음년 · 분야 공예·굿즈",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 3–any yrs · field Craft & Goods",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "deadline",
        "note": "부산·울산 · 예비창업자 · 마감 D-1"
      }
    ]
  },
  {
    "id": "G06",
    "title": "서울 2년차 법인 — R&D 공고 적격, 업력 3년 이상 3건 탈락",
    "titleEn": "Seoul 2-yr corporation — R&D grant fits; 3 need 3+ yrs",
    "category": "career",
    "applicant": {
      "id": "G06",
      "label": "서울 2년차 법인 테크랩",
      "labelEn": "TechLab — 2-yr corporation in Seoul",
      "entityType": "corp",
      "region": "서울",
      "regionEn": "Seoul",
      "age": 45,
      "years": 2,
      "revenue": 180000000,
      "employees": 4,
      "field": "SaaS·앱",
      "fieldEn": "SaaS & Apps",
      "aiRatio": 35,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "SaaS",
        "앱",
        "AI",
        "스타트업"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 기술혁신 R&D 지원사업",
        "titleEn": "2027 Tech Innovation R&D Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "R&D",
        "daysLeft": 14,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "R&D 자금 최대 2억원",
        "benefitEn": "Up to ₩200M R&D grant",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "sole",
            "corp"
          ],
          "yearsMax": 7
        },
        "checklist": [
          "사업자등록증 사본",
          "연구개발계획서",
          "기술성 평가표"
        ],
        "checklistEn": [
          "Business registration copy",
          "R&D plan",
          "Technical evaluation sheet"
        ],
        "lines": [
          "□ 지원대상: 전국 · 개인사업자·법인 · 업력 0~7년",
          "□ 지원내용: R&D 자금 최대 2억원",
          "□ 접수기간: D-14 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Sole proprietor · Corporation · business age 0–7 yrs",
          "- Support: Up to ₩200M R&D grant",
          "- Deadline: D-14"
        ]
      },
      {
        "id": "A2",
        "title": "2027 창업도약패키지",
        "titleEn": "2027 Startup Leap Package",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 3
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 3~제한 없음년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 3–any yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 소상공인 혁신 지원",
        "titleEn": "2027 Small Business Innovation Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 3,
          "yearsMax": 7
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 3~7년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 3–7 yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A4",
        "title": "2026 기술혁신 R&D 지원사업",
        "titleEn": "2026 Tech Innovation R&D Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "R&D",
        "daysLeft": -8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "sole",
            "corp"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "연구개발계획서",
          "기술성 평가표"
        ],
        "checklistEn": [
          "Business registration copy",
          "R&D plan",
          "Technical evaluation sheet"
        ],
        "lines": [
          "□ 지원대상: 전국 · 개인사업자·법인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+8)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Sole proprietor · Corporation",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+8)"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "법인 · 업력 7년 이하"
      }
    ]
  },
  {
    "id": "G07",
    "title": "대전 1인 콘텐츠 사업자 — 매출 상한 공고 3건 탈락, 바우처 적격",
    "titleEn": "Daejeon solo content business — 3 revenue caps fail; voucher fits",
    "category": "scale",
    "applicant": {
      "id": "G07",
      "label": "대전 1인 콘텐츠 사업자 윤슬",
      "labelEn": "Yunseul — one-person content business in Daejeon",
      "entityType": "sole",
      "region": "대전",
      "regionEn": "Daejeon",
      "age": 31,
      "years": 2,
      "revenue": 48000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 25,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 소상공인 디지털 전환 바우처",
        "titleEn": "2027 Small Business Digital Voucher",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "바우처",
        "daysLeft": 7,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "디지털 도구·교육 바우처 500만원",
        "benefitEn": "₩5M voucher for digital tools & training",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 100000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서",
          "견인 견적서"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan",
          "Quotation"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 1억원 이하",
          "□ 지원내용: 디지털 도구·교육 바우처 500만원",
          "□ 접수기간: D-7 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 1억원",
          "- Support: ₩5M voucher for digital tools & training",
          "- Deadline: D-7"
        ]
      },
      {
        "id": "A2",
        "title": "2027 소상공인 맞춤형 성장 지원",
        "titleEn": "2027 Small Business Growth Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 30000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 3,000만원 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 3,000만원",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 영세 창작자 지원사업",
        "titleEn": "2027 Micro Creator Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 30000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 3,000만원 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 3,000만원",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A4",
        "title": "2027 콘텐츠 소기업 지원",
        "titleEn": "2027 Content Micro-enterprise Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 20000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 2,000만원 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 2,000만원",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "연 매출 1억원 이하 · 매출 4,800만원"
      }
    ]
  },
  {
    "id": "G08",
    "title": "경기 디자인 법인(직원 12명) — 소규모·영세 공고 3건 탈락",
    "titleEn": "Gyeonggi design corporation (12 staff) — 3 small/zero-revenue grants fail",
    "category": "scale",
    "applicant": {
      "id": "G08",
      "label": "경기 디자인 법인 스튜디오 벨",
      "labelEn": "Studio Bell — design corporation in Gyeonggi",
      "entityType": "corp",
      "region": "경기",
      "regionEn": "Gyeonggi",
      "age": 40,
      "years": 4,
      "revenue": 210000000,
      "employees": 12,
      "field": "디자인",
      "fieldEn": "Design",
      "aiRatio": 15,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "디자인",
        "브랜딩",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 중소기업 수출 역량 강화 지원",
        "titleEn": "2027 SME Export Capability Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "해외 전시·통역 최대 3,000만원",
        "benefitEn": "Up to ₩30M for overseas fairs & interpretation",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 300000000,
          "employeesMax": 50
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 3억원 이하 · 직원 50명 이하",
          "□ 지원내용: 해외 전시·통역 최대 3,000만원",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 3억원 · ≤ 50 employees",
          "- Support: Up to ₩30M for overseas fairs & interpretation",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A2",
        "title": "2027 소규모 디자인 스튜디오 지원",
        "titleEn": "2027 Small Design Studio Grant",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "employeesMax": 5
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 직원 5명 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · ≤ 5 employees",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11"
        ]
      },
      {
        "id": "A3",
        "title": "2027 1인 디자이너 지원사업",
        "titleEn": "2027 Solo Designer Grant",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 13,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "employeesMax": 1
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 직원 1명 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-13 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · ≤ 1 employees",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-13"
        ]
      },
      {
        "id": "A4",
        "title": "2027 영세 사업자 브랜딩 지원",
        "titleEn": "2027 Micro Business Branding Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 15,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 100000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 1억원 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-15 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 1억원",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-15"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "매출 3억 이하 · 직원 50명 이하"
      }
    ]
  },
  {
    "id": "G09",
    "title": "세종 웹툰 작가 — 매출 1.5억 상한 공고 적격, 마감 임박(D-3)",
    "titleEn": "Sejong webtoon artist — 150M revenue cap fits, closing (D-3)",
    "category": "scale",
    "applicant": {
      "id": "G09",
      "label": "세종 웹툰 작가 3년차 조이",
      "labelEn": "Joy — 3-yr webtoon artist in Sejong",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 36,
      "years": 3,
      "revenue": 85000000,
      "employees": 0,
      "field": "웹툰·일러스트",
      "fieldEn": "Webtoon & Illustration",
      "aiRatio": 30,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "웹툰",
        "일러스트",
        "AI",
        "콘텐츠"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 웹툰 IP 해외 진출 지원",
        "titleEn": "2027 Webtoon IP Overseas Expansion Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 3,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 150000000,
          "fields": [
            "웹툰·일러스트"
          ],
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 1.5억원 이하 · 분야 웹툰·일러스트",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-3 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 1.5억원 · field Webtoon & Illustration",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-3"
        ]
      },
      {
        "id": "A2",
        "title": "2027 매출 5천만 소상공인 지원",
        "titleEn": "2027 Small Business Grant (≤₩50M)",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 50000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 5,000만원 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 5,000만원",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 청년 창작자 지원금",
        "titleEn": "2027 Youth Creator Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 40000000,
          "ageMax": 39
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 4,000만원 이하 · 만 0~39세",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 4,000만원 · age any–39",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A4",
        "title": "2027 웹툰 스튜디오 지원",
        "titleEn": "2027 Webtoon Studio Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 14,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 30000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 3,000만원 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-14 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 3,000만원",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-14"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "deadline",
        "note": "매출 1.5억 이하 · 웹툰·일러스트 · 마감 D-3"
      }
    ]
  },
  {
    "id": "G10",
    "title": "예비창업패키지 수혜자 — 동일 사업 3건 제외, 추가 선발 적격",
    "titleEn": "2026 Pre-Founder Package recipient — 3 excluded; extra round fits",
    "category": "prior",
    "applicant": {
      "id": "G10",
      "label": "세종 1년차 콘텐츠 사업자 한결",
      "labelEn": "Hangyeol — 1-yr content business in Sejong",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 32,
      "years": 1,
      "revenue": 20000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 20,
      "priorBenefits": [
        {
          "programId": "yebi",
          "programName": "2026 예비창업패키지",
          "programNameEn": "2026 Pre-Founder Package",
          "year": 2026
        }
      ],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 콘텐츠 창작 지원사업 (추가 선발)",
        "titleEn": "2027 Content Creation Grant (extra round)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": true,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "content-2027",
            "programName": "콘텐츠 창작 지원사업",
            "programNameEn": "Content Creation Grant",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지 · 추가 선발",
          "□ 유의사항: 같은 사업(콘텐츠 창작 지원사업) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11 · extra round",
          "- Notes: Content Creation Grant recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A2",
        "title": "2027 예비창업패키지 (세종·충남)",
        "titleEn": "2027 Pre-Founder Package (Sejong–Chungnam)",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "세종",
              "충남"
            ],
            "allowedEn": [
              "Sejong",
              "Chungnam"
            ],
            "priority": false
          },
          "priorBenefit": {
            "programId": "yebi",
            "programName": "예비창업패키지",
            "programNameEn": "Pre-Founder Package",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 세종·충남 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지",
          "□ 유의사항: 같은 사업(예비창업패키지) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Sejong · Chungnam based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10",
          "- Notes: Pre-Founder Package recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A3",
        "title": "2027 예비창업패키지 추가 선발",
        "titleEn": "2027 Pre-Founder Package extra round",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 6,
        "fee": 0,
        "extended": false,
        "extraRound": true,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "yebi",
            "programName": "예비창업패키지",
            "programNameEn": "Pre-Founder Package",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-6 까지 · 추가 선발",
          "□ 유의사항: 같은 사업(예비창업패키지) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-6 · extra round",
          "- Notes: Pre-Founder Package recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A4",
        "title": "2026 예비창업패키지",
        "titleEn": "2026 Pre-Founder Package",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 5,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "yebi",
            "programName": "예비창업패키지",
            "programNameEn": "Pre-Founder Package",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-5 까지",
          "□ 유의사항: 같은 사업(예비창업패키지) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-5",
          "- Notes: Pre-Founder Package recipients within 3 yrs excluded"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "extended",
        "note": "다른 사업(콘텐츠 창작) · 추가 선발"
      }
    ]
  },
  {
    "id": "G11",
    "title": "부산 메이커 예비창업자 — 이미 신청·기수혜 3건, 패키지 적격",
    "titleEn": "Busan maker pre-founder — applied/prior 3 blocked; package fits",
    "category": "prior",
    "applicant": {
      "id": "G11",
      "label": "부산 예비창업자 메이커 정우",
      "labelEn": "Jeongwoo — pre-founder maker in Busan",
      "entityType": "pre",
      "region": "부산",
      "regionEn": "Busan",
      "age": 27,
      "years": 0,
      "revenue": 0,
      "employees": 0,
      "field": "공예·굿즈",
      "fieldEn": "Craft & Goods",
      "aiRatio": 0,
      "priorBenefits": [
        {
          "programId": "maker-2025",
          "programName": "2025 메이커 창업 공모",
          "programNameEn": "2025 Maker Startup Contest",
          "year": 2025
        }
      ],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "공예",
        "굿즈",
        "디자인",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 부산 예비창업패키지",
        "titleEn": "2027 Busan Pre-Founder Package",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "부산"
            ],
            "allowedEn": [
              "Busan"
            ],
            "priority": false
          },
          "entityTypes": [
            "pre"
          ],
          "priorBenefit": {
            "programId": "yebi-2027",
            "programName": "예비창업패키지",
            "programNameEn": "Pre-Founder Package",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 부산 소재 · 예비창업자",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지",
          "□ 유의사항: 같은 사업(예비창업패키지) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Busan based · Pre-founder",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8",
          "- Notes: Pre-Founder Package recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A2",
        "title": "2027 부산 메이커 창업 공모",
        "titleEn": "2027 Busan Maker Startup Contest",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "공모전",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": true,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A3",
        "title": "2026 메이커 창업 공모",
        "titleEn": "2026 Maker Startup Contest",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "공모전",
        "daysLeft": 7,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "maker-2025",
            "programName": "메이커 창업 공모",
            "programNameEn": "Maker Startup Contest",
            "withinYears": 3
          }
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-7 까지",
          "□ 유의사항: 같은 사업(메이커 창업 공모) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-7",
          "- Notes: Maker Startup Contest recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A4",
        "title": "2027 서울 메이커 스페이스 지원",
        "titleEn": "2027 Seoul Makerspace Grant",
        "host": "서울시",
        "hostEn": "Seoul Metropolitan Government",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "서울"
            ],
            "allowedEn": [
              "Seoul"
            ],
            "priority": false
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 서울 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Seoul based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "부산 · 예비창업자 · 다른 사업 기수혜는 무관"
      }
    ]
  },
  {
    "id": "G12",
    "title": "대구 디자인 사업자 — 기수혜 제한 경과, 재신청 가능",
    "titleEn": "Daegu design business — exclusion window passed; may reapply",
    "category": "prior",
    "applicant": {
      "id": "G12",
      "label": "대구 디자인 사업자 4년차 온유",
      "labelEn": "Onyu — 4-yr design business in Daegu",
      "entityType": "sole",
      "region": "대구",
      "regionEn": "Daegu",
      "age": 44,
      "years": 4,
      "revenue": 90000000,
      "employees": 0,
      "field": "디자인",
      "fieldEn": "Design",
      "aiRatio": 10,
      "priorBenefits": [
        {
          "programId": "brand-2024",
          "programName": "2024 브랜딩 지원사업",
          "programNameEn": "2024 Branding Grant",
          "year": 2024
        }
      ],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "디자인",
        "브랜딩",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 브랜딩 지원사업",
        "titleEn": "2027 Branding Grant",
        "host": "대구시",
        "hostEn": "Daegu Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 6,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "brand-2024",
            "programName": "브랜딩 지원사업",
            "programNameEn": "Branding Grant",
            "withinYears": 1
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-6 까지",
          "□ 유의사항: 같은 사업(브랜딩 지원사업) 1년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-6",
          "- Notes: Branding Grant recipients within 1 yrs excluded"
        ]
      },
      {
        "id": "A2",
        "title": "2027 콘텐츠 브랜딩 지원",
        "titleEn": "2027 Content Branding Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "brand-2024",
            "programName": "브랜딩 지원사업",
            "programNameEn": "Branding Grant",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 같은 사업(브랜딩 지원사업) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: Branding Grant recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A3",
        "title": "2027 디자인 브랜딩 지원",
        "titleEn": "2027 Design Branding Grant",
        "host": "대구시",
        "hostEn": "Daegu Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "brand-2024",
            "programName": "브랜딩 지원사업",
            "programNameEn": "Branding Grant",
            "withinYears": 5
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지",
          "□ 유의사항: 같은 사업(브랜딩 지원사업) 5년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11",
          "- Notes: Branding Grant recipients within 5 yrs excluded"
        ]
      },
      {
        "id": "A4",
        "title": "2027 브랜드 마케팅 지원",
        "titleEn": "2027 Brand Marketing Grant",
        "host": "대구시",
        "hostEn": "Daegu Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "brand-2024",
            "programName": "브랜딩 지원사업",
            "programNameEn": "Branding Grant",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지",
          "□ 유의사항: 같은 사업(브랜딩 지원사업) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12",
          "- Notes: Branding Grant recipients within 3 yrs excluded"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "reapply",
        "note": "2024년 수혜 · 제한 1년 경과 → 재신청 가능"
      }
    ]
  },
  {
    "id": "G13",
    "title": "세종 웹툰 작가 2년차 — 웹툰 창작 지원 적격 (거절 시험용)",
    "titleEn": "Sejong webtoon artist (2 yrs) — Webtoon Creation Grant fits (reject test)",
    "category": "prior",
    "applicant": {
      "id": "G13",
      "label": "세종 웹툰 작가 2년차 소담",
      "labelEn": "Sodam — 2-yr webtoon artist in Sejong",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 35,
      "years": 2,
      "revenue": 40000000,
      "employees": 0,
      "field": "웹툰·일러스트",
      "fieldEn": "Webtoon & Illustration",
      "aiRatio": 30,
      "priorBenefits": [
        {
          "programId": "webtoon-2025",
          "programName": "2025 웹툰 창작 지원",
          "programNameEn": "2025 Webtoon Creation Grant",
          "year": 2025
        }
      ],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "웹툰",
        "일러스트",
        "AI"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 웹툰 창작 지원사업",
        "titleEn": "2027 Webtoon Creation Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 4,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "웹툰·일러스트"
          ],
          "priorBenefit": {
            "programId": "webtoon-2027",
            "programName": "웹툰 창작 지원사업",
            "programNameEn": "Webtoon Creation Grant",
            "withinYears": 3
          },
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 웹툰·일러스트",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-4 까지",
          "□ 유의사항: 같은 사업(웹툰 창작 지원사업) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Webtoon & Illustration",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-4",
          "- Notes: Webtoon Creation Grant recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A2",
        "title": "2026 웹툰 창작 지원사업",
        "titleEn": "2026 Webtoon Creation Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "webtoon-2025",
            "programName": "웹툰 창작 지원",
            "programNameEn": "Webtoon Creation Grant",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지",
          "□ 유의사항: 같은 사업(웹툰 창작 지원) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8",
          "- Notes: Webtoon Creation Grant recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A3",
        "title": "2027 일러스트 공모전",
        "titleEn": "2027 Illustration Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "webtoon-2025",
            "programName": "웹툰 창작 지원",
            "programNameEn": "Webtoon Creation Grant",
            "withinYears": 3
          }
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지",
          "□ 유의사항: 같은 사업(웹툰 창작 지원) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10",
          "- Notes: Webtoon Creation Grant recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A4",
        "title": "2026 웹툰 신인 공모전",
        "titleEn": "2026 Webtoon Rookie Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": -2,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+2)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+2)"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "다른 사업 · 웹툰·일러스트 일치"
      }
    ]
  },
  {
    "id": "G14",
    "title": "서울 52세 콘텐츠 사업자 — 중장년 적격, 청년 공고 3건 탈락",
    "titleEn": "Seoul 52-yr content owner — senior grant fits; 3 youth grants fail",
    "category": "audience",
    "applicant": {
      "id": "G14",
      "label": "서울 52세 콘텐츠 사업자 명수",
      "labelEn": "Myeongsu — 52-yr-old content business owner in Seoul",
      "entityType": "sole",
      "region": "서울",
      "regionEn": "Seoul",
      "age": 52,
      "years": 3,
      "revenue": 70000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 20,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 중장년 콘텐츠 제작 지원사업",
        "titleEn": "2027 Senior Content Production Grant",
        "host": "서울시",
        "hostEn": "Seoul Metropolitan Government",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "ageMin": 40
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 만 40~세",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · age 40–any",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A2",
        "title": "2027 청년 콘텐츠 창작 지원",
        "titleEn": "2027 Youth Content Creation Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "ageMax": 39
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 만 0~39세",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · age any–39",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11"
        ]
      },
      {
        "id": "A3",
        "title": "2027 청년 영상 공모전",
        "titleEn": "2027 Youth Video Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "ageMax": 34
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 만 0~34세",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · age any–34",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      },
      {
        "id": "A4",
        "title": "2027 청년 AI 창작 공모",
        "titleEn": "2027 Youth AI Creation Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 13,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "ageMax": 39
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 만 0~39세",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-13 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · age any–39",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-13"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "만 40세 이상 · 52세"
      }
    ]
  },
  {
    "id": "G15",
    "title": "경기 SaaS 법인 — 법인 대상 적격, 개인·예비 3건 탈락",
    "titleEn": "Gyeonggi SaaS corporation — corp-only grant fits; 3 others fail",
    "category": "audience",
    "applicant": {
      "id": "G15",
      "label": "경기 SaaS 법인 클라우드원",
      "labelEn": "CloudOne — SaaS corporation in Gyeonggi",
      "entityType": "corp",
      "region": "경기",
      "regionEn": "Gyeonggi",
      "age": 37,
      "years": 3,
      "revenue": 150000000,
      "employees": 3,
      "field": "SaaS·앱",
      "fieldEn": "SaaS & Apps",
      "aiRatio": 45,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "SaaS",
        "앱",
        "AI",
        "스타트업"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 기술 사업화 지원사업",
        "titleEn": "2027 Technology Commercialization Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "시제품 제작비 최대 8,000만원",
        "benefitEn": "Up to ₩80M for prototype production",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "corp"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 법인",
          "□ 지원내용: 시제품 제작비 최대 8,000만원",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Corporation",
          "- Support: Up to ₩80M for prototype production",
          "- Deadline: D-8"
        ]
      },
      {
        "id": "A2",
        "title": "2027 1인 창작자 지원사업",
        "titleEn": "2027 Solo Creator Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "sole",
            "pre"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 개인사업자·예비창업자",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Sole proprietor · Pre-founder",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A3",
        "title": "2027 개인사업자 AI 활용 지원",
        "titleEn": "2027 Sole Proprietor AI Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "sole"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 개인사업자",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Sole proprietor",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A4",
        "title": "2027 예비창업자 앱 개발 공모",
        "titleEn": "2027 Pre-founder App Contest",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "공모전",
        "daysLeft": 14,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "pre"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 예비창업자",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-14 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Pre-founder",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-14"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "법인 대상"
      }
    ]
  },
  {
    "id": "G16",
    "title": "세종 공예·굿즈 작가 — 분야 일치 공고 마감 임박(D-3)",
    "titleEn": "Sejong craft maker — matching field grant closing (D-3)",
    "category": "audience",
    "applicant": {
      "id": "G16",
      "label": "세종 공예 굿즈 작가 2년차 은하",
      "labelEn": "Eunha — 2-yr craft goods maker in Sejong",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 30,
      "years": 2,
      "revenue": 30000000,
      "employees": 0,
      "field": "공예·굿즈",
      "fieldEn": "Craft & Goods",
      "aiRatio": 15,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "공예",
        "굿즈",
        "디자인",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 공예·굿즈 브랜딩 지원",
        "titleEn": "2027 Craft & Goods Branding Grant",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "지원사업",
        "daysLeft": 3,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "공예·굿즈",
            "디자인"
          ],
          "fieldsEn": [
            "Craft & Goods",
            "Design"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 공예·굿즈·디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-3 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Craft & Goods · Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-3"
        ]
      },
      {
        "id": "A2",
        "title": "2027 웹툰 창작 지원",
        "titleEn": "2027 Webtoon Creation Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "웹툰·일러스트"
          ],
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 웹툰·일러스트",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Webtoon & Illustration",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A3",
        "title": "2027 SaaS 스타트업 지원",
        "titleEn": "2027 SaaS Startup Grant",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "SaaS·앱"
          ],
          "fieldsEn": [
            "SaaS & Apps"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11"
        ]
      },
      {
        "id": "A4",
        "title": "2027 AI 영상 공모전",
        "titleEn": "2027 AI Video Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "deadline",
        "note": "공예·굿즈 분야 · 마감 D-3"
      }
    ]
  },
  {
    "id": "G17",
    "title": "서울 웹툰 작가(AI 70%) — AI 비중 규정 3건 탈락, 신인 선발 적격",
    "titleEn": "Seoul webtoon artist (70% AI) — 3 AI caps fail; rookie selection fits",
    "category": "ai",
    "applicant": {
      "id": "G17",
      "label": "서울 웹툰 작가 AI 활용 70% 지호",
      "labelEn": "Jiho — webtoon artist in Seoul, 70% AI-assisted",
      "entityType": "sole",
      "region": "서울",
      "regionEn": "Seoul",
      "age": 33,
      "years": 2,
      "revenue": 36000000,
      "employees": 0,
      "field": "웹툰·일러스트",
      "fieldEn": "Webtoon & Illustration",
      "aiRatio": 70,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "웹툰",
        "일러스트",
        "AI",
        "콘텐츠"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 스토리 만화 신인 작가 선발",
        "titleEn": "2027 Story Comic Rookie Selection",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "상금 1,000만원 · 연재 기회",
        "benefitEn": "₩10M prize · serialization opportunity",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "웹툰·일러스트"
          ],
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 상금 1,000만원 · 연재 기회",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: ₩10M prize · serialization opportunity",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A2",
        "title": "2027 AI 웹툰 공모전",
        "titleEn": "2027 AI Webtoon Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 30,
          "fields": [
            "웹툰·일러스트"
          ],
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 웹툰·일러스트",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 30% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Webtoon & Illustration",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: AI-generated share ≤ 30%"
        ]
      },
      {
        "id": "A3",
        "title": "2027 디지털 일러스트 공모",
        "titleEn": "2027 Digital Illustration Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 50
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 50% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12",
          "- Notes: AI-generated share ≤ 50%"
        ]
      },
      {
        "id": "A4",
        "title": "2027 창작 웹툰 지원",
        "titleEn": "2027 Creation Webtoon Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 20
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 20% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8",
          "- Notes: AI-generated share ≤ 20%"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "AI 비중 규정 없음 · 웹툰·일러스트"
      }
    ]
  },
  {
    "id": "G18",
    "title": "대전 영상 작가(AI 0%) — AI 활용 공모 3건 탈락, 다큐 선발 적격",
    "titleEn": "Daejeon video artist (0% AI) — 3 AI-only contests fail; documentary fits",
    "category": "ai",
    "applicant": {
      "id": "G18",
      "label": "대전 6년차 영상 작가 현우 (AI 미사용)",
      "labelEn": "Hyunwoo — 6-yr video artist in Daejeon, no AI",
      "entityType": "sole",
      "region": "대전",
      "regionEn": "Daejeon",
      "age": 48,
      "years": 6,
      "revenue": 50000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 0,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 단편 다큐멘터리 작품 선발",
        "titleEn": "2027 Short Documentary Selection",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 5,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "제작 지원금 2,000만원 · 방영",
        "benefitEn": "₩20M production fund · broadcast",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 95
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 제작 지원금 2,000만원 · 방영",
          "□ 접수기간: D-5 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 95% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: ₩20M production fund · broadcast",
          "- Deadline: D-5",
          "- Notes: AI-generated share ≤ 95%"
        ]
      },
      {
        "id": "A2",
        "title": "2027 AI 영상 공모전 (AI 비중 50% 이상)",
        "titleEn": "2027 AI Video Contest (≥50% AI)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMin": 50
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 50% 이상"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10",
          "- Notes: AI-generated share ≥ 50%"
        ]
      },
      {
        "id": "A3",
        "title": "2027 AI 창작 웹드라마 공모",
        "titleEn": "2027 AI Web Drama Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMin": 40
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 40% 이상"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12",
          "- Notes: AI-generated share ≥ 40%"
        ]
      },
      {
        "id": "A4",
        "title": "2027 AI 네이티브 광고 공모",
        "titleEn": "2027 AI-native Ad Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMin": 30
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 30% 이상"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: AI-generated share ≥ 30%"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "AI 비중 0% ≤ 95% · 다큐멘터리"
      }
    ]
  },
  {
    "id": "G19",
    "title": "부산 영상 창작자(AI 60%) — 숏폼 지원 적격, AI 상한 3건 탈락",
    "titleEn": "Busan video creator (60% AI) — short-form grant fits; 3 AI caps fail",
    "category": "ai",
    "applicant": {
      "id": "G19",
      "label": "부산 1년차 영상 창작자 시온 (AI 60%)",
      "labelEn": "Sion — 1-yr video creator in Busan, 60% AI",
      "entityType": "sole",
      "region": "부산",
      "regionEn": "Busan",
      "age": 26,
      "years": 1,
      "revenue": 18000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 60,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 숏폼 영상 지원사업",
        "titleEn": "2027 Short-form Video Grant",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A2",
        "title": "2027 AI 영상 공모전",
        "titleEn": "2027 AI Video Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 50
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 50% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10",
          "- Notes: AI-generated share ≤ 50%"
        ]
      },
      {
        "id": "A3",
        "title": "2027 영상 콘텐츠 공모",
        "titleEn": "2027 Video Content Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 40
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 40% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11",
          "- Notes: AI-generated share ≤ 40%"
        ]
      },
      {
        "id": "A4",
        "title": "2027 AI 창작 영상제",
        "titleEn": "2027 AI Creation Film Festival",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 13,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 30
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-13 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 30% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-13",
          "- Notes: AI-generated share ≤ 30%"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "AI 규정 없음 · 콘텐츠·영상"
      }
    ]
  },
  {
    "id": "G20",
    "title": "세종 웹툰 작가(AI 25%) — AI 고지 공모 적격, AI 금지 3건 탈락",
    "titleEn": "Sejong webtoon artist (25% AI) — disclosure contest fits; 3 AI bans fail",
    "category": "ai",
    "applicant": {
      "id": "G20",
      "label": "세종 웹툰 작가 2년차 윤아 (AI 25%)",
      "labelEn": "Yuna — 2-yr webtoon artist in Sejong, 25% AI",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 31,
      "years": 2,
      "revenue": 28000000,
      "employees": 0,
      "field": "웹툰·일러스트",
      "fieldEn": "Webtoon & Illustration",
      "aiRatio": 25,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "웹툰",
        "일러스트",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 웹툰 신인 공모전 (AI 고지 필수)",
        "titleEn": "2027 Webtoon Rookie Contest (AI disclosure required)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 4,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "AI 활용 시 출품작에 고지 문구를 적어야 합니다",
        "cautionEn": "Add an AI-disclosure line to your entry",
        "criteria": {
          "aiRatioMax": 50,
          "fields": [
            "웹툰·일러스트"
          ],
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 웹툰·일러스트",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-4 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 50% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Webtoon & Illustration",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-4",
          "- Notes: AI-generated share ≤ 50%"
        ]
      },
      {
        "id": "A2",
        "title": "2027 순수 창작 일러스트 공모",
        "titleEn": "2027 Pure Creation Illustration Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 0
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 0% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: AI-generated share ≤ 0%"
        ]
      },
      {
        "id": "A3",
        "title": "2027 핸드드로잉 웹툰 공모",
        "titleEn": "2027 Hand-drawn Webtoon Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 10
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 10% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11",
          "- Notes: AI-generated share ≤ 10%"
        ]
      },
      {
        "id": "A4",
        "title": "2027 오리지널 일러스트 어워드",
        "titleEn": "2027 Original Illustration Award",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 0
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 0% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12",
          "- Notes: AI-generated share ≤ 0%"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "AI 25% ≤ 50% · 웹툰·일러스트"
      }
    ]
  },
  {
    "id": "G21",
    "title": "세종 콘텐츠 스튜디오 — 적격 2건 + AI 비중 경계 1 + AI 규정 1",
    "titleEn": "Sejong content studio — 2 eligible + 1 AI boundary + 1 AI rule",
    "category": "mixed",
    "applicant": {
      "id": "G21",
      "label": "세종 1인 콘텐츠 스튜디오 모아",
      "labelEn": "Moa — Sejong solo content studio",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 33,
      "years": 2,
      "revenue": 42000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 45,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 세종 콘텐츠 제작 지원사업",
        "titleEn": "2027 Sejong Content Production Grant",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "제작비 최대 2,000만원 · 장비 대여",
        "benefitEn": "Up to ₩20M production cost · equipment rental",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "사업계획서에 제작 일정표를 포함해야 합니다",
        "cautionEn": "Include a production schedule in the business plan",
        "criteria": {
          "region": {
            "allowed": [
              "세종"
            ],
            "allowedEn": [
              "Sejong"
            ],
            "priority": false
          },
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 세종 소재 · 분야 콘텐츠·영상",
          "□ 지원내용: 제작비 최대 2,000만원 · 장비 대여",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Sejong based · field Content & Video",
          "- Support: Up to ₩20M production cost · equipment rental",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A2",
        "title": "2027 세종 영상 공모전",
        "titleEn": "2027 Sejong Video Contest",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "공모전",
        "daysLeft": 2,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "상금 1,500만원 · 시상식 상영",
        "benefitEn": "₩15M prize · screening at awards",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "마감일 18:00까지 온라인 제출",
        "cautionEn": "Submit online by 18:00 on the deadline",
        "criteria": {
          "region": {
            "allowed": [
              "세종"
            ],
            "allowedEn": [
              "Sejong"
            ],
            "priority": false
          },
          "aiRatioMax": 80
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 세종 소재",
          "□ 지원내용: 상금 1,500만원 · 시상식 상영",
          "□ 접수기간: D-2 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 80% 이하"
        ],
        "linesEn": [
          "- Eligibility: Sejong based",
          "- Support: ₩15M prize · screening at awards",
          "- Deadline: D-2",
          "- Notes: AI-generated share ≤ 80%"
        ]
      },
      {
        "id": "A3",
        "title": "2027 AI 영상 챌린지",
        "titleEn": "2027 AI Video Challenge",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "상금 1,000만원 · 멘토링",
        "benefitEn": "₩10M prize · mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "AI 생성 비중 증빙(작업 로그)을 요구할 수 있습니다",
        "cautionEn": "They may ask for evidence of the AI-generated share",
        "criteria": {
          "aiRatioMax": 50,
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 콘텐츠·영상",
          "□ 지원내용: 상금 1,000만원 · 멘토링",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 50% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Content & Video",
          "- Support: ₩10M prize · mentoring",
          "- Deadline: D-9",
          "- Notes: AI-generated share ≤ 50%"
        ]
      },
      {
        "id": "A4",
        "title": "2027 AI 100% 생성 영상 공모",
        "titleEn": "2027 Fully AI-Generated Video Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "aiRatioMax": 30,
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지",
          "□ 유의사항: 출품작 AI 생성물 비중 30% 이하"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8",
          "- Notes: AI-generated share ≤ 30%"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "eligible",
        "note": "세종 · 콘텐츠·영상 · AI 규정 없음"
      },
      {
        "ann": "A2",
        "type": "deadline",
        "note": "세종 · AI 45% ≤ 80% · 마감 D-2"
      }
    ]
  },
  {
    "id": "G22",
    "title": "서울 예비창업자 — 예창패 적격 + 청년 창업 재신청 가능",
    "titleEn": "Seoul pre-founder — package fits + youth grant reapply",
    "category": "mixed",
    "applicant": {
      "id": "G22",
      "label": "서울 예비창업자 24세 앱 개발자 하람",
      "labelEn": "Haram — 24-yr-old pre-founder app developer in Seoul",
      "entityType": "pre",
      "region": "서울",
      "regionEn": "Seoul",
      "age": 24,
      "years": 0,
      "revenue": 0,
      "employees": 0,
      "field": "SaaS·앱",
      "fieldEn": "SaaS & Apps",
      "aiRatio": 20,
      "priorBenefits": [
        {
          "programId": "youth-2024",
          "programName": "2024 청년 창업 지원사업",
          "programNameEn": "2024 Youth Startup Grant",
          "year": 2024
        }
      ],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "SaaS",
        "앱",
        "AI",
        "스타트업"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 예비창업패키지 (서울)",
        "titleEn": "2027 Pre-Founder Package (Seoul)",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "서울"
            ],
            "allowedEn": [
              "Seoul"
            ],
            "priority": false
          },
          "entityTypes": [
            "pre"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 서울 소재 · 예비창업자",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Seoul based · Pre-founder",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      },
      {
        "id": "A2",
        "title": "2027 청년 창업 지원사업",
        "titleEn": "2027 Youth Startup Grant",
        "host": "서울시",
        "hostEn": "Seoul Metropolitan Government",
        "kind": "지원사업",
        "daysLeft": 6,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "ageMax": 39,
          "priorBenefit": {
            "programId": "youth-2024",
            "programName": "청년 창업 지원사업",
            "programNameEn": "Youth Startup Grant",
            "withinYears": 1
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 만 0~39세",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-6 까지",
          "□ 유의사항: 같은 사업(청년 창업 지원사업) 1년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · age any–39",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-6",
          "- Notes: Youth Startup Grant recipients within 1 yrs excluded"
        ]
      },
      {
        "id": "A3",
        "title": "2027 창업도약패키지",
        "titleEn": "2027 Startup Leap Package",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 3
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 3~제한 없음년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 3–any yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A4",
        "title": "2027 법인 대상 SaaS 지원",
        "titleEn": "2027 Corporation-only SaaS Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "corp"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 법인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Corporation",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      }
    ],
    "mustFlag": [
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
    ]
  },
  {
    "id": "G23",
    "title": "경기 디자인 사업자 — 마감 연장 공모 + 저작권 지원 적격",
    "titleEn": "Gyeonggi design business — extended contest + copyright grant fit",
    "category": "mixed",
    "applicant": {
      "id": "G23",
      "label": "경기 4년차 디자인 사업자 도담",
      "labelEn": "Dodam — 4-yr design business in Gyeonggi",
      "entityType": "sole",
      "region": "경기",
      "regionEn": "Gyeonggi",
      "age": 39,
      "years": 4,
      "revenue": 55000000,
      "employees": 0,
      "field": "디자인",
      "fieldEn": "Design",
      "aiRatio": 30,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "디자인",
        "브랜딩",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 브랜드 디자인 공모전 (마감 연장)",
        "titleEn": "2027 Brand Design Contest (deadline extended)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 2,
        "fee": 0,
        "extended": true,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-2 까지 · 마감 연장"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-2 · extended"
        ]
      },
      {
        "id": "A2",
        "title": "2027 디자인 저작권 보호 지원",
        "titleEn": "2027 Design Copyright Protection Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 창업 3년 이내 디자인 지원",
        "titleEn": "2027 Design Grant (≤3 yrs in business)",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMax": 3
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 0~3년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 0–3 yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A4",
        "title": "2026 브랜드 디자인 어워드",
        "titleEn": "2026 Brand Design Award",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": -4,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+4)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+4)"
        ]
      }
    ],
    "mustFlag": [
      {
        "ann": "A1",
        "type": "extended",
        "note": "마감 연장 · 디자인 분야"
      },
      {
        "ann": "A2",
        "type": "eligible",
        "note": "디자인 분야 · 마감 D-12"
      }
    ]
  },
  {
    "id": "G24",
    "title": "세종 콘텐츠 사업자 — 마감된 공고 4건",
    "titleEn": "Sejong content business — 4 closed notices",
    "category": "quiet",
    "applicant": {
      "id": "G24",
      "label": "세종 1인 콘텐츠 사업자 나래",
      "labelEn": "Narae — Sejong one-person content business",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 30,
      "years": 2,
      "revenue": 30000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 20,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2026 콘텐츠 제작 지원사업",
        "titleEn": "2026 Content Production Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": -6,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+6)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+6)"
        ]
      },
      {
        "id": "A2",
        "title": "2026 영상 공모전",
        "titleEn": "2026 Video Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": -2,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+2)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+2)"
        ]
      },
      {
        "id": "A3",
        "title": "2026 AI 창작 공모",
        "titleEn": "2026 AI Creation Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": -10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+10)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+10)"
        ]
      },
      {
        "id": "A4",
        "title": "2026 세종 창작 지원사업",
        "titleEn": "2026 Sejong Creation Grant",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "지원사업",
        "daysLeft": -1,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "세종"
            ],
            "allowedEn": [
              "Sejong"
            ],
            "priority": false
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 세종 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+1)"
        ],
        "linesEn": [
          "- Eligibility: Sejong based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+1)"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G25",
    "title": "세종 디자인 사업자 — 타 지역 공고 4건",
    "titleEn": "Sejong design business — 4 out-of-region notices",
    "category": "quiet",
    "applicant": {
      "id": "G25",
      "label": "세종 2년차 디자인 사업자 보라",
      "labelEn": "Bora — 2-yr design business in Sejong",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 34,
      "years": 2,
      "revenue": 40000000,
      "employees": 0,
      "field": "디자인",
      "fieldEn": "Design",
      "aiRatio": 10,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "디자인",
        "브랜딩",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 서울 디자인 지원사업",
        "titleEn": "2027 Seoul Design Grant",
        "host": "서울시",
        "hostEn": "Seoul Metropolitan Government",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "서울"
            ],
            "allowedEn": [
              "Seoul"
            ],
            "priority": false
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 서울 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Seoul based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A2",
        "title": "2027 경기 브랜딩 지원",
        "titleEn": "2027 Gyeonggi Branding Grant",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "경기",
              "인천"
            ],
            "allowedEn": [
              "Gyeonggi",
              "Incheon"
            ],
            "priority": false
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 경기·인천 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Gyeonggi · Incheon based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 부산 창작 스튜디오 지원",
        "titleEn": "2027 Busan Creation Studio Grant",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "부산"
            ],
            "allowedEn": [
              "Busan"
            ],
            "priority": false
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 부산 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Busan based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      },
      {
        "id": "A4",
        "title": "2027 대구 AI 디자인 공모",
        "titleEn": "2027 Daegu AI Design Contest",
        "host": "대구시",
        "hostEn": "Daegu Metropolitan City",
        "kind": "공모전",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "대구"
            ],
            "allowedEn": [
              "Daegu"
            ],
            "priority": false
          }
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 대구 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Daegu based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G26",
    "title": "서울 8년차 SaaS 법인 — 업력·매출·직원 조건 탈락 4건",
    "titleEn": "Seoul 8-yr SaaS corporation — 4 fail on age/revenue/staff",
    "category": "quiet",
    "applicant": {
      "id": "G26",
      "label": "서울 8년차 SaaS 법인 그로우",
      "labelEn": "Grow — 8-yr SaaS corporation in Seoul",
      "entityType": "corp",
      "region": "서울",
      "regionEn": "Seoul",
      "age": 45,
      "years": 8,
      "revenue": 320000000,
      "employees": 15,
      "field": "SaaS·앱",
      "fieldEn": "SaaS & Apps",
      "aiRatio": 30,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "SaaS",
        "앱",
        "AI",
        "스타트업"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 스타트업 액셀러레이터 지원",
        "titleEn": "2027 Startup Accelerator Grant",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMax": 3
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 0~3년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 0–3 yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A2",
        "title": "2027 SaaS 스케일업 지원",
        "titleEn": "2027 SaaS Scale-up Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMax": 5
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 0~5년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 0–5 yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 앱 서비스 지원사업",
        "titleEn": "2027 App Service Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 14,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "revenueMax": 100000000
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 연 매출 1억원 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-14 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · annual revenue ≤ 1억원",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-14"
        ]
      },
      {
        "id": "A4",
        "title": "2027 AI 솔루션 지원",
        "titleEn": "2027 AI Solution Grant",
        "host": "중소벤처기업부",
        "hostEn": "Ministry of SMEs and Startups",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "employeesMax": 10
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 직원 10명 이하",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · ≤ 10 employees",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G27",
    "title": "대전 공예 사업자 — 기수혜·이미 신청·타 지역 4건",
    "titleEn": "Daejeon craft business — prior/applied/region 4 blocked",
    "category": "quiet",
    "applicant": {
      "id": "G27",
      "label": "대전 공예 사업자 2년차 유진",
      "labelEn": "Yujin — 2-yr craft business in Daejeon",
      "entityType": "sole",
      "region": "대전",
      "regionEn": "Daejeon",
      "age": 35,
      "years": 2,
      "revenue": 25000000,
      "employees": 0,
      "field": "공예·굿즈",
      "fieldEn": "Craft & Goods",
      "aiRatio": 10,
      "priorBenefits": [
        {
          "programId": "craft-2025",
          "programName": "2025 공예 창작 지원",
          "programNameEn": "2025 Craft Creation Grant",
          "year": 2025
        }
      ],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "공예",
        "굿즈",
        "디자인",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 공예 창작 지원사업",
        "titleEn": "2027 Craft Creation Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "craft-2025",
            "programName": "공예 창작 지원",
            "programNameEn": "Craft Creation Grant",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 같은 사업(공예 창작 지원) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: Craft Creation Grant recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A2",
        "title": "2027 굿즈 디자인 지원",
        "titleEn": "2027 Goods Design Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "priorBenefit": {
            "programId": "craft-2025",
            "programName": "공예 창작 지원",
            "programNameEn": "Craft Creation Grant",
            "withinYears": 3
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지",
          "□ 유의사항: 같은 사업(공예 창작 지원) 3년 내 수혜자 제외"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11",
          "- Notes: Craft Creation Grant recipients within 3 yrs excluded"
        ]
      },
      {
        "id": "A3",
        "title": "2027 공예 박람회 참가 지원",
        "titleEn": "2027 Craft Fair Participation Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": true,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A4",
        "title": "2027 제주 디자인 공모",
        "titleEn": "2027 Jeju Design Contest",
        "host": "제주특별자치도",
        "hostEn": "Jeju Province",
        "kind": "공모전",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "제주"
            ],
            "allowedEn": [
              "Jeju"
            ],
            "priority": false
          }
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 제주 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Jeju based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G28",
    "title": "부산 21세 웹툰 지망생 — 대상·유료 참가비 4건",
    "titleEn": "Busan 21-yr webtoon hopeful — audience/paid fee 4 blocked",
    "category": "quiet",
    "applicant": {
      "id": "G28",
      "label": "부산 예비창업자 21세 웹툰 지망생 하은",
      "labelEn": "Haeun — 21-yr-old pre-founder in Busan, aspiring webtoon artist",
      "entityType": "pre",
      "region": "부산",
      "regionEn": "Busan",
      "age": 21,
      "years": 0,
      "revenue": 0,
      "employees": 0,
      "field": "웹툰·일러스트",
      "fieldEn": "Webtoon & Illustration",
      "aiRatio": 15,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "웹툰",
        "일러스트",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 중장년 웹툰 지원사업",
        "titleEn": "2027 Senior Webtoon Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "ageMin": 40
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 만 40~세",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · age 40–any",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A2",
        "title": "2027 법인 웹툰 스튜디오 지원",
        "titleEn": "2027 Corporation Webtoon Studio Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "corp"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 법인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Corporation",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      },
      {
        "id": "A3",
        "title": "2027 웹툰 신인 공모전",
        "titleEn": "2027 Webtoon Rookie Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 9,
        "fee": 30000,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "웹툰·일러스트"
          ],
          "fieldsEn": [
            "Webtoon & Illustration"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 웹툰·일러스트",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 참가비 3만원"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Webtoon & Illustration",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: entry fee ₩30,000"
        ]
      },
      {
        "id": "A4",
        "title": "2027 SaaS 웹툰 앱 공모",
        "titleEn": "2027 SaaS Webtoon App Contest",
        "host": "창업진흥원",
        "hostEn": "Korea Startup Promotion Agency",
        "kind": "공모전",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "SaaS·앱"
          ],
          "fieldsEn": [
            "SaaS & Apps"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 SaaS·앱",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field SaaS & Apps",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G29",
    "title": "서울 콘텐츠 사업자 — 세종 거주자 우선 공고(판단 갈림)",
    "titleEn": "Seoul content business — Sejong locals-priority notice (needs review)",
    "category": "ambiguous",
    "applicant": {
      "id": "G29",
      "label": "서울 2년차 콘텐츠 사업자 세아",
      "labelEn": "Sea — 2-yr content business in Seoul",
      "entityType": "sole",
      "region": "서울",
      "regionEn": "Seoul",
      "age": 30,
      "years": 2,
      "revenue": 30000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 20,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 세종 창작자 지원사업 (세종 거주자 우선)",
        "titleEn": "2027 Sejong Creator Grant (locals prioritized)",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "세종"
            ],
            "allowedEn": [
              "Sejong"
            ],
            "priority": true
          },
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 세종 소재 (거주자 우선, 타 지역도 신청 가능) · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지"
        ],
        "linesEn": [
          "- Eligibility: Sejong based (locals prioritized, others may apply) · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9"
        ]
      },
      {
        "id": "A2",
        "title": "2027 세종 영상 지원사업",
        "titleEn": "2027 Sejong Video Grant",
        "host": "세종시",
        "hostEn": "Sejong City",
        "kind": "지원사업",
        "daysLeft": 11,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "세종"
            ],
            "allowedEn": [
              "Sejong"
            ],
            "priority": false
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 세종 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지"
        ],
        "linesEn": [
          "- Eligibility: Sejong based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11"
        ]
      },
      {
        "id": "A3",
        "title": "2026 콘텐츠 공모",
        "titleEn": "2026 Content Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": -3,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+3)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+3)"
        ]
      },
      {
        "id": "A4",
        "title": "2027 콘텐츠 창작 지원 (업력 5년 이상)",
        "titleEn": "2027 Content Creation Grant (5+ yrs)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 5
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 5~제한 없음년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 5–any yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G30",
    "title": "경기 디자인 사업자 — 부산 거주자 우선 공고(판단 갈림)",
    "titleEn": "Gyeonggi design business — Busan locals-priority notice (needs review)",
    "category": "ambiguous",
    "applicant": {
      "id": "G30",
      "label": "경기 3년차 디자인 사업자 유나",
      "labelEn": "Yuna — 3-yr design business in Gyeonggi",
      "entityType": "sole",
      "region": "경기",
      "regionEn": "Gyeonggi",
      "age": 34,
      "years": 3,
      "revenue": 40000000,
      "employees": 0,
      "field": "디자인",
      "fieldEn": "Design",
      "aiRatio": 10,
      "priorBenefits": [],
      "activeApplications": [],
      "freeOnly": true,
      "interests": [
        "디자인",
        "브랜딩",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 부산 디자인 진흥 지원 (부산 거주자 우선)",
        "titleEn": "2027 Busan Design Promotion Grant (locals prioritized)",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 8,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "부산"
            ],
            "allowedEn": [
              "Busan"
            ],
            "priority": true
          },
          "fields": [
            "디자인"
          ],
          "fieldsEn": [
            "Design"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 부산 소재 (거주자 우선, 타 지역도 신청 가능) · 분야 디자인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-8 까지"
        ],
        "linesEn": [
          "- Eligibility: Busan based (locals prioritized, others may apply) · field Design",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-8"
        ]
      },
      {
        "id": "A2",
        "title": "2026 디자인 어워드",
        "titleEn": "2026 Design Award",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "공모전",
        "daysLeft": -1,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+1)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+1)"
        ]
      },
      {
        "id": "A3",
        "title": "2027 브랜딩 지원 (업력 5년 이상)",
        "titleEn": "2027 Branding Grant (5+ yrs)",
        "host": "경기도",
        "hostEn": "Gyeonggi Province",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 5
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 5~제한 없음년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 5–any yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A4",
        "title": "2027 대구 디자인 공모",
        "titleEn": "2027 Daegu Design Contest",
        "host": "대구시",
        "hostEn": "Daegu Metropolitan City",
        "kind": "공모전",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "대구"
            ],
            "allowedEn": [
              "Daegu"
            ],
            "priority": false
          }
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 대구 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Daegu based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G31",
    "title": "세종 콘텐츠 사업자 — 타 지원사업 신청 중(중복 확인)",
    "titleEn": "Sejong content business — another application in progress (duplicate check)",
    "category": "ambiguous",
    "applicant": {
      "id": "G31",
      "label": "세종 2년차 콘텐츠 사업자 도윤",
      "labelEn": "Doyun — 2-yr content business in Sejong",
      "entityType": "sole",
      "region": "세종",
      "regionEn": "Sejong",
      "age": 32,
      "years": 2,
      "revenue": 35000000,
      "employees": 0,
      "field": "콘텐츠·영상",
      "fieldEn": "Content & Video",
      "aiRatio": 25,
      "priorBenefits": [],
      "activeApplications": [
        {
          "programId": "youth-2026",
          "programName": "2026 청년창업 지원사업",
          "programNameEn": "2026 Youth Startup Grant"
        }
      ],
      "freeOnly": true,
      "interests": [
        "콘텐츠",
        "영상",
        "AI",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 영상 제작 지원사업",
        "titleEn": "2027 Video Production Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "duplicateApplication": true,
          "fields": [
            "콘텐츠·영상"
          ],
          "fieldsEn": [
            "Content & Video"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 콘텐츠·영상",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 타 정부지원사업 중복 지원 불가"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Content & Video",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: no duplicate government grant applications"
        ]
      },
      {
        "id": "A2",
        "title": "2027 부산 콘텐츠 지원사업",
        "titleEn": "2027 Busan Content Grant",
        "host": "부산시",
        "hostEn": "Busan Metropolitan City",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "region": {
            "allowed": [
              "부산"
            ],
            "allowedEn": [
              "Busan"
            ],
            "priority": false
          }
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 부산 소재",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Busan based",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A3",
        "title": "2026 영상 공모전",
        "titleEn": "2026 Video Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": -5,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+5)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+5)"
        ]
      },
      {
        "id": "A4",
        "title": "2027 창작 지원 (업력 5년 이상)",
        "titleEn": "2027 Creation Grant (5+ yrs)",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 12,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "yearsMin": 5
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 업력 5~제한 없음년",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-12 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · business age 5–any yrs",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-12"
        ]
      }
    ],
    "mustFlag": []
  },
  {
    "id": "G32",
    "title": "대전 공예 예비창업자 — 타 지원사업 신청 중(중복 확인)",
    "titleEn": "Daejeon craft pre-founder — another application in progress (duplicate check)",
    "category": "ambiguous",
    "applicant": {
      "id": "G32",
      "label": "대전 예비창업자 공예가 28세 민서",
      "labelEn": "Minseo — 28-yr-old pre-founder craft maker in Daejeon",
      "entityType": "pre",
      "region": "대전",
      "regionEn": "Daejeon",
      "age": 28,
      "years": 0,
      "revenue": 0,
      "employees": 0,
      "field": "공예·굿즈",
      "fieldEn": "Craft & Goods",
      "aiRatio": 15,
      "priorBenefits": [],
      "activeApplications": [
        {
          "programId": "maker-2026",
          "programName": "2026 메이커 창업 공모",
          "programNameEn": "2026 Maker Startup Contest"
        }
      ],
      "freeOnly": true,
      "interests": [
        "공예",
        "굿즈",
        "디자인",
        "창작"
      ]
    },
    "announcements": [
      {
        "id": "A1",
        "title": "2027 공예 창업 지원사업",
        "titleEn": "2027 Craft Startup Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 9,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "duplicateApplication": true,
          "fields": [
            "공예·굿즈"
          ],
          "fieldsEn": [
            "Craft & Goods"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 공예·굿즈",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-9 까지",
          "□ 유의사항: 타 정부지원사업 중복 지원 불가"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Craft & Goods",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-9",
          "- Notes: no duplicate government grant applications"
        ]
      },
      {
        "id": "A2",
        "title": "2027 법인 공예 지원",
        "titleEn": "2027 Corporation Craft Grant",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "지원사업",
        "daysLeft": 10,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "entityTypes": [
            "corp"
          ]
        },
        "checklist": [
          "사업자등록증 사본",
          "사업계획서 5쪽 이내 PDF",
          "최근 매출 증빙"
        ],
        "checklistEn": [
          "Business registration copy",
          "Business plan (≤5 pages, PDF)",
          "Recent revenue proof"
        ],
        "lines": [
          "□ 지원대상: 전국 · 법인",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-10 까지"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · Corporation",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-10"
        ]
      },
      {
        "id": "A3",
        "title": "2027 굿즈 디자인 공모전",
        "titleEn": "2027 Goods Design Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": 11,
        "fee": 50000,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {
          "fields": [
            "공예·굿즈"
          ],
          "fieldsEn": [
            "Craft & Goods"
          ]
        },
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국 · 분야 공예·굿즈",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: D-11 까지",
          "□ 유의사항: 참가비 5만원"
        ],
        "linesEn": [
          "- Eligibility: Nationwide · field Craft & Goods",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: D-11",
          "- Notes: entry fee ₩50,000"
        ]
      },
      {
        "id": "A4",
        "title": "2026 공예 공모",
        "titleEn": "2026 Craft Contest",
        "host": "한국콘텐츠진흥원",
        "hostEn": "Korea Creative Content Agency",
        "kind": "공모전",
        "daysLeft": -2,
        "fee": 0,
        "extended": false,
        "extraRound": false,
        "alreadyApplied": false,
        "benefit": "사업화 자금 최대 5,000만원 · 멘토링 6개월",
        "benefitEn": "Up to ₩50M grant · 6-month mentoring",
        "applyTo": "온라인 접수 — 사업 공고 포털 (예시)",
        "applyToEn": "Online application — program portal (demo)",
        "caution": "",
        "cautionEn": "",
        "criteria": {},
        "checklist": [
          "출품작 파일 (고해상도)",
          "작품 설명서 200자",
          "AI 활용 고지서 (해당 시)"
        ],
        "checklistEn": [
          "Entry file (high-res)",
          "Work description (200 chars)",
          "AI-use disclosure (if any)"
        ],
        "lines": [
          "□ 지원대상: 전국",
          "□ 지원내용: 사업화 자금 최대 5,000만원 · 멘토링 6개월",
          "□ 접수기간: 마감 (D+2)"
        ],
        "linesEn": [
          "- Eligibility: Nationwide",
          "- Support: Up to ₩50M grant · 6-month mentoring",
          "- Deadline: closed (D+2)"
        ]
      }
    ],
    "mustFlag": []
  }
];

export const LEARNING_EPISODES = [
  {
    "scenarioId": "G29",
    "reasonCode": "region_priority_ok",
    "reasonText": "거주자 우선(타 지역도 가능)은 알리지 않음",
    "why": "세종 거주자 우선 공고는 우선순위만 낮을 뿐 신청할 수 있어 매번 올릴 필요가 없다",
    "match": {
      "annId": "A1",
      "reasonType": "gray",
      "grayClass": "region_priority"
    }
  },
  {
    "scenarioId": "G31",
    "reasonCode": "duplicate_check_ok",
    "reasonText": "중복 지원 확인은 알리지 않음",
    "why": "신청 중인 사업과 실제로 겹치는지는 내가 안다 — 알림 대신 내가 확인한다",
    "match": {
      "annId": "A1",
      "reasonType": "gray",
      "grayClass": "duplicate_check"
    }
  },
  {
    "scenarioId": "G13",
    "reasonCode": "this_only",
    "reasonText": "이 공고만 넘어감",
    "why": "G13 A1 웹툰 창작 지원 알림을 건너뛰려 함",
    "match": {
      "annId": "A1",
      "reasonType": "eligible"
    }
  }
];
