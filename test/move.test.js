// The album must survive the move to a new address
import test from 'node:test';
import assert from 'node:assert/strict';
import { merge, pack, unpack, parcel } from '../js/move.js';

const old = { day: 3, rules: 8, tries: 4, best: 900, bestTry: 2, allTime: 1200, streak: 3, learned: true, ring: true, who: 'him', sound: 'fx', lastPhoto: 'snow',
  album: { plain: { day: 2, score: 900, m: 200, tries: 1, stars: 3, of: 40, on: '2026-12-23', head: 'Après-ski! 🍺' }, snow: { score: 100 } } };

test('a store survives being packed into a link', () => {
  assert.deepEqual(unpack(pack(old)), old); assert.match(parcel(old, '#beat-9-day-3'), /^#move\.[\w-]+\.beat-9-day-3$/);
  for (const bad of ['', '!!', 'AAAA', pack([1]), pack(null)]) assert.equal(unpack(bad), null);
});
test('moving to an empty browser brings everything along, and twice is the same as once', () => {
  const once = merge({}, old); assert.deepEqual(once, old); assert.deepEqual(merge(once, old), once);
});
test('what was done at the new address is never lost', () => {
  const now = { day: 4, rules: 8, tries: 1, best: 50, bestTry: 1, allTime: 2000, streak: 4, who: 'her', sound: 'all', album: { plain: { score: 1500 }, moose: { score: 5 } } }, m = merge(now, old);
  assert.deepEqual([m.day, m.best, m.allTime, m.who, m.sound, m.streak], [4, 50, 2000, 'her', 'all', 4]);
  assert.equal(m.album.plain.score, 1500); assert.deepEqual(Object.keys(m.album).sort(), ['moose', 'plain', 'snow']);
});
test('the same day keeps the better score', () => {
  const m = merge({ day: 3, rules: 8, tries: 9, best: 100, bestTry: 9 }, old); assert.deepEqual([m.tries, m.best, m.bestTry], [9, 900, 2]);
});
test('the oldest albums, a list of names, come along too', () => assert.deepEqual(merge({}, { found: ['plain', 'nonsense'] }).album, { plain: {} }));
test('a made-up link gets nothing strange in', () => {
  const m = merge({}, { day: 'x', best: -1, allTime: 'much', who: '<b>', sound: 7, evil: 1, lastPhoto: 'constructor', album: { constructor: {}, nope: {}, plain: { score: '9', head: 'x'.repeat(500), junk: 1 }, snow: null } });
  assert.deepEqual(m, { album: { plain: {} }, allTime: 0 });
});
