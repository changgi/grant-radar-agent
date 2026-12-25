#!/usr/bin/env node
// 지원사업 레이더 — 벤치마크 코퍼스 생성기 (결정적 · 의존성 0)
// 32개 시나리오(신청자 프로필 1명 + 공고 4건 = 128건)를 조립해 docs/data/scenarios.js 로 쓴다.
// mustFlag(정답 적격 알림)는 사람이 적어 두고, 엔진(analyzeGrant)이 같은 판정을 내는지 생성 시점에 교차 확인한다.
//
//   node scripts/build_corpus.mjs

import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeGrant, deriveSignals } from '../docs/engine/triage.js';
import { baselineAnalyze } from '../docs/engine/baseline.js';
import { evaluate, predictionsFromResult, predictionsFromBaseline } from '../docs/engine/evaluate.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

const REGION_EN = {
  세종: 'Sejong', 서울: 'Seoul', 경기: 'Gyeonggi', 부산: 'Busan', 대전: 'Daejeon', 대구: 'Daegu',
  광주: 'Gwangju', 전북: 'Jeonbuk', 제주: 'Jeju', 충남: 'Chungnam', 충북: 'Chungbuk', 울산: 'Ulsan',
  인천: 'Incheon', 경북: 'Gyeongbuk', 강원: 'Gangwon', 전국: 'Nationwide',
};
const FIELD_EN = {
  '콘텐츠·영상': 'Content & Video', '웹툰·일러스트': 'Webtoon & Illustration', '디자인': 'Design',
  'SaaS·앱': 'SaaS & Apps', '공예·굿즈': 'Craft & Goods',
};
const HOSTS = {
  mss: ['중소벤처기업부', 'Ministry of SMEs and Startups'],
  kocca: ['한국콘텐츠진흥원', 'Korea Creative Content Agency'],
  kstartup: ['창업진흥원', 'Korea Startup Promotion Agency'],
  sejong: ['세종시', 'Sejong City'],
  seoul: ['서울시', 'Seoul Metropolitan Government'],
  gyeonggi: ['경기도', 'Gyeonggi Province'],
  busan: ['부산시', 'Busan Metropolitan City'],
  daejeon: ['대전시', 'Daejeon Metropolitan City'],
  daegu: ['대구시', 'Daegu Metropolitan City'],
  gwangju: ['광주시', 'Gwangju Metropolitan City'],
  jeonbuk: ['전북특별자치도', 'Jeonbuk Province'],
  jeju: ['제주특별자치도', 'Jeju Province'],
};
const CHECKLISTS = {
  '지원사업': [['사업자등록증 사본', '사업계획서 5쪽 이내 PDF', '최근 매출 증빙'], ['Business registration copy', 'Business plan (≤5 pages, PDF)', 'Recent revenue proof']],
  '공모전': [['출품작 파일 (고해상도)', '작품 설명서 200자', 'AI 활용 고지서 (해당 시)'], ['Entry file (high-res)', 'Work description (200 chars)', 'AI-use disclosure (if any)']],
  '해커톤': [['팀 소개서', '프로토타입 저장소 링크', '시연 영상 3분'], ['Team introduction', 'Prototype repo link', '3-min demo video']],
  '바우처': [['사업자등록증 사본', '사업계획서', '견인 견적서'], ['Business registration copy', 'Business plan', 'Quotation']],
  'R&D': [['사업자등록증 사본', '연구개발계획서', '기술성 평가표'], ['Business registration copy', 'R&D plan', 'Technical evaluation sheet']],
};
const ENTITY = { pre: ['예비창업자', 'Pre-founder'], sole: ['개인사업자', 'Sole proprietor'], corp: ['법인', 'Corporation'] };

function won(n) {
  const x = Number(n || 0);
  if (x >= 100000000) return `${+(x / 100000000).toFixed(1)}억원`;
  if (x >= 10000) return `${Math.round(x / 10000).toLocaleString('ko-KR')}만원`;
  return `${x.toLocaleString('ko-KR')}원`;
}

/** 프로필 만들기 */
function P(o) {
  const region = o.region;
  const field = o.field;
  return {
    id: o.id || 'P1',
    label: o.label || '',
    labelEn: o.labelEn || '',
    entityType: o.entityType || 'sole',
    region, regionEn: REGION_EN[region] || region,
    age: o.age == null ? 30 : o.age,
    years: o.years || 0,
    revenue: o.revenue || 0,
    employees: o.employees || 0,
    field, fieldEn: FIELD_EN[field] || field,
    aiRatio: o.aiRatio == null ? 0 : o.aiRatio,
    priorBenefits: o.priorBenefits || [],
    activeApplications: o.activeApplications || [],
    freeOnly: true,
    interests: o.interests || [],
  };
}

function ann(id, o) {
  const host = HOSTS[o.host || 'mss'];
  const kind = o.kind || '지원사업';
  const ck = CHECKLISTS[kind] || CHECKLISTS['지원사업'];
  const c = o.criteria || {};
  const crit = { ...c };
  if (crit.region) {
    crit.region = { allowed: crit.region.allowed, allowedEn: crit.region.allowed.map((r) => REGION_EN[r] || r), priority: crit.region.priority === true };
  }
  if (crit.fields) crit.fieldsEn = crit.fields.map((f) => FIELD_EN[f] || f);
  return {
    id,
    title: o.title, titleEn: o.titleEn,
    host: host[0], hostEn: host[1],
    kind,
    daysLeft: o.daysLeft,
    fee: o.fee || 0,
    extended: o.extended === true,
    extraRound: o.extraRound === true,
    alreadyApplied: o.alreadyApplied === true,
    benefit: o.benefit || '사업화 자금 최대 5,000만원 · 멘토링 6개월',
    benefitEn: o.benefitEn || 'Up to ₩50M grant · 6-month mentoring',
    applyTo: o.applyTo || '온라인 접수 — 사업 공고 포털 (예시)',
    applyToEn: o.applyToEn || 'Online application — program portal (demo)',
    caution: o.caution || '', cautionEn: o.cautionEn || '',
    criteria: crit,
    plain: o.plain === true,
    checklist: o.checklist || ck[0],
    checklistEn: o.checklistEn || ck[1],
  };
}

/** 공고문 줄 — 요건에서 자동 생성. plain=true 면 관심 키워드(분야 이름)를 줄에서 뺀다 */
function makeLines(a) {
  const c = a.criteria || {};
  const ko = [];
  const en = [];
  const tgtKo = [];
  const tgtEn = [];
  if (c.region) {
    const names = c.region.allowed;
    tgtKo.push(`${names.join('·')} 소재${c.region.priority ? ' (거주자 우선, 타 지역도 신청 가능)' : ''}`);
    tgtEn.push(`${c.region.allowedEn.join(' · ')} based${c.region.priority ? ' (locals prioritized, others may apply)' : ''}`);
  } else { tgtKo.push('전국'); tgtEn.push('Nationwide'); }
  if (c.entityTypes) {
    tgtKo.push(c.entityTypes.map((t) => ENTITY[t][0]).join('·'));
    tgtEn.push(c.entityTypes.map((t) => ENTITY[t][1]).join(' · '));
  }
  if (c.yearsMin != null || c.yearsMax != null) {
    tgtKo.push(`업력 ${c.yearsMin != null ? c.yearsMin : 0}~${c.yearsMax != null ? c.yearsMax : '제한 없음'}년`);
    tgtEn.push(`business age ${c.yearsMin != null ? c.yearsMin : 0}–${c.yearsMax != null ? c.yearsMax : 'any'} yrs`);
  }
  if (c.revenueMax != null) {
    tgtKo.push(`연 매출 ${won(c.revenueMax)} 이하`);
    tgtEn.push(`annual revenue ≤ ${won(c.revenueMax)}`);
  }
  if (c.ageMin != null || c.ageMax != null) {
    tgtKo.push(`만 ${c.ageMin != null ? c.ageMin : 0}~${c.ageMax != null ? c.ageMax : ''}세`);
    tgtEn.push(`age ${c.ageMin != null ? c.ageMin : 'any'}–${c.ageMax != null ? c.ageMax : 'any'}`);
  }
  if (c.employeesMax != null) {
    tgtKo.push(`직원 ${c.employeesMax}명 이하`);
    tgtEn.push(`≤ ${c.employeesMax} employees`);
  }
  if (c.fields && !a.plain) {
    tgtKo.push(`분야 ${c.fields.join('·')}`);
    tgtEn.push(`field ${c.fieldsEn.join(' · ')}`);
  }
  ko.push(`□ 지원대상: ${tgtKo.join(' · ')}`);
  en.push(`- Eligibility: ${tgtEn.join(' · ')}`);
  ko.push(`□ 지원내용: ${a.benefit}`);
  en.push(`- Support: ${a.benefitEn}`);
  ko.push(`□ 접수기간: ${a.daysLeft >= 0 ? `D-${a.daysLeft} 까지` : `마감 (D+${-a.daysLeft})`}${a.extended ? ' · 마감 연장' : ''}${a.extraRound ? ' · 추가 선발' : ''}`);
  en.push(`- Deadline: ${a.daysLeft >= 0 ? `D-${a.daysLeft}` : `closed (D+${-a.daysLeft})`}${a.extended ? ' · extended' : ''}${a.extraRound ? ' · extra round' : ''}`);
  const rKo = [];
  const rEn = [];
  if (c.priorBenefit) {
    rKo.push(`같은 사업(${c.priorBenefit.programName || c.priorBenefit.programId}) ${c.priorBenefit.withinYears}년 내 수혜자 제외`);
    rEn.push(`${c.priorBenefit.programNameEn || c.priorBenefit.programId} recipients within ${c.priorBenefit.withinYears} yrs excluded`);
  }
  if (c.duplicateApplication) { rKo.push('타 정부지원사업 중복 지원 불가'); rEn.push('no duplicate government grant applications'); }
  if (c.aiRatioMax != null) { rKo.push(`출품작 AI 생성물 비중 ${c.aiRatioMax}% 이하`); rEn.push(`AI-generated share ≤ ${c.aiRatioMax}%`); }
  if (c.aiRatioMin != null) { rKo.push(`출품작 AI 생성물 비중 ${c.aiRatioMin}% 이상`); rEn.push(`AI-generated share ≥ ${c.aiRatioMin}%`); }
  if (a.fee > 0) { rKo.push(`참가비 ${won(a.fee)}`); rEn.push(`entry fee ₩${a.fee.toLocaleString('en-US')}`); }
  if (rKo.length) { ko.push(`□ 유의사항: ${rKo.join(' · ')}`); en.push(`- Notes: ${rEn.join(' · ')}`); }
  return { ko, en };
}

