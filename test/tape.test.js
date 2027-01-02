import test from 'node:test';
import assert from 'node:assert/strict';
import { Tape, Ghost, begin, replay, toBytes, toText, MOST } from '../js/tape.js';
import { courseFor } from '../js/course.js';
import { TOP, JUMP } from '../js/tutorial.js';
import { step } from '../js/sim.js';

// A thumb that wanders, as thumbs do
function play(day, from = null, seed = 1, most = MOST) {
  const s = begin(courseFor(day), from), tape = new Tape(from), places = []; let h = seed * 7919, aim = 0, line = -1; const r = () => (h = Math.imul(h, 48271) >>> 0) / 4294967296;
  while (s.mode !== 'caught' && tape.n < most) {
    if (r() < .1) aim = Math.max(-1, Math.min(1, (s.course.path(s.y + 62) - s.x) / 60 + r() - .5)); step(s, tape.add({ aim, jump: r() < .02, hold: r() < .95 }));
    if (line < 0 && s.y >= 0) line = tape.n; if (line >= 0) places[tape.n - line] = { x: s.x, y: s.y, z: s.z };
  }
  return { s, tape: tape.text(s.score), places };
}
test('a tape played again gives the same run', () => {
  for (const day of [12, 13, 40]) for (let seed = 1; seed < 9; seed++) { const { s, tape } = play(day, null, seed), again = replay({ tape, board: `day-${day}` }); assert.equal(again.score, Math.floor(s.score)); assert.equal(again.said, again.score); assert.equal(again.steps, s.tick); }
});
test('also one that began in the tutorial, or was left halfway', () => {
  for (const from of [TOP, JUMP]) { const { s, tape } = play(12, from, 3); assert.equal(replay({ tape, board: 'day-12' }).score, Math.floor(s.score)); }
  const { s, tape } = play(12, null, 2, 300); assert.notEqual(s.mode, 'caught'); assert.equal(replay({ tape, board: 'day-12' }).score, Math.floor(s.score));
});
test('another day, or a tape that is cut, mended or nonsense, is found out', () => {
  const { tape } = play(12, null, 4), v = [...toBytes(tape)], fails = t => assert.throws(() => replay({ tape: t, board: 'day-12' }));
  let other; try { other = replay({ tape, board: 'day-13' }).score; } catch { other = -1; } assert.notEqual(other, replay({ tape, board: 'day-12' }).score);
  fails(toText(v.slice(0, -2))); fails(toText([...v, 127, 0])); fails(toText([9, ...v.slice(1)])); fails(toText([1, 7, ...v.slice(2)])); fails(''); fails('%%%');
});
test('a tape fits in what blurt.trade takes in, even from the most restless thumb', () => {
  const t = new Tape(); for (let i = 0; i < 7200; i++) t.add({ aim: i % 2 ? .1 : .2, jump: false, hold: true }); assert.ok(t.text(5).length < 20000);
  while (t.n <= MOST) t.add({ aim: 0, jump: false, hold: true }); assert.equal(t.text(5), null, 'too long a run has no tape');
});
test('a ghost is where she was', () => {
  const { tape, places } = play(12, null, 5), g = new Ghost({ track: replay({ tape, board: 'day-12' }).track, username: 'Ada' }); assert.equal(g.username, 'Ada');
  for (let t = 0; t < places.length - 12; t += 7) { const p = g.at(t), q = places[t]; assert.ok(p, `step ${t} of ${places.length}`); assert.ok(Math.abs(p.x - q.x) < 20 && Math.abs(p.y - q.y) < 30 && Math.abs(p.z - q.z) < 25, `step ${t}`); }
  assert.equal(g.at(places.length + 20), null); assert.ok(g.at(0));
});
