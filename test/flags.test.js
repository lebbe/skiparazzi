import test from 'node:test';
import assert from 'node:assert/strict';
import { beat, dare, markOf, remember, rivals } from '../js/flags.js';
import { today, dayNumber, numberOf, courseNo } from '../js/daily.js';

const run = (y, x = 10, more = {}) => ({ x, y, score: 900.7, by: 'chaser', course: { gaps: [{ y: 5000, len: 80 }] }, ...more });

test('a link carries the score and the place, and old links still work', () => {
  for (const q of [{ x: -300, y: 20000, score: 5 }, { x: 0, y: 4920, score: 10688 }, { x: 300, y: 31234, score: 0 }]) assert.deepEqual(dare(beat(3, q), 3), q);
  assert.deepEqual(dare('#beat-900-day-3', 3), { score: 900 });
  assert.equal(dare(beat(3, { x: 0, y: 900, score: 1 }), 4), null, 'yesterday is over');
});
test('a link can carry the id of the run, and an id that makes no sense is left out', () => {
  const run = '0123456789abcdef01'; assert.deepEqual(dare(beat(3, { score: 900, x: 0, y: 4920, run }), 3), { score: 900, x: 0, y: 4920, run });
  assert.deepEqual(dare('#beat-900-day-3-at-4920-300-run-a8F_2', 3), { score: 900, x: 0, y: 4920 });
});
test('nonsense in a link is ignored', () => {
  for (const h of ['', '#', '#beat-x-day-3', '#beat-9-day-3<b>', '#beat-9999999999-day-3']) assert.equal(dare(h, 3), null);
  assert.deepEqual(dare('#beat-9-day-3-at-500-999', 3), { score: 9 });
});
test('no flag is planted in a crevasse', () => assert.ok(markOf(run(5030, 0, { by: 'gap' })).y < 5000));
test('the flags show the last fall and the furthest place, and a new day clears them', () => {
  const s = { day: 1, rules: 0 }; today(s, 1); remember(s, run(3000)); remember(s, run(1500)); assert.deepEqual(rivals(s).map(q => [q.kind, q.y]), [['last', 1500], ['far', 3000]]);
  remember(s, run(4000), false); assert.deepEqual(rivals(s, { score: 1, x: 0, y: 3500 }).map(q => [q.kind, q.y]), [['last', 1500], ['friend', 3500], ['far', 4000]], 'leaving halfway counts for distance only');
  remember(s, run(4500)); assert.deepEqual(rivals(s).map(q => q.kind), ['far'], 'one flag is enough when both are the same place');
  today(s, 2); assert.deepEqual(rivals(s), []);
});
test('players count the courses from 2 January 2027, and the days themselves have not moved', () => {
  assert.equal(dayNumber(new Date(2027, 0, 2)), 12); assert.equal(courseNo(12), ' #01'); assert.equal(courseNo(21), ' #10'); assert.equal(courseNo(111), ' #100'); assert.equal(numberOf(12), 1);
  for (const before of [11, 1]) { assert.equal(courseNo(before), ''); assert.equal(numberOf(before), 0); }
});
