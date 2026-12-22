import test from 'node:test';
import assert from 'node:assert/strict';
import { courseFor, generate, bot, END } from '../js/course.js';
import { FINISH, AIR, POP, HOP, LURK, speedAt, hopLength, create, step, START_LEAD } from '../js/sim.js';

const DAYS = Array.from({ length: 200 }, (_, i) => i + 1);

test('the same day always gives the same course', () => {
  const strip = c => JSON.stringify([c.things, c.ramps, c.gaps, c.lurkers, c.theme]);
  assert.equal(strip(generate(7)), strip(generate(7)));
  assert.notEqual(strip(generate(7)), strip(generate(8)));
});

test('the bot reaches the finish without a crash, every day', () => {
  let salted = 0;
  for (const d of DAYS) { const c = courseFor(d), s = bot(c); salted += c.salt > 0; assert.equal(s.crashes, 0, `day ${d}`); assert.ok(s.finished, `day ${d} stopped at ${s.y} (${s.mode})`); }
  console.log(`${salted} of ${DAYS.length} days needed a second draw`);
});

test('a ramp never lands you on a tree or rock', () => {
  for (const d of DAYS) { const c = courseFor(d);
    for (const r of c.ramps) for (const T of [AIR, POP]) for (const v of [.85, .92, 1]) for (const a of [-.4, -.2, 0, .2, .4]) for (const off of [-40, 0, 40]) {
      const len = speedAt(r.y) * v * T, y = r.y + Math.cos(a) * len, x = r.x + off + Math.sin(a) * len;
      for (const o of c.things) if (o.kind !== 'star') assert.ok(Math.abs(o.x - x) > o.r + 8 || Math.abs(o.y - y) > o.r + 8, `day ${d}, ramp at ${r.y}`);
    } }
});

test('every crevasse can be hopped at 80 % of full speed', () => {
  for (const d of DAYS) for (const g of courseFor(d).gaps) assert.ok(g.len < hopLength(g.y) * .8);
});

test('someone who never touches the screen is caught, and so is the bot after the finish', () => {
  const c = courseFor(3), idle = create(c); while (idle.mode !== 'caught' && idle.tick < 60 * 300) step(idle, { aim: 0 });
  assert.equal(idle.mode, 'caught');
  assert.ok(START_LEAD > 0 && END > FINISH + 10000);
});

test('flashes are never closer than the safe interval', () => {
  for (const d of DAYS.slice(0, 40)) { const s = create(courseFor(d)); let last = -99;
    while (s.mode !== 'caught' && s.tick < 9000) { step(s, { aim: Math.sin(s.time) * .4 }); if (s.events.some(e => e.type === 'flash')) { assert.ok(s.time - last >= LURK.gap); last = s.time; } } }
});

test('a flash ends the run on the ground, and is blurred by a jump', () => {
  const run = hop => { const s = create(courseFor(3)), c = s.course; let blurred = false;
    while (s.mode !== 'caught' && !blurred && s.tick < 6000) { const g = c.gaps[s.nextGap], near = !!g && g.y - s.y < 9 && g.y - s.y > -8;
      step(s, { aim: Math.atan2(c.path(s.y + 62) - s.x, 62) / 1.15, jump: near || (hop && !!s.lurker && s.lurker.t > .3) }); blurred = s.events.some(e => e.type === 'blur'); }
    return { by: s.by, blurred }; };
  assert.deepEqual(run(true), { by: '', blurred: true });
  assert.equal(run(false).by, 'flash');
});

test('nothing stands in front of a photographer', () => {
  for (const d of DAYS) { const c = courseFor(d); for (const l of c.lurkers) for (const o of c.things)
    if (o.kind !== 'star' && o.lurker === undefined) assert.ok(!(o.y > l.y && o.y < l.y + 110 && Math.abs(o.x - l.x) < 50), `day ${d}, photographer at ${l.y}`); }
});

test('a photographer misses when she is outside his circle', () => {
  const o = { kind: 'tree', x: 0, y: 500, r: 10, tall: 44, lurker: 0 };
  const shot = x => { const s = create({ things: [], ramps: [], gaps: [], lurkers: [] }); s.x = x; s.y = 440; s.lurker = { o, t: LURK.flash - .001 }; step(s, { aim: 0 }); return s.by; };
  assert.equal(shot(LURK.range - 60), 'flash');
  assert.equal(shot(LURK.range + 5), '');
});

test('the version on screen matches package.json', async () => {
  const { readFile } = await import('node:fs/promises'), { VERSION } = await import('../js/version.js');
  assert.equal(VERSION, JSON.parse(await readFile(new URL('../package.json', import.meta.url))).version);
});

test('a crash covers her in snow and she gets up again', () => {
  const o = { kind: 'tree', x: 0, y: 60, s: .8, r: 9, tall: 44 }, s = create({ things: [o], ramps: [], gaps: [], lurkers: [] }), seen = [];
  while (s.tick < 200) { step(s, { aim: 0 }); seen.push(...s.events.map(e => e.type)); }
  assert.deepEqual(seen.filter(t => ['crash', 'cover', 'shake'].includes(t)), ['crash', 'cover', 'shake']);
  assert.equal(s.mode, 'ski'); assert.equal(s.snowed, false); assert.deepEqual(s.shed, [o]);
});

test('the photographer loses his trousers when she jumps clear of the flash', () => {
  const c = courseFor(3), s = create(c); let done = false;
  while (!done && s.mode !== 'caught' && s.tick < 6000) { const g = c.gaps[s.nextGap];
    step(s, { aim: Math.atan2(c.path(s.y + 62) - s.x, 62) / 1.15, jump: (!!g && g.y - s.y < 9 && g.y - s.y > -8) || (!!s.lurker && s.lurker.t > .3) }); done = s.events.some(e => e.type === 'pants'); }
  assert.ok(done); assert.equal(s['p' + s.lurker.o.id], 1);
});
