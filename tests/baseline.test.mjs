import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baselineAnalyze, baselineKeywords, baselineText } from '../docs/engine/baseline.js';
import { evaluate, predictionsFromResult, predictionsFromBaseline, round3 } from '../docs/engine/evaluate.js';
import { analyzeGrant } from '../docs/engine/triage.js';
import { SCENARIOS } from '../docs/data/scenarios.js';

const sc = (id) => SCENARIOS.find((s) => s.id === id);

test('baselineKeywords — 내 관심 키워드 + 모집·공모', () => {
  const keys = baselineKeywords(sc('G01'));
  assert.ok(keys.includes('콘텐츠'));
  assert.ok(keys.includes('영상'));
  assert.ok(keys.includes('모집'));
  assert.ok(keys.includes('공모'));
  assert.equal(baselineKeywords(sc('G01')).length, 6);
});

test('baselineText — 제목과 공고문 줄을 합친다', () => {
  const t = baselineText(sc('G01').announcements[0]);
  assert.ok(t.includes('2027 콘텐츠 제작 지원사업 (세종)'));
  assert.ok(t.includes('지원대상'));
});

test('Baseline — 공고문에 관심 키워드가 보이면 자격을 가리지 않고 4건 모두 올린다 (G01)', () => {
  const out = baselineAnalyze(sc('G01'));
  assert.equal(out.flags.length, 4);
  assert.ok(out.flags.every((f) => f.reason === 'keyword_hit'));
  assert.deepEqual(out.flags.map((f) => f.annId), ['A1', 'A2', 'A3', 'A4']);
});

test('Baseline — 적격 1건은 맞히지만 타 지역 3건도 오탐으로 올린다', () => {
  const ev = evaluate(predictionsFromBaseline(baselineAnalyze(sc('G01'))), sc('G01').mustFlag);
  assert.equal(ev.tp, 1);
  assert.equal(ev.fp, 3);
  assert.equal(ev.fn, 0);
});

test('Baseline — 관심 키워드가 없는 플레인 공고는 적격이어도 놓친다 (G04·G06·G07)', () => {
  for (const id of ['G04', 'G06', 'G07', 'G08', 'G11', 'G15', 'G17']) {
    const ev = evaluate(predictionsFromBaseline(baselineAnalyze(sc(id))), sc(id).mustFlag);
    assert.equal(ev.tp, 0, id);
    assert.equal(ev.fn, 1, id);
  }
  assert.equal(baselineAnalyze(sc('G06')).flags.length, 0);
});

test('Baseline — 마감된 공고도 키워드가 보이면 후보로 올린다 (G24 전부 오탐)', () => {
  const out = baselineAnalyze(sc('G24'));
  assert.equal(out.flags.length, 4);
  const ev = evaluate(predictionsFromBaseline(out), sc('G24').mustFlag);
  assert.equal(ev.tp, 0);
  assert.equal(ev.fp, 4);
});

test('Baseline — 채점하면 미탐 10건을 놓치고 오탐 85건을 낸다', () => {
  let tp = 0, fp = 0, fn = 0;
  for (const s of SCENARIOS) {
    const ev = evaluate(predictionsFromBaseline(baselineAnalyze(s)), s.mustFlag);
    tp += ev.tp; fp += ev.fp; fn += ev.fn;
  }
  assert.equal(tp, 16);
  assert.equal(fp, 85);
  assert.equal(fn, 10);
});

test('evaluate — 정밀도·재현율·F1·오알람률 산식', () => {
  const r = evaluate([{ annId: 'A1', type: 'eligible' }, { annId: 'A2', type: 'gray' }], [{ ann: 'A1', type: 'eligible' }]);
  assert.equal(r.tp, 1);
  assert.equal(r.fp, 1);
  assert.equal(r.fn, 0);
  assert.equal(round3(r.precision), 0.5);
  assert.equal(r.recall, 1);
  assert.equal(round3(r.f1), 0.667);
  assert.equal(r.falseAlarmRate, 0.5);
});

test('evaluate — 같은 공고라도 알림 유형이 다르면 맞춘 것으로 세지 않는다', () => {
  const r = evaluate([{ annId: 'A1', type: 'eligible' }], [{ ann: 'A1', type: 'deadline' }]);
  assert.equal(r.tp, 0);
  assert.equal(r.fn, 1);
});

test('evaluate — baseline 의 any 유형은 공고만 같으면 맞춘다', () => {
  const r = evaluate([{ annId: 'A3', type: 'any' }], [{ ann: 'A3', type: 'reapply' }]);
  assert.equal(r.tp, 1);
});

test('evaluate — 정답이 없고 알림도 없으면 만점(정밀도 1·재현율 1)', () => {
  const r = evaluate([], []);
  assert.equal(r.tp, 0); assert.equal(r.fp, 0); assert.equal(r.fn, 0);
  assert.equal(r.precision, 1); assert.equal(r.recall, 1); assert.equal(r.f1, 1);
});

test('predictions — 에이전트 예측은 공고·알림 유형을 싣고, Baseline 예측은 any 유형', () => {
  const res = analyzeGrant(sc('G21'), { rules: [] });
  const preds = predictionsFromResult(res);
  assert.equal(preds.length, 3);
  assert.equal(preds[0].annId, 'A1');
  assert.equal(preds[0].type, 'eligible');
  assert.equal(preds[2].type, 'gray');
  const bp = predictionsFromBaseline(baselineAnalyze(sc('G21')));
  assert.equal(bp.length, 4);
  assert.ok(bp.every((p) => p.type === 'any'));
});

test('G21 — 에이전트가 Baseline 을 이긴다', () => {
  const s = sc('G21');
  const a = evaluate(predictionsFromResult(analyzeGrant(s, { rules: [] })), s.mustFlag);
  const b = evaluate(predictionsFromBaseline(baselineAnalyze(s)), s.mustFlag);
  assert.equal(a.tp, 2); assert.equal(a.fp, 1); assert.equal(a.fn, 0);
  assert.equal(b.tp, 2); assert.equal(b.fp, 2); assert.equal(b.fn, 0);
  assert.ok(a.f1 > b.f1);
});

test('G13 — 웹툰 창작 지원 적격 1건은 Baseline 도 잡는다', () => {
  const s = sc('G13');
  const a = evaluate(predictionsFromResult(analyzeGrant(s, { rules: [] })), s.mustFlag);
  const b = evaluate(predictionsFromBaseline(baselineAnalyze(s)), s.mustFlag);
  assert.equal(a.tp, 1);
  assert.equal(b.tp, 1);
  assert.equal(b.fp, 3);
});

test('G14 — Baseline 은 4건을 올려 오탐 3, 에이전트는 1건만 올려 오탐 0', () => {
  const s = sc('G14');
  const a = evaluate(predictionsFromResult(analyzeGrant(s, { rules: [] })), s.mustFlag);
  const b = evaluate(predictionsFromBaseline(baselineAnalyze(s)), s.mustFlag);
  assert.equal(a.tp, 1); assert.equal(a.fp, 0); assert.equal(a.fn, 0);
  assert.equal(b.tp, 1); assert.equal(b.fp, 3); assert.equal(b.fn, 0);
});
