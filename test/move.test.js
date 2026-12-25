// The album must survive the move to a new address
import test from 'node:test';
import assert from 'node:assert/strict';
import { merge, pack, unpack, parcel, arrive, COLOURS } from '../js/move.js';
import { RULES, today, dayNumber } from '../js/daily.js';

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
test('only colours that exist are taken in', async () => {
  globalThis.Path2D ??= class { addPath() {} }; const { THEMES } = await import('../js/scene.js'); assert.equal(COLOURS, THEMES.length);
  const themeOf = theme => merge({}, { album: { plain: { theme } } }).album.plain.theme;
  for (let i = 0; i < THEMES.length; i++) assert.equal(themeOf(i), i); for (const bad of [THEMES.length, -1, 1.5, 'dusk', 'length', null]) assert.equal(themeOf(bad), undefined);
});
test('a photo with no points fills an entry that is only a name', () => assert.deepEqual(merge({ found: ['plain'] }, { album: { plain: { score: 0, head: 'Oops' } } }).album.plain, { score: 0, head: 'Oops' }));
test('scores under the newest rules survive, whichever side has them', () => {
  const day = dayNumber(), good = { day, rules: RULES, tries: 2, best: 700, bestTry: 1, allTime: 800, streak: 1 }, stale = { ...good, rules: RULES - 1, best: 9000, allTime: 9000 };
  for (const [a, b] of [[good, stale], [stale, good], [{ ...good, day: day - 1 }, stale], [stale, { ...good, day: day - 1 }]]) assert.equal(today(merge(a, b), day).allTime, 800);
  for (const [a, b] of [[good, stale], [stale, good]]) assert.equal(today(merge(a, b), day).best, 700);
  for (const odd of [{ day: 1e6, rules: RULES }, { day, rules: RULES + 1 }]) assert.equal(today(merge(good, { ...stale, ...odd }), day).best, 700); // made up
});
test('an unfinished tutorial stays unfinished', () => {
  assert.equal(merge({}, { learned: false, album: { plain: {} } }).learned, false); assert.equal(merge({ learned: true }, { learned: false }).learned, true); assert.equal(merge({ learned: false }, { learned: true }).learned, true);
});
test('a broken link never stops the game, and the address is tidied anyway', () => {
  const keep = { learned: true, album: { plain: { score: 3 } } }, open = o => { let at; globalThis.location = { hash: parcel(o, '#christmas'), pathname: '/', search: '' }; globalThis.history = { state: null, replaceState: (s, t, u) => { at = u; } }; const r = arrive(structuredClone(keep), () => {}); assert.equal(at, '/#christmas'); return r; };
  try {
    const junk = [{ toString: 0 }, [], [null], 'x', -1, null, true, { x: { y: 0 } }];
    for (const j of junk) for (const o of [{ album: j }, { found: j }, { found: [j] }, { marks: j }, { marks: { far: j, last: j } }, { stunts: j }, { day: j, rules: j, who: j, sound: j, lastPhoto: j, learned: j }, ...['on', 'theme', 'head', 'score', 'x', 'y'].map(k => ({ album: { plain: { [k]: j } } }))]) assert.equal(open(o).album.plain.score, 3, JSON.stringify(o));
  } finally { delete globalThis.location; delete globalThis.history; }
});
test('the old address sends players on only when the game is up there and nobody is skiing', async () => {
  const real = globalThis.fetch, store = { best: 5 }, up = { ok: true, json: async () => ({ name: 'skiparazzi' }) };
  // Loads the module afresh, as a page does, and says where it went
  const visit = async ({ host = 'lebbe.github.io', hash = '', later = hash, answer = async () => up, ready = () => true }) => {
    let to = null; globalThis.location = { hostname: host, hash, search: '?debug', replace: u => { to = u; } }; globalThis.fetch = answer;
    const { leave } = await import(`../js/move.js?visit=${Math.random()}`); globalThis.location.hash = later; await leave(() => store, ready); return to;
  };
  try {
    const url = new URL(await visit({ hash: '#beat-9-day-3' })), [, packed, rest] = url.hash.match(/^#move\.([\w-]*)\.(.*)$/);
    assert.equal(url.origin + url.pathname + url.search, 'https://skiparazzi.blurt.trade/?debug'); assert.deepEqual(unpack(packed), store); assert.equal(rest, 'beat-9-day-3');
    assert.ok((await visit({ hash: '#christmas', later: '' })).endsWith('.christmas')); // the game has tidied it away by then
    assert.equal(await visit({ host: 'skiparazzi.blurt.trade' }), null);
    assert.equal(await visit({ answer: async () => { throw new TypeError('no such host'); } }), null);
    assert.equal(await visit({ answer: async () => ({ ...up, ok: false }) }), null);
    assert.equal(await visit({ answer: async () => ({ ok: true, json: async () => ({ name: 'blurt.trade' }) }) }), null);
    assert.equal(await visit({ answer: async () => ({ ok: true, json: async () => JSON.parse('<html>') }) }), null);
    let skiing = false; assert.equal(await visit({ answer: async () => { skiing = true; return up; }, ready: () => !skiing }), null); // she set off while we asked
  } finally { delete globalThis.location; globalThis.fetch = real; }
});
test('the link previews point at the address where the game lives', async () => {
  const { readFile } = await import('node:fs/promises'), { HOME } = await import('../js/move.js');
  for (const f of ['index.html', 'christmas/index.html']) for (const [, u] of (await readFile(new URL(`../${f}`, import.meta.url), 'utf8')).matchAll(/content="(https:[^"]+)"/g)) assert.ok(u.startsWith(HOME), `${f}: ${u}`);
});