// ───────────────────────────── 32개 시나리오 정의 ─────────────────────────────
// each: { id, category, title, titleEn, applicant, announcements:[A1..A4], mustFlag:[{ann,type,note}] }

function S(id, category, title, titleEn, applicant, announcements, mustFlag) {
  return { id, category, title, titleEn, applicant, announcements, mustFlag };
}

export const SPECS = [
  // ── region (G01–G03) ──────────────────────────────────────────────
  S('G01', 'region',
    '세종 1인 영상 스튜디오 — 세종 공고만 적격, 타 지역 3건 제한',
    'Sejong solo video studio — only the Sejong grant fits; 3 out-of-region',
    P({ id: 'G01', label: '세종 1인 영상 스튜디오 무늬', labelEn: 'Muni Studio — Sejong solo video studio', entityType: 'sole', region: '세종', age: 34, years: 2, revenue: 48000000, field: '콘텐츠·영상', aiRatio: 40, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 콘텐츠 제작 지원사업 (세종)', titleEn: '2027 Content Production Grant (Sejong)', host: 'sejong', daysLeft: 9, criteria: { region: { allowed: ['세종'] }, fields: ['콘텐츠·영상'] }, benefit: '제작비 최대 2,000만원 · 장비 대여', benefitEn: 'Up to ₩20M production cost · equipment rental' }),
      ann('A2', { title: '2027 서울 미디어 콘텐츠 육성사업', titleEn: '2027 Seoul Media Content Program', host: 'seoul', daysLeft: 12, criteria: { region: { allowed: ['서울'] }, fields: ['콘텐츠·영상'] } }),
      ann('A3', { title: '2027 경기 콘텐츠 스타트업 지원', titleEn: '2027 Gyeonggi Content Startup Grant', host: 'gyeonggi', daysLeft: 8, criteria: { region: { allowed: ['경기', '인천'] }, fields: ['콘텐츠·영상'] } }),
      ann('A4', { title: '2027 부산 영상 산업 지원사업', titleEn: '2027 Busan Video Industry Grant', host: 'busan', daysLeft: 15, criteria: { region: { allowed: ['부산'] }, fields: ['콘텐츠·영상'] } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '세종 소재 · 콘텐츠·영상 분야 일치' }]),

  S('G02', 'region',
    '서울 브랜딩 디자이너 — 전국 공모 적격, 대구·광주·마감 3건',
    'Seoul branding designer — national contest fits; 3 blocked (region/closed)',
    P({ id: 'G02', label: '서울 브랜딩 디자이너 유담', labelEn: 'Yudam — Seoul branding designer', entityType: 'sole', region: '서울', age: 38, years: 3, revenue: 62000000, field: '디자인', aiRatio: 15, interests: ['디자인', '브랜딩', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 전국 브랜딩 디자인 공모전', titleEn: '2027 National Branding Design Contest', host: 'kocca', kind: '공모전', daysLeft: 12, criteria: { region: { allowed: ['전국'] }, fields: ['디자인'] }, benefit: '상금 2,000만원 · 기업 매칭', benefitEn: '₩20M prize · corporate matching' }),
      ann('A2', { title: '2027 대구 섬유·패션 디자인 지원사업', titleEn: '2027 Daegu Textile & Fashion Design Grant', host: 'daegu', daysLeft: 10, criteria: { region: { allowed: ['대구'] }, fields: ['디자인'] } }),
      ann('A3', { title: '2027 광주 디자인 비즈니스 육성', titleEn: '2027 Gwangju Design Business Program', host: 'gwangju', daysLeft: 7, criteria: { region: { allowed: ['광주'] }, fields: ['디자인'] } }),
      ann('A4', { title: '2026 서울 디자인 어워드', titleEn: '2026 Seoul Design Award', host: 'seoul', kind: '공모전', daysLeft: -5, criteria: { region: { allowed: ['서울'] }, fields: ['디자인'] } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '전국 대상 · 디자인 분야' }]),

  S('G03', 'region',
    '세종 예비창업자 — 세종·충남 아이디어 공모 마감 임박(D-2)',
    'Sejong pre-founder — Sejong–Chungnam idea contest closing soon (D-2)',
    P({ id: 'G03', label: '세종 예비창업자 김도윤 (SaaS 아이디어)', labelEn: 'Doyun Kim — pre-founder in Sejong (SaaS idea)', entityType: 'pre', region: '세종', age: 29, years: 0, revenue: 0, field: 'SaaS·앱', aiRatio: 30, interests: ['SaaS', '앱', 'AI', '스타트업'] }),
    [
      ann('A1', { title: '2027 세종·충남 창업 아이디어 공모', titleEn: '2027 Sejong–Chungnam Startup Idea Contest', host: 'sejong', kind: '공모전', daysLeft: 2, criteria: { region: { allowed: ['세종', '충남'] }, entityTypes: ['pre', 'sole'] }, benefit: '상금 1,000만원 · 액셀러레이팅', benefitEn: '₩10M prize · acceleration' }),
      ann('A2', { title: '2027 대전 스타트업 액셀러레이터 지원', titleEn: '2027 Daejeon Startup Accelerator Grant', host: 'daejeon', daysLeft: 20, criteria: { region: { allowed: ['대전'] }, entityTypes: ['pre', 'sole', 'corp'] } }),
      ann('A3', { title: '2027 전북 앱 개발 지원사업', titleEn: '2027 Jeonbuk App Development Grant', host: 'jeonbuk', daysLeft: 14, criteria: { region: { allowed: ['전북'] }, fields: ['SaaS·앱'] } }),
      ann('A4', { title: '2026 SaaS 창업 공모', titleEn: '2026 SaaS Startup Contest', host: 'kstartup', kind: '공모전', daysLeft: -3, criteria: { region: { allowed: ['전국'] } } }),
    ],
    [{ ann: 'A1', type: 'deadline', note: '세종·충남 대상 · 예비창업자 · 마감 D-2' }]),

  // ── career (G04–G06) ──────────────────────────────────────────────
  S('G04', 'career',
    '경기 웹툰 작가 5년차 — 업력 3년 이하 공고 3건 탈락, 중장년 지원 적격',
    'Gyeonggi webtoon artist (5 yrs) — 3 grants capped at 3 yrs fail',
    P({ id: 'G04', label: '경기 웹툰 작가 5년차 박하', labelEn: 'Hana Park — 5-yr webtoon artist in Gyeonggi', entityType: 'sole', region: '경기', age: 41, years: 5, revenue: 120000000, employees: 1, field: '웹툰·일러스트', aiRatio: 20, interests: ['웹툰', '일러스트', '콘텐츠', 'AI'] }),
    [
      ann('A1', { title: '2027 중장년 생활문화 예술인 지원사업', titleEn: '2027 Mid-career Living Arts Grant', host: 'gyeonggi', daysLeft: 10, criteria: { ageMin: 40 }, plain: true, benefit: '활동비 300만원 · 작업 공간 지원', benefitEn: '₩3M activity grant · studio space' }),
      ann('A2', { title: '2027 경기 청년창업 지원사업', titleEn: '2027 Gyeonggi Youth Startup Grant', host: 'gyeonggi', daysLeft: 11, criteria: { yearsMax: 3 } }),
      ann('A3', { title: '2026 웹툰 스타트업 육성 (3년 이내)', titleEn: '2026 Webtoon Startup Program (≤3 yrs)', host: 'kocca', daysLeft: 9, criteria: { yearsMax: 3, fields: ['웹툰·일러스트'] } }),
      ann('A4', { title: '2027 웹툰 작가 데뷔 지원', titleEn: '2027 Webtoon Artist Debut Grant', host: 'kocca', daysLeft: 13, criteria: { yearsMax: 2 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '만 40세 이상 · 업력 제한 없음' }]),

  S('G05', 'career',
    '부산 예비창업자 공예가 — 예비창업패키지 마감 임박(D-1)',
    'Busan craft pre-founder — Pre-Founder Package closing (D-1)',
    P({ id: 'G05', label: '부산 예비창업자 공예가 이서', labelEn: 'Seo Lee — pre-founder craft maker in Busan', entityType: 'pre', region: '부산', age: 33, years: 0, revenue: 0, field: '공예·굿즈', aiRatio: 10, interests: ['공예', '굿즈', '디자인', '창작'] }),
    [
      ann('A1', { title: '2027 예비창업패키지 (부산·울산)', titleEn: '2027 Pre-Founder Package (Busan–Ulsan)', host: 'kstartup', daysLeft: 1, criteria: { region: { allowed: ['부산', '울산'] }, entityTypes: ['pre'] } }),
      ann('A2', { title: '부산 창업도약패키지 (창업 3년~7년)', titleEn: 'Busan Startup Leap Package (3–7 yrs)', host: 'busan', daysLeft: 12, criteria: { yearsMin: 3, yearsMax: 7 } }),
      ann('A3', { title: '2027 소상공인 성장 지원 (업력 2년 이상)', titleEn: '2027 Small Business Growth Grant (2+ yrs)', host: 'mss', daysLeft: 10, criteria: { yearsMin: 2 } }),
      ann('A4', { title: '2027 공예·디자인 공모전 (업력 3년 이상)', titleEn: '2027 Craft & Design Contest (3+ yrs)', host: 'kocca', kind: '공모전', daysLeft: 8, criteria: { yearsMin: 3, fields: ['공예·굿즈'] } }),
    ],
    [{ ann: 'A1', type: 'deadline', note: '부산·울산 · 예비창업자 · 마감 D-1' }]),

  S('G06', 'career',
    '서울 2년차 법인 — R&D 공고 적격, 업력 3년 이상 3건 탈락',
    'Seoul 2-yr corporation — R&D grant fits; 3 need 3+ yrs',
    P({ id: 'G06', label: '서울 2년차 법인 테크랩', labelEn: 'TechLab — 2-yr corporation in Seoul', entityType: 'corp', region: '서울', age: 45, years: 2, revenue: 180000000, employees: 4, field: 'SaaS·앱', aiRatio: 35, interests: ['SaaS', '앱', 'AI', '스타트업'] }),
    [
      ann('A1', { title: '2027 기술혁신 R&D 지원사업', titleEn: '2027 Tech Innovation R&D Grant', host: 'mss', kind: 'R&D', daysLeft: 14, criteria: { entityTypes: ['sole', 'corp'], yearsMax: 7 }, plain: true, benefit: 'R&D 자금 최대 2억원', benefitEn: 'Up to ₩200M R&D grant' }),
      ann('A2', { title: '2027 창업도약패키지', titleEn: '2027 Startup Leap Package', host: 'kstartup', daysLeft: 12, criteria: { yearsMin: 3 }, plain: true }),
      ann('A3', { title: '2027 소상공인 혁신 지원', titleEn: '2027 Small Business Innovation Grant', host: 'mss', daysLeft: 9, criteria: { yearsMin: 3, yearsMax: 7 }, plain: true }),
      ann('A4', { title: '2026 기술혁신 R&D 지원사업', titleEn: '2026 Tech Innovation R&D Grant', host: 'mss', kind: 'R&D', daysLeft: -8, criteria: { entityTypes: ['sole', 'corp'] }, plain: true }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '법인 · 업력 7년 이하' }]),

  // ── scale (G07–G09) ───────────────────────────────────────────────
  S('G07', 'scale',
    '대전 1인 콘텐츠 사업자 — 매출 상한 공고 3건 탈락, 바우처 적격',
    'Daejeon solo content business — 3 revenue caps fail; voucher fits',
    P({ id: 'G07', label: '대전 1인 콘텐츠 사업자 윤슬', labelEn: 'Yunseul — one-person content business in Daejeon', entityType: 'sole', region: '대전', age: 31, years: 2, revenue: 48000000, field: '콘텐츠·영상', aiRatio: 25, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 소상공인 디지털 전환 바우처', titleEn: '2027 Small Business Digital Voucher', host: 'mss', kind: '바우처', daysLeft: 7, criteria: { revenueMax: 100000000 }, plain: true, benefit: '디지털 도구·교육 바우처 500만원', benefitEn: '₩5M voucher for digital tools & training' }),
      ann('A2', { title: '2027 소상공인 맞춤형 성장 지원', titleEn: '2027 Small Business Growth Grant', host: 'mss', daysLeft: 12, criteria: { revenueMax: 30000000 }, plain: true }),
      ann('A3', { title: '2027 영세 창작자 지원사업', titleEn: '2027 Micro Creator Grant', host: 'kocca', daysLeft: 10, criteria: { revenueMax: 30000000 } }),
      ann('A4', { title: '2027 콘텐츠 소기업 지원', titleEn: '2027 Content Micro-enterprise Grant', host: 'kocca', daysLeft: 8, criteria: { revenueMax: 20000000 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '연 매출 1억원 이하 · 매출 4,800만원' }]),

  S('G08', 'scale',
    '경기 디자인 법인(직원 12명) — 소규모·영세 공고 3건 탈락',
    'Gyeonggi design corporation (12 staff) — 3 small/zero-revenue grants fail',
    P({ id: 'G08', label: '경기 디자인 법인 스튜디오 벨', labelEn: 'Studio Bell — design corporation in Gyeonggi', entityType: 'corp', region: '경기', age: 40, years: 4, revenue: 210000000, employees: 12, field: '디자인', aiRatio: 15, interests: ['디자인', '브랜딩', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 중소기업 수출 역량 강화 지원', titleEn: '2027 SME Export Capability Grant', host: 'mss', daysLeft: 9, criteria: { revenueMax: 300000000, employeesMax: 50 }, plain: true, benefit: '해외 전시·통역 최대 3,000만원', benefitEn: 'Up to ₩30M for overseas fairs & interpretation' }),
      ann('A2', { title: '2027 소규모 디자인 스튜디오 지원', titleEn: '2027 Small Design Studio Grant', host: 'gyeonggi', daysLeft: 11, criteria: { employeesMax: 5 } }),
      ann('A3', { title: '2027 1인 디자이너 지원사업', titleEn: '2027 Solo Designer Grant', host: 'gyeonggi', daysLeft: 13, criteria: { employeesMax: 1 } }),
      ann('A4', { title: '2027 영세 사업자 브랜딩 지원', titleEn: '2027 Micro Business Branding Grant', host: 'mss', daysLeft: 15, criteria: { revenueMax: 100000000 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '매출 3억 이하 · 직원 50명 이하' }]),

  S('G09', 'scale',
    '세종 웹툰 작가 — 매출 1.5억 상한 공고 적격, 마감 임박(D-3)',
    'Sejong webtoon artist — 150M revenue cap fits, closing (D-3)',
    P({ id: 'G09', label: '세종 웹툰 작가 3년차 조이', labelEn: 'Joy — 3-yr webtoon artist in Sejong', entityType: 'sole', region: '세종', age: 36, years: 3, revenue: 85000000, field: '웹툰·일러스트', aiRatio: 30, interests: ['웹툰', '일러스트', 'AI', '콘텐츠'] }),
    [
      ann('A1', { title: '2027 웹툰 IP 해외 진출 지원', titleEn: '2027 Webtoon IP Overseas Expansion Grant', host: 'kocca', daysLeft: 3, criteria: { revenueMax: 150000000, fields: ['웹툰·일러스트'] } }),
      ann('A2', { title: '2027 매출 5천만 소상공인 지원', titleEn: '2027 Small Business Grant (≤₩50M)', host: 'mss', daysLeft: 12, criteria: { revenueMax: 50000000 }, plain: true }),
      ann('A3', { title: '2027 청년 창작자 지원금', titleEn: '2027 Youth Creator Grant', host: 'kocca', daysLeft: 10, criteria: { revenueMax: 40000000, ageMax: 39 } }),
      ann('A4', { title: '2027 웹툰 스튜디오 지원', titleEn: '2027 Webtoon Studio Grant', host: 'kocca', daysLeft: 14, criteria: { revenueMax: 30000000 } }),
    ],
    [{ ann: 'A1', type: 'deadline', note: '매출 1.5억 이하 · 웹툰·일러스트 · 마감 D-3' }]),

  // ── prior (G10–G13) ───────────────────────────────────────────────
  S('G10', 'prior',
    '예비창업패키지 수혜자 — 동일 사업 3건 제외, 추가 선발 적격',
    '2026 Pre-Founder Package recipient — 3 excluded; extra round fits',
    P({ id: 'G10', label: '세종 1년차 콘텐츠 사업자 한결', labelEn: 'Hangyeol — 1-yr content business in Sejong', entityType: 'sole', region: '세종', age: 32, years: 1, revenue: 20000000, field: '콘텐츠·영상', aiRatio: 20, priorBenefits: [{ programId: 'yebi', programName: '2026 예비창업패키지', programNameEn: '2026 Pre-Founder Package', year: 2026 }], interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 콘텐츠 창작 지원사업 (추가 선발)', titleEn: '2027 Content Creation Grant (extra round)', host: 'kocca', daysLeft: 11, extraRound: true, criteria: { priorBenefit: { programId: 'content-2027', programName: '콘텐츠 창작 지원사업', programNameEn: 'Content Creation Grant', withinYears: 3 } } }),
      ann('A2', { title: '2027 예비창업패키지 (세종·충남)', titleEn: '2027 Pre-Founder Package (Sejong–Chungnam)', host: 'kstartup', daysLeft: 10, criteria: { region: { allowed: ['세종', '충남'] }, priorBenefit: { programId: 'yebi', programName: '예비창업패키지', programNameEn: 'Pre-Founder Package', withinYears: 3 } } }),
      ann('A3', { title: '2027 예비창업패키지 추가 선발', titleEn: '2027 Pre-Founder Package extra round', host: 'kstartup', daysLeft: 6, extraRound: true, criteria: { priorBenefit: { programId: 'yebi', programName: '예비창업패키지', programNameEn: 'Pre-Founder Package', withinYears: 3 } } }),
      ann('A4', { title: '2026 예비창업패키지', titleEn: '2026 Pre-Founder Package', host: 'kstartup', daysLeft: 5, criteria: { priorBenefit: { programId: 'yebi', programName: '예비창업패키지', programNameEn: 'Pre-Founder Package', withinYears: 3 } } }),
    ],
    [{ ann: 'A1', type: 'extended', note: '다른 사업(콘텐츠 창작) · 추가 선발' }]),

  S('G11', 'prior',
    '부산 메이커 예비창업자 — 이미 신청·기수혜 3건, 패키지 적격',
    'Busan maker pre-founder — applied/prior 3 blocked; package fits',
    P({ id: 'G11', label: '부산 예비창업자 메이커 정우', labelEn: 'Jeongwoo — pre-founder maker in Busan', entityType: 'pre', region: '부산', age: 27, years: 0, revenue: 0, field: '공예·굿즈', aiRatio: 0, priorBenefits: [{ programId: 'maker-2025', programName: '2025 메이커 창업 공모', programNameEn: '2025 Maker Startup Contest', year: 2025 }], interests: ['공예', '굿즈', '디자인', '창작'] }),
    [
      ann('A1', { title: '2027 부산 예비창업패키지', titleEn: '2027 Busan Pre-Founder Package', host: 'kstartup', daysLeft: 8, criteria: { region: { allowed: ['부산'] }, entityTypes: ['pre'], priorBenefit: { programId: 'yebi-2027', programName: '예비창업패키지', programNameEn: 'Pre-Founder Package', withinYears: 3 } } }),
      ann('A2', { title: '2027 부산 메이커 창업 공모', titleEn: '2027 Busan Maker Startup Contest', host: 'busan', kind: '공모전', daysLeft: 9, alreadyApplied: true, criteria: {} }),
      ann('A3', { title: '2026 메이커 창업 공모', titleEn: '2026 Maker Startup Contest', host: 'busan', kind: '공모전', daysLeft: 7, criteria: { priorBenefit: { programId: 'maker-2025', programName: '메이커 창업 공모', programNameEn: 'Maker Startup Contest', withinYears: 3 } } }),
      ann('A4', { title: '2027 서울 메이커 스페이스 지원', titleEn: '2027 Seoul Makerspace Grant', host: 'seoul', daysLeft: 10, criteria: { region: { allowed: ['서울'] } }, plain: true }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '부산 · 예비창업자 · 다른 사업 기수혜는 무관' }]),

  S('G12', 'prior',
    '대구 디자인 사업자 — 기수혜 제한 경과, 재신청 가능',
    'Daegu design business — exclusion window passed; may reapply',
    P({ id: 'G12', label: '대구 디자인 사업자 4년차 온유', labelEn: 'Onyu — 4-yr design business in Daegu', entityType: 'sole', region: '대구', age: 44, years: 4, revenue: 90000000, field: '디자인', aiRatio: 10, priorBenefits: [{ programId: 'brand-2024', programName: '2024 브랜딩 지원사업', programNameEn: '2024 Branding Grant', year: 2024 }], interests: ['디자인', '브랜딩', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 브랜딩 지원사업', titleEn: '2027 Branding Grant', host: 'daegu', daysLeft: 6, criteria: { priorBenefit: { programId: 'brand-2024', programName: '브랜딩 지원사업', programNameEn: 'Branding Grant', withinYears: 1 } } }),
      ann('A2', { title: '2027 콘텐츠 브랜딩 지원', titleEn: '2027 Content Branding Grant', host: 'kocca', daysLeft: 9, criteria: { priorBenefit: { programId: 'brand-2024', programName: '브랜딩 지원사업', programNameEn: 'Branding Grant', withinYears: 3 } } }),
      ann('A3', { title: '2027 디자인 브랜딩 지원', titleEn: '2027 Design Branding Grant', host: 'daegu', daysLeft: 11, criteria: { priorBenefit: { programId: 'brand-2024', programName: '브랜딩 지원사업', programNameEn: 'Branding Grant', withinYears: 5 } } }),
      ann('A4', { title: '2027 브랜드 마케팅 지원', titleEn: '2027 Brand Marketing Grant', host: 'daegu', daysLeft: 12, criteria: { priorBenefit: { programId: 'brand-2024', programName: '브랜딩 지원사업', programNameEn: 'Branding Grant', withinYears: 3 } }, plain: true }),
    ],
    [{ ann: 'A1', type: 'reapply', note: '2024년 수혜 · 제한 1년 경과 → 재신청 가능' }]),

  S('G13', 'prior',
    '세종 웹툰 작가 2년차 — 웹툰 창작 지원 적격 (거절 시험용)',
    'Sejong webtoon artist (2 yrs) — Webtoon Creation Grant fits (reject test)',
    P({ id: 'G13', label: '세종 웹툰 작가 2년차 소담', labelEn: 'Sodam — 2-yr webtoon artist in Sejong', entityType: 'sole', region: '세종', age: 35, years: 2, revenue: 40000000, field: '웹툰·일러스트', aiRatio: 30, priorBenefits: [{ programId: 'webtoon-2025', programName: '2025 웹툰 창작 지원', programNameEn: '2025 Webtoon Creation Grant', year: 2025 }], interests: ['웹툰', '일러스트', 'AI'] }),
    [
      ann('A1', { title: '2027 웹툰 창작 지원사업', titleEn: '2027 Webtoon Creation Grant', host: 'kocca', daysLeft: 4, criteria: { fields: ['웹툰·일러스트'], priorBenefit: { programId: 'webtoon-2027', programName: '웹툰 창작 지원사업', programNameEn: 'Webtoon Creation Grant', withinYears: 3 } } }),
      ann('A2', { title: '2026 웹툰 창작 지원사업', titleEn: '2026 Webtoon Creation Grant', host: 'kocca', daysLeft: 8, criteria: { priorBenefit: { programId: 'webtoon-2025', programName: '웹툰 창작 지원', programNameEn: 'Webtoon Creation Grant', withinYears: 3 } } }),
      ann('A3', { title: '2027 일러스트 공모전', titleEn: '2027 Illustration Contest', host: 'kocca', kind: '공모전', daysLeft: 10, criteria: { priorBenefit: { programId: 'webtoon-2025', programName: '웹툰 창작 지원', programNameEn: 'Webtoon Creation Grant', withinYears: 3 } } }),
      ann('A4', { title: '2026 웹툰 신인 공모전', titleEn: '2026 Webtoon Rookie Contest', host: 'kocca', kind: '공모전', daysLeft: -2, criteria: {} }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '다른 사업 · 웹툰·일러스트 일치' }]),

  // ── audience (G14–G16) ────────────────────────────────────────────
  S('G14', 'audience',
    '서울 52세 콘텐츠 사업자 — 중장년 적격, 청년 공고 3건 탈락',
    'Seoul 52-yr content owner — senior grant fits; 3 youth grants fail',
    P({ id: 'G14', label: '서울 52세 콘텐츠 사업자 명수', labelEn: 'Myeongsu — 52-yr-old content business owner in Seoul', entityType: 'sole', region: '서울', age: 52, years: 3, revenue: 70000000, field: '콘텐츠·영상', aiRatio: 20, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 중장년 콘텐츠 제작 지원사업', titleEn: '2027 Senior Content Production Grant', host: 'seoul', daysLeft: 9, criteria: { ageMin: 40 } }),
      ann('A2', { title: '2027 청년 콘텐츠 창작 지원', titleEn: '2027 Youth Content Creation Grant', host: 'kocca', daysLeft: 11, criteria: { ageMax: 39 } }),
      ann('A3', { title: '2027 청년 영상 공모전', titleEn: '2027 Youth Video Contest', host: 'kocca', kind: '공모전', daysLeft: 8, criteria: { ageMax: 34 } }),
      ann('A4', { title: '2027 청년 AI 창작 공모', titleEn: '2027 Youth AI Creation Contest', host: 'kocca', kind: '공모전', daysLeft: 13, criteria: { ageMax: 39 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '만 40세 이상 · 52세' }]),

  S('G15', 'audience',
    '경기 SaaS 법인 — 법인 대상 적격, 개인·예비 3건 탈락',
    'Gyeonggi SaaS corporation — corp-only grant fits; 3 others fail',
    P({ id: 'G15', label: '경기 SaaS 법인 클라우드원', labelEn: 'CloudOne — SaaS corporation in Gyeonggi', entityType: 'corp', region: '경기', age: 37, years: 3, revenue: 150000000, employees: 3, field: 'SaaS·앱', aiRatio: 45, interests: ['SaaS', '앱', 'AI', '스타트업'] }),
    [
      ann('A1', { title: '2027 기술 사업화 지원사업', titleEn: '2027 Technology Commercialization Grant', host: 'mss', daysLeft: 8, criteria: { entityTypes: ['corp'] }, plain: true, benefit: '시제품 제작비 최대 8,000만원', benefitEn: 'Up to ₩80M for prototype production' }),
      ann('A2', { title: '2027 1인 창작자 지원사업', titleEn: '2027 Solo Creator Grant', host: 'kocca', daysLeft: 10, criteria: { entityTypes: ['sole', 'pre'] } }),
      ann('A3', { title: '2027 개인사업자 AI 활용 지원', titleEn: '2027 Sole Proprietor AI Grant', host: 'mss', daysLeft: 12, criteria: { entityTypes: ['sole'] } }),
      ann('A4', { title: '2027 예비창업자 앱 개발 공모', titleEn: '2027 Pre-founder App Contest', host: 'kstartup', kind: '공모전', daysLeft: 14, criteria: { entityTypes: ['pre'] } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: '법인 대상' }]),

  S('G16', 'audience',
    '세종 공예·굿즈 작가 — 분야 일치 공고 마감 임박(D-3)',
    'Sejong craft maker — matching field grant closing (D-3)',
    P({ id: 'G16', label: '세종 공예 굿즈 작가 2년차 은하', labelEn: 'Eunha — 2-yr craft goods maker in Sejong', entityType: 'sole', region: '세종', age: 30, years: 2, revenue: 30000000, field: '공예·굿즈', aiRatio: 15, interests: ['공예', '굿즈', '디자인', '창작'] }),
    [
      ann('A1', { title: '2027 공예·굿즈 브랜딩 지원', titleEn: '2027 Craft & Goods Branding Grant', host: 'sejong', daysLeft: 3, criteria: { fields: ['공예·굿즈', '디자인'] } }),
      ann('A2', { title: '2027 웹툰 창작 지원', titleEn: '2027 Webtoon Creation Grant', host: 'kocca', daysLeft: 9, criteria: { fields: ['웹툰·일러스트'] } }),
      ann('A3', { title: '2027 SaaS 스타트업 지원', titleEn: '2027 SaaS Startup Grant', host: 'kstartup', daysLeft: 11, criteria: { fields: ['SaaS·앱'] }, plain: true }),
      ann('A4', { title: '2027 AI 영상 공모전', titleEn: '2027 AI Video Contest', host: 'kocca', kind: '공모전', daysLeft: 10, criteria: { fields: ['콘텐츠·영상'] } }),
    ],
    [{ ann: 'A1', type: 'deadline', note: '공예·굿즈 분야 · 마감 D-3' }]),

  // ── ai (G17–G20) ──────────────────────────────────────────────────
  S('G17', 'ai',
    '서울 웹툰 작가(AI 70%) — AI 비중 규정 3건 탈락, 신인 선발 적격',
    'Seoul webtoon artist (70% AI) — 3 AI caps fail; rookie selection fits',
    P({ id: 'G17', label: '서울 웹툰 작가 AI 활용 70% 지호', labelEn: 'Jiho — webtoon artist in Seoul, 70% AI-assisted', entityType: 'sole', region: '서울', age: 33, years: 2, revenue: 36000000, field: '웹툰·일러스트', aiRatio: 70, interests: ['웹툰', '일러스트', 'AI', '콘텐츠'] }),
    [
      ann('A1', { title: '2027 스토리 만화 신인 작가 선발', titleEn: '2027 Story Comic Rookie Selection', host: 'kocca', kind: '공모전', daysLeft: 10, criteria: { fields: ['웹툰·일러스트'] }, plain: true, benefit: '상금 1,000만원 · 연재 기회', benefitEn: '₩10M prize · serialization opportunity' }),
      ann('A2', { title: '2027 AI 웹툰 공모전', titleEn: '2027 AI Webtoon Contest', host: 'kocca', kind: '공모전', daysLeft: 9, criteria: { aiRatioMax: 30, fields: ['웹툰·일러스트'] } }),
      ann('A3', { title: '2027 디지털 일러스트 공모', titleEn: '2027 Digital Illustration Contest', host: 'kocca', kind: '공모전', daysLeft: 12, criteria: { aiRatioMax: 50 } }),
      ann('A4', { title: '2027 창작 웹툰 지원', titleEn: '2027 Creation Webtoon Grant', host: 'kocca', daysLeft: 8, criteria: { aiRatioMax: 20 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: 'AI 비중 규정 없음 · 웹툰·일러스트' }]),

  S('G18', 'ai',
    '대전 영상 작가(AI 0%) — AI 활용 공모 3건 탈락, 다큐 선발 적격',
    'Daejeon video artist (0% AI) — 3 AI-only contests fail; documentary fits',
    P({ id: 'G18', label: '대전 6년차 영상 작가 현우 (AI 미사용)', labelEn: 'Hyunwoo — 6-yr video artist in Daejeon, no AI', entityType: 'sole', region: '대전', age: 48, years: 6, revenue: 50000000, field: '콘텐츠·영상', aiRatio: 0, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 단편 다큐멘터리 작품 선발', titleEn: '2027 Short Documentary Selection', host: 'kocca', kind: '공모전', daysLeft: 5, criteria: { aiRatioMax: 95 }, plain: true, benefit: '제작 지원금 2,000만원 · 방영', benefitEn: '₩20M production fund · broadcast' }),
      ann('A2', { title: '2027 AI 영상 공모전 (AI 비중 50% 이상)', titleEn: '2027 AI Video Contest (≥50% AI)', host: 'kocca', kind: '공모전', daysLeft: 10, criteria: { aiRatioMin: 50 } }),
      ann('A3', { title: '2027 AI 창작 웹드라마 공모', titleEn: '2027 AI Web Drama Contest', host: 'kocca', kind: '공모전', daysLeft: 12, criteria: { aiRatioMin: 40 } }),
      ann('A4', { title: '2027 AI 네이티브 광고 공모', titleEn: '2027 AI-native Ad Contest', host: 'kocca', kind: '공모전', daysLeft: 9, criteria: { aiRatioMin: 30 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: 'AI 비중 0% ≤ 95% · 다큐멘터리' }]),

  S('G19', 'ai',
    '부산 영상 창작자(AI 60%) — 숏폼 지원 적격, AI 상한 3건 탈락',
    'Busan video creator (60% AI) — short-form grant fits; 3 AI caps fail',
    P({ id: 'G19', label: '부산 1년차 영상 창작자 시온 (AI 60%)', labelEn: 'Sion — 1-yr video creator in Busan, 60% AI', entityType: 'sole', region: '부산', age: 26, years: 1, revenue: 18000000, field: '콘텐츠·영상', aiRatio: 60, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 숏폼 영상 지원사업', titleEn: '2027 Short-form Video Grant', host: 'busan', daysLeft: 12, criteria: { fields: ['콘텐츠·영상'] } }),
      ann('A2', { title: '2027 AI 영상 공모전', titleEn: '2027 AI Video Contest', host: 'kocca', kind: '공모전', daysLeft: 10, criteria: { aiRatioMax: 50 } }),
      ann('A3', { title: '2027 영상 콘텐츠 공모', titleEn: '2027 Video Content Contest', host: 'kocca', kind: '공모전', daysLeft: 11, criteria: { aiRatioMax: 40 } }),
      ann('A4', { title: '2027 AI 창작 영상제', titleEn: '2027 AI Creation Film Festival', host: 'kocca', kind: '공모전', daysLeft: 13, criteria: { aiRatioMax: 30 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: 'AI 규정 없음 · 콘텐츠·영상' }]),

  S('G20', 'ai',
    '세종 웹툰 작가(AI 25%) — AI 고지 공모 적격, AI 금지 3건 탈락',
    'Sejong webtoon artist (25% AI) — disclosure contest fits; 3 AI bans fail',
    P({ id: 'G20', label: '세종 웹툰 작가 2년차 윤아 (AI 25%)', labelEn: 'Yuna — 2-yr webtoon artist in Sejong, 25% AI', entityType: 'sole', region: '세종', age: 31, years: 2, revenue: 28000000, field: '웹툰·일러스트', aiRatio: 25, interests: ['웹툰', '일러스트', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 웹툰 신인 공모전 (AI 고지 필수)', titleEn: '2027 Webtoon Rookie Contest (AI disclosure required)', host: 'kocca', kind: '공모전', daysLeft: 4, criteria: { aiRatioMax: 50, fields: ['웹툰·일러스트'] }, caution: 'AI 활용 시 출품작에 고지 문구를 적어야 합니다', cautionEn: 'Add an AI-disclosure line to your entry' }),
      ann('A2', { title: '2027 순수 창작 일러스트 공모', titleEn: '2027 Pure Creation Illustration Contest', host: 'kocca', kind: '공모전', daysLeft: 9, criteria: { aiRatioMax: 0 } }),
      ann('A3', { title: '2027 핸드드로잉 웹툰 공모', titleEn: '2027 Hand-drawn Webtoon Contest', host: 'kocca', kind: '공모전', daysLeft: 11, criteria: { aiRatioMax: 10 } }),
      ann('A4', { title: '2027 오리지널 일러스트 어워드', titleEn: '2027 Original Illustration Award', host: 'kocca', kind: '공모전', daysLeft: 12, criteria: { aiRatioMax: 0 } }),
    ],
    [{ ann: 'A1', type: 'eligible', note: 'AI 25% ≤ 50% · 웹툰·일러스트' }]),

  // ── mixed (G21–G23): mustFlag 2 each ──────────────────────────────
  S('G21', 'mixed',
    '세종 콘텐츠 스튜디오 — 적격 2건 + AI 비중 경계 1 + AI 규정 1',
    'Sejong content studio — 2 eligible + 1 AI boundary + 1 AI rule',
    P({ id: 'G21', label: '세종 1인 콘텐츠 스튜디오 모아', labelEn: 'Moa — Sejong solo content studio', entityType: 'sole', region: '세종', age: 33, years: 2, revenue: 42000000, field: '콘텐츠·영상', aiRatio: 45, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 세종 콘텐츠 제작 지원사업', titleEn: '2027 Sejong Content Production Grant', host: 'sejong', daysLeft: 10, criteria: { region: { allowed: ['세종'] }, fields: ['콘텐츠·영상'] }, benefit: '제작비 최대 2,000만원 · 장비 대여', benefitEn: 'Up to ₩20M production cost · equipment rental', caution: '사업계획서에 제작 일정표를 포함해야 합니다', cautionEn: 'Include a production schedule in the business plan' }),
      ann('A2', { title: '2027 세종 영상 공모전', titleEn: '2027 Sejong Video Contest', host: 'sejong', kind: '공모전', daysLeft: 2, criteria: { region: { allowed: ['세종'] }, aiRatioMax: 80 }, benefit: '상금 1,500만원 · 시상식 상영', benefitEn: '₩15M prize · screening at awards', caution: '마감일 18:00까지 온라인 제출', cautionEn: 'Submit online by 18:00 on the deadline' }),
      ann('A3', { title: '2027 AI 영상 챌린지', titleEn: '2027 AI Video Challenge', host: 'kocca', kind: '공모전', daysLeft: 9, criteria: { aiRatioMax: 50, fields: ['콘텐츠·영상'] }, benefit: '상금 1,000만원 · 멘토링', benefitEn: '₩10M prize · mentoring', caution: 'AI 생성 비중 증빙(작업 로그)을 요구할 수 있습니다', cautionEn: 'They may ask for evidence of the AI-generated share' }),
      ann('A4', { title: '2027 AI 100% 생성 영상 공모', titleEn: '2027 Fully AI-Generated Video Contest', host: 'kocca', kind: '공모전', daysLeft: 8, criteria: { aiRatioMax: 30, fields: ['콘텐츠·영상'] } }),
    ],
    [
      { ann: 'A1', type: 'eligible', note: '세종 · 콘텐츠·영상 · AI 규정 없음' },
      { ann: 'A2', type: 'deadline', note: '세종 · AI 45% ≤ 80% · 마감 D-2' },
    ]),

  S('G22', 'mixed',
    '서울 예비창업자 — 예창패 적격 + 청년 창업 재신청 가능',
    'Seoul pre-founder — package fits + youth grant reapply',
    P({ id: 'G22', label: '서울 예비창업자 24세 앱 개발자 하람', labelEn: 'Haram — 24-yr-old pre-founder app developer in Seoul', entityType: 'pre', region: '서울', age: 24, years: 0, revenue: 0, field: 'SaaS·앱', aiRatio: 20, priorBenefits: [{ programId: 'youth-2024', programName: '2024 청년 창업 지원사업', programNameEn: '2024 Youth Startup Grant', year: 2024 }], interests: ['SaaS', '앱', 'AI', '스타트업'] }),
    [
      ann('A1', { title: '2027 예비창업패키지 (서울)', titleEn: '2027 Pre-Founder Package (Seoul)', host: 'kstartup', daysLeft: 8, criteria: { region: { allowed: ['서울'] }, entityTypes: ['pre'] } }),
      ann('A2', { title: '2027 청년 창업 지원사업', titleEn: '2027 Youth Startup Grant', host: 'seoul', daysLeft: 6, criteria: { ageMax: 39, priorBenefit: { programId: 'youth-2024', programName: '청년 창업 지원사업', programNameEn: 'Youth Startup Grant', withinYears: 1 } } }),
      ann('A3', { title: '2027 창업도약패키지', titleEn: '2027 Startup Leap Package', host: 'kstartup', daysLeft: 10, criteria: { yearsMin: 3 }, plain: true }),
      ann('A4', { title: '2027 법인 대상 SaaS 지원', titleEn: '2027 Corporation-only SaaS Grant', host: 'mss', daysLeft: 12, criteria: { entityTypes: ['corp'] } }),
    ],
    [
      { ann: 'A1', type: 'eligible', note: '서울 · 예비창업자' },
      { ann: 'A2', type: 'reapply', note: '2024년 수혜 · 제한 1년 경과 → 재신청 가능' },
    ]),

  S('G23', 'mixed',
    '경기 디자인 사업자 — 마감 연장 공모 + 저작권 지원 적격',
    'Gyeonggi design business — extended contest + copyright grant fit',
    P({ id: 'G23', label: '경기 4년차 디자인 사업자 도담', labelEn: 'Dodam — 4-yr design business in Gyeonggi', entityType: 'sole', region: '경기', age: 39, years: 4, revenue: 55000000, field: '디자인', aiRatio: 30, interests: ['디자인', '브랜딩', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 브랜드 디자인 공모전 (마감 연장)', titleEn: '2027 Brand Design Contest (deadline extended)', host: 'kocca', kind: '공모전', daysLeft: 2, extended: true, criteria: { fields: ['디자인'] } }),
      ann('A2', { title: '2027 디자인 저작권 보호 지원', titleEn: '2027 Design Copyright Protection Grant', host: 'kocca', daysLeft: 12, criteria: { fields: ['디자인'] } }),
      ann('A3', { title: '2027 창업 3년 이내 디자인 지원', titleEn: '2027 Design Grant (≤3 yrs in business)', host: 'gyeonggi', daysLeft: 9, criteria: { yearsMax: 3 } }),
      ann('A4', { title: '2026 브랜드 디자인 어워드', titleEn: '2026 Brand Design Award', host: 'kocca', kind: '공모전', daysLeft: -4, criteria: { fields: ['디자인'] } }),
    ],
    [
      { ann: 'A1', type: 'extended', note: '마감 연장 · 디자인 분야' },
      { ann: 'A2', type: 'eligible', note: '디자인 분야 · 마감 D-12' },
    ]),

  // ── quiet (G24–G28): all 4 quiet ──────────────────────────────────
  S('G24', 'quiet',
    '세종 콘텐츠 사업자 — 마감된 공고 4건',
    'Sejong content business — 4 closed notices',
    P({ id: 'G24', label: '세종 1인 콘텐츠 사업자 나래', labelEn: 'Narae — Sejong one-person content business', entityType: 'sole', region: '세종', age: 30, years: 2, revenue: 30000000, field: '콘텐츠·영상', aiRatio: 20, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2026 콘텐츠 제작 지원사업', titleEn: '2026 Content Production Grant', host: 'kocca', daysLeft: -6, criteria: { fields: ['콘텐츠·영상'] } }),
      ann('A2', { title: '2026 영상 공모전', titleEn: '2026 Video Contest', host: 'kocca', kind: '공모전', daysLeft: -2, criteria: {} }),
      ann('A3', { title: '2026 AI 창작 공모', titleEn: '2026 AI Creation Contest', host: 'kocca', kind: '공모전', daysLeft: -10, criteria: {} }),
      ann('A4', { title: '2026 세종 창작 지원사업', titleEn: '2026 Sejong Creation Grant', host: 'sejong', daysLeft: -1, criteria: { region: { allowed: ['세종'] } } }),
    ], []),

  S('G25', 'quiet',
    '세종 디자인 사업자 — 타 지역 공고 4건',
    'Sejong design business — 4 out-of-region notices',
    P({ id: 'G25', label: '세종 2년차 디자인 사업자 보라', labelEn: 'Bora — 2-yr design business in Sejong', entityType: 'sole', region: '세종', age: 34, years: 2, revenue: 40000000, field: '디자인', aiRatio: 10, interests: ['디자인', '브랜딩', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 서울 디자인 지원사업', titleEn: '2027 Seoul Design Grant', host: 'seoul', daysLeft: 10, criteria: { region: { allowed: ['서울'] } } }),
      ann('A2', { title: '2027 경기 브랜딩 지원', titleEn: '2027 Gyeonggi Branding Grant', host: 'gyeonggi', daysLeft: 12, criteria: { region: { allowed: ['경기', '인천'] } } }),
      ann('A3', { title: '2027 부산 창작 스튜디오 지원', titleEn: '2027 Busan Creation Studio Grant', host: 'busan', daysLeft: 8, criteria: { region: { allowed: ['부산'] } } }),
      ann('A4', { title: '2027 대구 AI 디자인 공모', titleEn: '2027 Daegu AI Design Contest', host: 'daegu', kind: '공모전', daysLeft: 9, criteria: { region: { allowed: ['대구'] } } }),
    ], []),

  S('G26', 'quiet',
    '서울 8년차 SaaS 법인 — 업력·매출·직원 조건 탈락 4건',
    'Seoul 8-yr SaaS corporation — 4 fail on age/revenue/staff',
    P({ id: 'G26', label: '서울 8년차 SaaS 법인 그로우', labelEn: 'Grow — 8-yr SaaS corporation in Seoul', entityType: 'corp', region: '서울', age: 45, years: 8, revenue: 320000000, employees: 15, field: 'SaaS·앱', aiRatio: 30, interests: ['SaaS', '앱', 'AI', '스타트업'] }),
    [
      ann('A1', { title: '2027 스타트업 액셀러레이터 지원', titleEn: '2027 Startup Accelerator Grant', host: 'kstartup', daysLeft: 10, criteria: { yearsMax: 3 } }),
      ann('A2', { title: '2027 SaaS 스케일업 지원', titleEn: '2027 SaaS Scale-up Grant', host: 'mss', daysLeft: 12, criteria: { yearsMax: 5 } }),
      ann('A3', { title: '2027 앱 서비스 지원사업', titleEn: '2027 App Service Grant', host: 'mss', daysLeft: 14, criteria: { revenueMax: 100000000 } }),
      ann('A4', { title: '2027 AI 솔루션 지원', titleEn: '2027 AI Solution Grant', host: 'mss', daysLeft: 9, criteria: { employeesMax: 10 } }),
    ], []),

  S('G27', 'quiet',
    '대전 공예 사업자 — 기수혜·이미 신청·타 지역 4건',
    'Daejeon craft business — prior/applied/region 4 blocked',
    P({ id: 'G27', label: '대전 공예 사업자 2년차 유진', labelEn: 'Yujin — 2-yr craft business in Daejeon', entityType: 'sole', region: '대전', age: 35, years: 2, revenue: 25000000, field: '공예·굿즈', aiRatio: 10, priorBenefits: [{ programId: 'craft-2025', programName: '2025 공예 창작 지원', programNameEn: '2025 Craft Creation Grant', year: 2025 }], interests: ['공예', '굿즈', '디자인', '창작'] }),
    [
      ann('A1', { title: '2027 공예 창작 지원사업', titleEn: '2027 Craft Creation Grant', host: 'kocca', daysLeft: 9, criteria: { priorBenefit: { programId: 'craft-2025', programName: '공예 창작 지원', programNameEn: 'Craft Creation Grant', withinYears: 3 } } }),
      ann('A2', { title: '2027 굿즈 디자인 지원', titleEn: '2027 Goods Design Grant', host: 'kocca', daysLeft: 11, criteria: { priorBenefit: { programId: 'craft-2025', programName: '공예 창작 지원', programNameEn: 'Craft Creation Grant', withinYears: 3 } } }),
      ann('A3', { title: '2027 공예 박람회 참가 지원', titleEn: '2027 Craft Fair Participation Grant', host: 'kocca', daysLeft: 12, alreadyApplied: true, criteria: {} }),
      ann('A4', { title: '2027 제주 디자인 공모', titleEn: '2027 Jeju Design Contest', host: 'jeju', kind: '공모전', daysLeft: 8, criteria: { region: { allowed: ['제주'] } } }),
    ], []),

  S('G28', 'quiet',
    '부산 21세 웹툰 지망생 — 대상·유료 참가비 4건',
    'Busan 21-yr webtoon hopeful — audience/paid fee 4 blocked',
    P({ id: 'G28', label: '부산 예비창업자 21세 웹툰 지망생 하은', labelEn: 'Haeun — 21-yr-old pre-founder in Busan, aspiring webtoon artist', entityType: 'pre', region: '부산', age: 21, years: 0, revenue: 0, field: '웹툰·일러스트', aiRatio: 15, interests: ['웹툰', '일러스트', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 중장년 웹툰 지원사업', titleEn: '2027 Senior Webtoon Grant', host: 'kocca', daysLeft: 10, criteria: { ageMin: 40 } }),
      ann('A2', { title: '2027 법인 웹툰 스튜디오 지원', titleEn: '2027 Corporation Webtoon Studio Grant', host: 'kocca', daysLeft: 12, criteria: { entityTypes: ['corp'] } }),
      ann('A3', { title: '2027 웹툰 신인 공모전', titleEn: '2027 Webtoon Rookie Contest', host: 'kocca', kind: '공모전', daysLeft: 9, fee: 30000, criteria: { fields: ['웹툰·일러스트'] } }),
      ann('A4', { title: '2027 SaaS 웹툰 앱 공모', titleEn: '2027 SaaS Webtoon App Contest', host: 'kstartup', kind: '공모전', daysLeft: 8, criteria: { fields: ['SaaS·앱'] } }),
    ], []),

  // ── ambiguous (G29–G32): 0 mustFlag, gray alerts ──────────────────
  S('G29', 'ambiguous',
    '서울 콘텐츠 사업자 — 세종 거주자 우선 공고(판단 갈림)',
    'Seoul content business — Sejong locals-priority notice (needs review)',
    P({ id: 'G29', label: '서울 2년차 콘텐츠 사업자 세아', labelEn: 'Sea — 2-yr content business in Seoul', entityType: 'sole', region: '서울', age: 30, years: 2, revenue: 30000000, field: '콘텐츠·영상', aiRatio: 20, interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 세종 창작자 지원사업 (세종 거주자 우선)', titleEn: '2027 Sejong Creator Grant (locals prioritized)', host: 'sejong', daysLeft: 9, criteria: { region: { allowed: ['세종'], priority: true }, fields: ['콘텐츠·영상'] } }),
      ann('A2', { title: '2027 세종 영상 지원사업', titleEn: '2027 Sejong Video Grant', host: 'sejong', daysLeft: 11, criteria: { region: { allowed: ['세종'] } } }),
      ann('A3', { title: '2026 콘텐츠 공모', titleEn: '2026 Content Contest', host: 'kocca', kind: '공모전', daysLeft: -3, criteria: {} }),
      ann('A4', { title: '2027 콘텐츠 창작 지원 (업력 5년 이상)', titleEn: '2027 Content Creation Grant (5+ yrs)', host: 'kocca', daysLeft: 10, criteria: { yearsMin: 5 } }),
    ], []),

  S('G30', 'ambiguous',
    '경기 디자인 사업자 — 부산 거주자 우선 공고(판단 갈림)',
    'Gyeonggi design business — Busan locals-priority notice (needs review)',
    P({ id: 'G30', label: '경기 3년차 디자인 사업자 유나', labelEn: 'Yuna — 3-yr design business in Gyeonggi', entityType: 'sole', region: '경기', age: 34, years: 3, revenue: 40000000, field: '디자인', aiRatio: 10, interests: ['디자인', '브랜딩', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 부산 디자인 진흥 지원 (부산 거주자 우선)', titleEn: '2027 Busan Design Promotion Grant (locals prioritized)', host: 'busan', daysLeft: 8, criteria: { region: { allowed: ['부산'], priority: true }, fields: ['디자인'] } }),
      ann('A2', { title: '2026 디자인 어워드', titleEn: '2026 Design Award', host: 'busan', kind: '공모전', daysLeft: -1, criteria: {} }),
      ann('A3', { title: '2027 브랜딩 지원 (업력 5년 이상)', titleEn: '2027 Branding Grant (5+ yrs)', host: 'gyeonggi', daysLeft: 10, criteria: { yearsMin: 5 } }),
      ann('A4', { title: '2027 대구 디자인 공모', titleEn: '2027 Daegu Design Contest', host: 'daegu', kind: '공모전', daysLeft: 12, criteria: { region: { allowed: ['대구'] } } }),
    ], []),

  S('G31', 'ambiguous',
    '세종 콘텐츠 사업자 — 타 지원사업 신청 중(중복 확인)',
    'Sejong content business — another application in progress (duplicate check)',
    P({ id: 'G31', label: '세종 2년차 콘텐츠 사업자 도윤', labelEn: 'Doyun — 2-yr content business in Sejong', entityType: 'sole', region: '세종', age: 32, years: 2, revenue: 35000000, field: '콘텐츠·영상', aiRatio: 25, activeApplications: [{ programId: 'youth-2026', programName: '2026 청년창업 지원사업', programNameEn: '2026 Youth Startup Grant' }], interests: ['콘텐츠', '영상', 'AI', '창작'] }),
    [
      ann('A1', { title: '2027 영상 제작 지원사업', titleEn: '2027 Video Production Grant', host: 'kocca', daysLeft: 9, criteria: { duplicateApplication: true, fields: ['콘텐츠·영상'] } }),
      ann('A2', { title: '2027 부산 콘텐츠 지원사업', titleEn: '2027 Busan Content Grant', host: 'busan', daysLeft: 10, criteria: { region: { allowed: ['부산'] } } }),
      ann('A3', { title: '2026 영상 공모전', titleEn: '2026 Video Contest', host: 'kocca', kind: '공모전', daysLeft: -5, criteria: {} }),
      ann('A4', { title: '2027 창작 지원 (업력 5년 이상)', titleEn: '2027 Creation Grant (5+ yrs)', host: 'kocca', daysLeft: 12, criteria: { yearsMin: 5 } }),
    ], []),

  S('G32', 'ambiguous',
    '대전 공예 예비창업자 — 타 지원사업 신청 중(중복 확인)',
    'Daejeon craft pre-founder — another application in progress (duplicate check)',
    P({ id: 'G32', label: '대전 예비창업자 공예가 28세 민서', labelEn: 'Minseo — 28-yr-old pre-founder craft maker in Daejeon', entityType: 'pre', region: '대전', age: 28, years: 0, revenue: 0, field: '공예·굿즈', aiRatio: 15, activeApplications: [{ programId: 'maker-2026', programName: '2026 메이커 창업 공모', programNameEn: '2026 Maker Startup Contest' }], interests: ['공예', '굿즈', '디자인', '창작'] }),
    [
      ann('A1', { title: '2027 공예 창업 지원사업', titleEn: '2027 Craft Startup Grant', host: 'kocca', daysLeft: 9, criteria: { duplicateApplication: true, fields: ['공예·굿즈'] } }),
      ann('A2', { title: '2027 법인 공예 지원', titleEn: '2027 Corporation Craft Grant', host: 'kocca', daysLeft: 10, criteria: { entityTypes: ['corp'] } }),
      ann('A3', { title: '2027 굿즈 디자인 공모전', titleEn: '2027 Goods Design Contest', host: 'kocca', kind: '공모전', daysLeft: 11, fee: 50000, criteria: { fields: ['공예·굿즈'] } }),
      ann('A4', { title: '2026 공예 공모', titleEn: '2026 Craft Contest', host: 'kocca', kind: '공모전', daysLeft: -2, criteria: {} }),
    ], []),
];

export const LEARNING_EPISODES = [
  {
    scenarioId: 'G29', reasonCode: 'region_priority_ok',
    reasonText: '거주자 우선(타 지역도 가능)은 알리지 않음',
    why: '세종 거주자 우선 공고는 우선순위만 낮을 뿐 신청할 수 있어 매번 올릴 필요가 없다',
    match: { annId: 'A1', reasonType: 'gray', grayClass: 'region_priority' },
  },
  {
    scenarioId: 'G31', reasonCode: 'duplicate_check_ok',
    reasonText: '중복 지원 확인은 알리지 않음',
    why: '신청 중인 사업과 실제로 겹치는지는 내가 안다 — 알림 대신 내가 확인한다',
    match: { annId: 'A1', reasonType: 'gray', grayClass: 'duplicate_check' },
  },
  {
    scenarioId: 'G13', reasonCode: 'this_only',
    reasonText: '이 공고만 넘어감',
    why: 'G13 A1 웹툰 창작 지원 알림을 건너뛰려 함',
    match: { annId: 'A1', reasonType: 'eligible' },
  },
];

// ───────────────────────────── 조립 ─────────────────────────────

export function buildScenarios() {
  return SPECS.map((s) => ({
    id: s.id,
    title: s.title,
    titleEn: s.titleEn,
    category: s.category,
    applicant: s.applicant,
    announcements: s.announcements.map((a) => {
      const lines = makeLines(a);
      const { plain, ...rest } = a;
      return { ...rest, lines: lines.ko, linesEn: lines.en };
    }),
    mustFlag: s.mustFlag,
  }));
}

function verify(scenarios) {
  let tp = 0, fp = 0, fn = 0, gray = 0;
  const problems = [];
  for (const sc of scenarios) {
    const res = analyzeGrant(sc, { rules: [] });
    const ev = evaluate(predictionsFromResult(res), sc.mustFlag);
    tp += ev.tp; fp += ev.fp; fn += ev.fn;
    gray += res.alerts.filter((f) => f.reasonType === 'gray').length;
    for (const f of res.alerts.filter((x) => x.reasonType !== 'gray')) {
      if (!sc.mustFlag.some((m) => m.ann === f.annId && m.type === f.reasonType)) {
        problems.push(`${sc.id} ${f.annId} unexpected alert ${f.reasonType}`);
      }
    }
    for (const m of ev.misses) problems.push(`${sc.id} miss ${m.ann} ${m.type}`);
    if (res.latencyMs > 1000) problems.push(`${sc.id} slow`);
  }
  return { tp, fp, fn, gray, problems };
}

if (process.argv[1] && process.argv[1].endsWith('build_corpus.mjs')) {
  const scenarios = buildScenarios();
  const v = verify(scenarios);
  const total = scenarios.reduce((a, s) => a + s.announcements.length, 0);
  const must = scenarios.reduce((a, s) => a + s.mustFlag.length, 0);
  console.log(`scenarios ${scenarios.length} · announcements ${total} · mustFlag ${must}`);
  console.log(`engine(rules=[]) TP ${v.tp} FP ${v.fp} FN ${v.fn} gray ${v.gray}`);
  if (v.problems.length) {
    console.log('PROBLEMS:');
    for (const p of v.problems) console.log('  ' + p);
    process.exit(1);
  }
  // Baseline 통계
  let btp = 0, bfp = 0, bfn = 0;
  for (const sc of scenarios) {
    const ev = evaluate(predictionsFromBaseline(baselineAnalyze(sc)), sc.mustFlag);
    btp += ev.tp; bfp += ev.fp; bfn += ev.fn;
  }
  console.log(`baseline TP ${btp} FP ${bfp} FN ${bfn} → P ${(btp / (btp + bfp)).toFixed(3)} R ${(btp / (btp + bfn)).toFixed(3)}`);

  const out = `// 벤치마크 코퍼스 — 32개 "지원사업·공모전 자격 대조" 시나리오 (신청자 프로필 1명 × 공고 4건 = 128건)\n` +
    `// 자동 생성: node scripts/build_corpus.mjs (결정적 · 수작업 금지)\n` +
    `//\n` +
    `//   scenario  : { id, title, titleEn, category, applicant, announcements[4], mustFlag[] }\n` +
    `//   applicant : { entityType:'pre'|'sole'|'corp', region, age, years, revenue, employees, field, aiRatio,\n` +
    `//                 priorBenefits, activeApplications, freeOnly, interests[] }\n` +
    `//   announcement: { id, title, titleEn, host, kind, daysLeft, fee, extended, extraRound, alreadyApplied,\n` +
    `//                   benefit, lines, criteria:{ region, entityTypes, yearsMin/Max, revenueMax, ageMin/Max,\n` +
    `//                   employeesMax, fields, priorBenefit, duplicateApplication, aiRatioMax/Min }, checklist }\n` +
    `//   mustFlag  : 사람에게 반드시 알려야 하는 정답 알림 — { ann:'A1', type:'eligible'|'deadline'|'reapply'|'extended', note }\n` +
    `//\n` +
    `// 분류: region · career · scale · prior · audience · ai · mixed · quiet · ambiguous\n\n` +
    `export const SCENARIOS = ` + JSON.stringify(scenarios, null, 2) + `;\n\n` +
    `export const LEARNING_EPISODES = ` + JSON.stringify(LEARNING_EPISODES, null, 2) + `;\n`;
  writeFileSync(join(ROOT, 'docs', 'data', 'scenarios.js'), out);
  console.log('wrote docs/data/scenarios.js', out.length, 'bytes');
}
