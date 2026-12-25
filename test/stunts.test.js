globalThis.Path2D ||= class {};
import test from 'node:test';
import assert from 'node:assert/strict';
import { STUNTS, stepsOf, tally, best, bill } from '../js/stunts.js';
import { FOR_STUNTS, pick, qualified, ENDINGS } from '../js/endings.js';
import { create, step } from '../js/sim.js';
import { courseFor, bot } from '../js/course.js';
import { howTo } from '../js/guide.js';

const no = () => .999, kinds = [...new Set(FOR_STUNTS.map(e => e.stunt))];
test('three photos for every stunt that has any, and nobody else has their ids', () => {
  for (const k of kinds) { assert.ok(STUNTS[k], k); assert.deepEqual(FOR_STUNTS.filter(e => e.stunt === k).map(e => e.step), [1, 2, 3]); }
  assert.equal(new Set(ENDINGS.map(e => e.id)).size, ENDINGS.length); assert.equal(ENDINGS.at(-1).id, 'party');
});
test('a few, many, and many with the finish', () => {
  assert.deepEqual([4, 5, 9, 10, 30].map(n => stepsOf('near', n, false)), [0, 1, 1, 2, 2]); assert.equal(stepsOf('near', 10, true), 3); assert.equal(stepsOf('near', 9, true), 1);
  assert.deepEqual([1, 2, 3].map(n => stepsOf('school', n, true)), [0, 1, 3]);
  for (const k of kinds) { const q = STUNTS[k], ids = (n, finished) => qualified({ by: 'flash', did: { [k]: n }, finished }, {}, no).filter(e => e.stunt).map(e => e.id); assert.deepEqual(ids(q.few - 1), []); assert.deepEqual(ids(q.few), [k + 1]); assert.deepEqual(ids(q.many), [k + 1, k + 2]); assert.deepEqual(ids(q.many, true), [k + 1, k + 2, k + 3]); }
});
test('the finest stunt photo comes first, and the common ones do not crowd out the rest for ever', () => {
  const run = { by: 'flash', felled: 'snow', did: { near: 12 }, finished: true }, album = { podium: {} }, order = []; for (let i = 0; i < 4; i++) { const e = pick(run, album, '', no); album[e.id] = {}; order.push(e.id); } assert.deepEqual(order, ['near3', 'near2', 'near1', 'snow']);
  const all = Object.fromEntries(ENDINGS.map(e => [e.id, {}])), got = new Set(); for (let i = 0; i < 400; i++) got.add(pick({ by: 'flash', felled: 'dog', did: { near: 12 } }, all, '').id); for (const id of ['near1', 'near2', 'lick', 'thief', 'dogcam']) assert.ok(got.has(id), id);
});
test('the count while skiing shows the way to the next photo she lacks, and nothing once she has them', () => {
  const run = album => [1, 5, 6, 10, 11].map(n => tally('near', n, album)); assert.deepEqual(run({}), ['1/5', '5/5', '6/10', '10/10', '']);
  assert.deepEqual(run({ near1: {} }), ['1/10', '5/10', '6/10', '10/10', '']); assert.deepEqual(run({ near1: {}, near2: {} }), ['1/10', '5/10', '6/10', '10/10', '']);
  assert.deepEqual(run({ near2: {}, near3: {} }), ['1/5', '5/5', '', '', '']); assert.deepEqual(run({ near1: {}, near2: {}, near3: {} }), ['', '', '', '', '']);
});
test('the list of tricks adds up to the score', () => {
  const c = courseFor(4), s = bot(c), b = bill(s); assert.equal(b.total, Math.floor(s.score)); assert.equal(b.way + b.rows.reduce((a, r) => a + r.all, 0), b.total); assert.ok(Math.abs(b.way - s.y / 10) < 3, `${b.way} ${s.y}`);
  const row = n => b.rows.find(r => r.name === n); assert.deepEqual([row('Stars').n, row('Beers').n, row('Finish').n], [c.stars, c.beers, 1]); assert.equal(row('Stars').pts, c.stars * 25); assert.ok(b.rows.every(r => r.all >= r.pts) && b.total > b.plain);
});
test('the sim counts what she does, and the best is remembered', () => {
  const tree = y => ({ kind: 'tree', x: 26, y, s: .8, r: 9, tall: 44 }), s = create({ things: [tree(100), tree(300), tree(500)], ramps: [], gaps: [], lurkers: [] }), seen = []; while (s.y < 700) { s.chaser = s.y - 700; step(s, { aim: 0 }); for (const e of s.events) if (e.stunt) seen.push(e.n); }
  assert.deepEqual(s.did, { near: 3 }); assert.deepEqual(seen, [1, 2, 3]); const store = { stunts: { near: 2, tree: 4 } }; best(store, s); assert.deepEqual(store.stunts, { near: 3, tree: 4 });
});
test('the album explains every stunt photo', () => { for (const e of FOR_STUNTS) { const t = howTo(e, {}, 3, { [e.stunt]: 4 }).join(' '); assert.ok(/in one run/.test(t) && /Your record: 4/.test(t), t); assert.equal(/finish/.test(t), e.step === 3); } });
