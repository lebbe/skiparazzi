// The album must survive the move to a new address
import test from 'node:test';
import assert from 'node:assert/strict';
import { merge, pack, unpack, parcel } from '../js/move.js';

const old = { day: 3, rules: 8, tries: 4, best: 900, bestTry: 2, allTime: 1200, streak: 3, learned: true, ring: true, who: 'him', sound: 'fx', lastPhoto: 'snow', stunts: { near: 7, dog: 2 }, marks: { last: { x: -40, y: 900, score: 5 }, far: { x: 3, y: 5000, score: 900 } },
  album: { plain: { day: 2, score: 900, m: 200, tries: 1, stars: 3, of: 40, on: '2026-12-23', head: 'Après-ski! 🍺', x: -12, y: 2000 }, snow: { score: 100 } } };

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
  const m = merge({}, { day: 'x', best: -1, allTime: 'much', who: '<b>', sound: 7, evil: 1, stunts: { near: 'many', hack: 5 }, marks: { far: { x: '1', y: 2 } }, lastPhoto: 'constructor', album: { constructor: {}, nope: {}, plain: { score: '9', head: 'x'.repeat(500), junk: 1 }, snow: null } });
  assert.deepEqual(m, { album: { plain: {} }, allTime: 0 });
});
test('stunts keep the highest count, and flags follow the day', () => {
  const m = merge({ day: 3, rules: 8, stunts: { near: 3, tree: 4 }, marks: { last: { x: 1, y: 500, score: 1 }, far: { x: 1, y: 6000, score: 1 } } }, old);
  assert.deepEqual(m.stunts, { near: 7, tree: 4, dog: 2 }); assert.deepEqual([m.marks.last.y, m.marks.far.y], [500, 6000]);
  assert.equal(merge({ day: 4, rules: 8 }, old).marks, undefined);
});
test('everything the game keeps is known to the move', async () => {
  const { readFile, readdir } = await import('node:fs/promises'), dir = new URL('../js/', import.meta.url), move = await readFile(new URL('move.js', dir), 'utf8'), keys = new Set();
  for (const f of await readdir(dir)) if (f.endsWith('.js') && f !== 'move.js') for (const m of (await readFile(new URL(f, dir), 'utf8')).matchAll(/\bstore\.([a-zA-Z]+)/g)) keys.add(m[1]);
  keys.delete('muted'); // follows from sound
  assert.ok(keys.size > 10); for (const k of keys) assert.match(move, new RegExp(`\\b${k}\\b`), `${k} would be left behind`);
});
