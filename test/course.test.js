globalThis.Path2D ||= class {};
import test from 'node:test';
import assert from 'node:assert/strict';
import { courseFor as build, generate, bot, END, STARS } from '../js/course.js';
import { SALTS } from '../js/salts.js';
import { FINISH, AIR, POP, LURK, untilFlash, speedAt, hopLength, create, step, START_LEAD } from '../js/sim.js';

const made = new Map(), courseFor = d => made.get(d) || made.set(d, build(d)).get(d);
const DAYS = Array.from({ length: 200 }, (_, i) => i + 1);

test('the same day always gives the same course', () => {
  const strip = c => JSON.stringify([c.things, c.ramps, c.gaps, c.lurkers, c.theme]);
  assert.equal(strip(generate(7)), strip(generate(7)));
  assert.notEqual(strip(generate(7)), strip(generate(8)));
});

test('the bot reaches the finish without a crash, on a sample of days', () => {
  for (let d = 1; d <= SALTS.length; d += 12) { const s = bot(courseFor(d)); assert.equal(s.crashes, 0, `day ${d}: run npm run salts`); assert.ok(s.finished, `day ${d} stopped at ${s.y} (${s.mode})`); assert.equal(s.stars, STARS); assert.equal(s.beers, s.course.beers); }
});

test('the table of safe courses covers at least a year', () => assert.ok(SALTS.length >= 365));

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
      step(s, { aim: Math.atan2(c.path(s.y + 62) - s.x, 62) / 1.15, jump: near || (hop && untilFlash(s) < .3) }); blurred = s.events.some(e => e.type === 'blur'); }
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
  const shot = x => { const s = create({ things: [], ramps: [], gaps: [], lurkers: [] }); s.x = x; s.y = 440; s.lurker = { o, t: .6, d: Infinity, from: 100, at: 440, p: 0 }; step(s, { aim: 0 }); return s.by; };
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
  assert.equal(s.mode, 'ski'); assert.equal(s.snowed, false); assert.equal(s.felled, ''); assert.deepEqual(s.shed, [o]);
});

test('the photographer loses his trousers when she jumps clear of the flash', () => {
  const c = courseFor(3), s = create(c); let done = false;
  while (!done && s.mode !== 'caught' && s.tick < 6000) { const g = c.gaps[s.nextGap];
    step(s, { aim: Math.atan2(c.path(s.y + 62) - s.x, 62) / 1.15, jump: (!!g && g.y - s.y < 9 && g.y - s.y > -8) || untilFlash(s) < .3 }); done = s.events.some(e => e.type === 'pants'); }
  assert.ok(done); assert.equal(s['p' + s.lurker.o.id], 1);
});

test('a crevasse ends the run', () => {
  const s = create({ things: [], ramps: [], gaps: [{ y: 80, len: 100 }], lurkers: [] }); while (s.mode !== 'caught' && s.tick < 400) step(s, { aim: 0 });
  assert.equal(s.by, 'gap');
});

test('every course has at least five photographers, all aiming on screen', () => {
  for (const d of DAYS) { const l = courseFor(d).lurkers.filter(q => q.y < FINISH); assert.ok(l.length >= 5, `day ${d}: ${l.length}`); for (const q of l) assert.ok(speedAt(q.y) * q.aim + q.early <= 420 && q.aim >= .5); }
});

test('photos fit what brought her down', async () => {
  const { pick, ENDINGS } = await import('../js/endings.js');
  for (const cause of new Set(ENDINGS.map(e => e.cause))) { if (['any', 'gap', 'finish', 'all', 'tutorial', 'stars', 'beers', 'togo', 'clean', 'hot', 'speed', 'stunt'].includes(cause)) continue;
    for (let i = 0; i < 500; i++) { const e = pick({ by: 'flash', felled: cause }); assert.ok(e.cause === cause || e.rare, `${cause} gave ${e.id}`); } }
  assert.equal(new Set(ENDINGS.map(e => e.id)).size, ENDINGS.length); for (const e of ENDINGS) assert.ok(e.name && e.hint && e.cause, e.id);
});

test('an album from before the photo album survives', async () => {
  const { albumOf } = await import('../js/daily.js'), store = { found: ['bats', 'snow'] }; assert.deepEqual(Object.keys(albumOf(store)), ['bats', 'snow']); assert.equal(store.found, undefined);
});

test('there are sixty-three photos, and every hazard has three', async () => {
  const { ENDINGS } = await import('../js/endings.js'), { ALL } = await import('../js/hazards.js');
  assert.equal(ENDINGS.filter(e => !e.stunt).length, 63); for (const k of ALL) assert.equal(ENDINGS.filter(e => e.cause === k).length, 3, k);
});

test('every hazard turns up equally often, three a day', async () => {
  const { ALL, hazardsFor } = await import('../js/hazards.js'), n = {}; for (let d = ALL.length; d < ALL.length * 11; d++) { const h = hazardsFor(d); assert.equal(new Set(h).size, 3); for (const k of h) n[k] = (n[k] || 0) + 1; }
  for (const k of ALL) assert.equal(n[k], 30);
});

test('nobody skis through a ring on the ground, at any speed or angle', () => {
  let shots = 0;
  for (let d = 1; d <= 60; d++) { const c = courseFor(d); for (const l of c.lurkers) for (const brake of [0, .8]) for (const from of [0, 260]) {
    const s = create({ ...c, things: [], ramps: [], gaps: [], hazards: [], lurkers: [l] }); s.y = s.py = l.y - 700; s.x = s.px = Math.max(-290, Math.min(290, l.x + (l.x > 0 ? -from : from))); s.sp = speedAt(s.y); let warned = 0;
    while (s.y < l.y + 260 && s.mode !== 'caught') { s.chaser = s.y - 700; const w = Math.max(-1, Math.min(1, (l.x - s.x) / 60)); step(s, { aim: brake ? Math.sin(s.time * 6) * brake * .6 + w * .5 : w }); if (s.events.some(e => e.type === 'spot')) warned = s.time; }
    assert.equal(s.by, 'flash', `day ${d}, photographer at ${l.y}, brake ${brake}, from ${from}`); assert.ok(s.time - warned > .45); shots++;
  } }
  assert.ok(shots > 500);
});

const { withLesson, say, TOP, JUMP, EDGE_Y } = await import('../js/tutorial.js');
// A pupil who does as told: drags where the arrow points, lets go `late` seconds after being told to
function pupil(from, { late = .2, lazy = false, steer = 0 } = {}) {
  const s = create(withLesson(courseFor(2))); s.y = s.py = from; let told = -1, crashes = 0, seen = new Set(), up = false, aim = 0;
  while (s.mode !== 'caught' && s.y < 60 && s.tick < 6000) {
    const q = say(s, !up); if (q) seen.add(q.text + (q.count || '')); if (q?.arrow && !lazy) aim = q.arrow * .8; else if (q && !lazy) aim = steer; if (q?.now && told < 0) told = s.time;
    const jump = !up && told >= 0 && s.time - told >= late; if (jump) up = true; step(s, { aim, jump }); if (s.events.some(e => e.type === 'crash')) { crashes++; if (crashes > 1) break; }
  }
  return { s, crashes, seen };
}
test('the tutorial: doing as told leads to the start line with no points', () => {
  for (const late of [0, .1, .2, .3, .42]) for (const steer of [0, .9, -.9]) { const { s, crashes, seen } = pupil(TOP, { late, steer: steer }); if (steer) continue; assert.equal(crashes, 0); assert.ok(s.y >= 0 && s.mode !== 'caught', `late ${late}`); assert.ok(s.score < 8); for (const t of ['Drag your finger left', 'Drag your finger right', 'Release your finger in3', 'Release your finger in2', 'Release your finger in1', 'Release!']) assert.ok(seen.has(t), t); }
  for (const steer of [.9, -.9]) assert.ok(pupil(JUMP, { steer }).s.y >= 0, `jump while steering ${steer}`);
});
test('the tutorial: ignoring it means trying again, and missing the jump gives nothing at all', () => {
  const lazy = pupil(TOP, { lazy: true }); assert.ok(lazy.crashes > 1 && lazy.s.y < -1900);
  const { s } = pupil(JUMP, { late: 9 }); assert.equal(s.by, 'gap'); assert.equal(s.score, 0); assert.ok(s.y < 0);
});
test('the tutorial leaves time to read: a slow pupil with a second of delay gets through', () => {
  const s = create(withLesson(courseFor(2))); s.y = s.py = TOP; const said = []; let crashes = 0;
  while (s.mode !== 'caught' && s.y < EDGE_Y - 80 && s.tick < 6000) { said.push(say(s, true)); const q = said[Math.max(0, said.length - 60)]; step(s, { aim: q?.arrow ? q.arrow * .8 : 0, jump: false }); if (s.events.some(e => e.type === 'crash')) crashes++; }
  assert.equal(crashes, 0); assert.ok(Math.abs(s.x) < 200, `x ${s.x}`);
});

test('every course has forty stars, beers on bar days, and none of either past the finish', () => {
  for (const d of DAYS) { const c = courseFor(d), all = c.things.filter(o => o.kind === 'star'); assert.equal(all.filter(o => !o.mug).length, STARS, `day ${d}`); assert.equal(c.stars, STARS); assert.equal(c.beers > 0, c.today.includes('bar'), `day ${d}: ${c.beers} beers`); assert.ok(all.every(o => o.y < FINISH)); }
});
test('the photo rules: only what the run qualified for, new before old, the finest feat or else the most common', async () => {
  const { pick, qualified, ENDINGS } = await import('../js/endings.js'), course = { stars: 40, beers: 12 }, no = () => .999, have = (...skip) => Object.fromEntries(ENDINGS.filter(e => !skip.includes(e.id)).map(e => [e.id, {}]));
  const best = { by: 'flash', finished: true, stars: 40, beers: 12, course, clean: true, hot: true }, ids = (s, a) => qualified(s, a, no).map(e => e.id);
  // only what she did
  assert.deepEqual(ids({ by: 'flash', felled: 'snow', stars: 39, beers: 5, course }), ['snow']); assert.deepEqual(ids({ by: 'flash', felled: 'snow', stars: 0, beers: 0, course: { stars: 40, beers: 0 } }), ['snow']);
  assert.deepEqual(ids({ ...best, felled: 'snow' }), ['snow', 'chic', 'onfire', 'podium', 'cereal', 'apresski', 'superstar']);
  // several new ones: the finest feat first, one run at a time, then the common one
  const album = { party: {}, falsestart: {} }, order = []; for (let i = 0; i < 7; i++) { const e = pick({ ...best, felled: 'snow' }, album, '', no); album[e.id] = {}; order.push(e.id); } assert.deepEqual(order, ['superstar', 'cereal', 'apresski', 'podium', 'onfire', 'chic', 'snow']);
  assert.equal(pick({ by: 'flash' }, {}).id, 'plain');
  // never an old one while there is a new one, whatever luck says
  for (const id of ['moose', 'podium', 'superstar', 'chic', 'apresski', 'cereal', 'onfire']) for (let i = 0; i < 200; i++) assert.equal(pick(best, have(id, 'party'), 'plain').id, id);
  // nothing new, but a feat: the finest one again, even twice in a row
  for (let i = 0; i < 300; i++) { assert.equal(pick(best, have(), 'superstar').id, 'superstar'); assert.equal(pick({ ...best, stars: 39, beers: 7, clean: false }, have(), 'podium').id, 'podium'); assert.equal(pick({ ...best, felled: 'snow' }, have('snow', 'party')).id, 'snow'); }
  // nothing new and no feat: one of those the run qualified for, and not the same as last time
  for (let i = 0; i < 500; i++) { const e = pick({ by: 'gap', felled: 'snow' }, have(), 'bats'); assert.ok(['gap', 'any'].includes(e.cause)); assert.notEqual(e.id, 'bats'); }
});
test('luck grows with the album, from impossible to certain', async () => {
  const { pick, luck, qualified, FEATS, ENDINGS } = await import('../js/endings.js'), rest = ENDINGS.filter(e => e.cause !== 'any' && e.id !== 'party' && !e.stunt), lucky = ENDINGS.filter(e => e.cause === 'any');
  assert.equal(lucky.length, 4); const album = {}; let before = -1; assert.equal(luck(album), 0);
  for (let i = 0; i < 2000; i++) assert.ok(qualified({ by: 'flash' }, {}).every(e => e.cause === 'slope'));
  for (const e of rest) { assert.ok(luck(album) > before); before = luck(album); album[e.id] = {}; } assert.equal(luck(album), 1);
  // only the lucky ones and the last one missing: every run brings a new one, however it ends
  for (const by of ['gap', 'flash', 'chaser']) { const a = { ...album }, got = []; for (let i = 0; i < 5; i++) { const e = pick({ by }, a); a[e.id] = {}; got.push(e.id); } assert.deepEqual(got.slice(0, 4).sort(), lucky.map(e => e.id).sort()); assert.equal(got[4], 'party'); }
  assert.ok(luck(Object.fromEntries(ENDINGS.map(e => [e.id, {}]))) < .03);
  // a new common one still goes before a lucky one, and a feat before both
  delete album.moose; for (let i = 0; i < 300; i++) assert.equal(pick({ by: 'flash' }, album).id, 'moose'); delete album.podium; assert.equal(pick({ by: 'flash', finished: true }, album).id, 'podium');
});
test('the last photo waits for every single other one', async () => {
  const { pick, ENDINGS } = await import('../js/endings.js');
  for (const e of ENDINGS) if (e.id !== 'party' && !e.stunt) { const all = Object.fromEntries(ENDINGS.filter(q => q !== e && q.id !== 'party' && !q.stunt).map(q => [q.id, {}])); for (let i = 0; i < 50; i++) assert.notEqual(pick({ by: 'flash', finished: true }, all).id, 'party', `without ${e.id}`); all[e.id] = {}; assert.equal(pick({ by: 'gap' }, all).id, 'party'); }
});

test('caught at any moment after hitting a tree, she is photographed as the snowwoman', () => {
  for (let wait = 1; wait < 80; wait += 3) { const o = { kind: 'tree', x: 0, y: 60, s: .8, r: 9, tall: 44 }, s = create({ things: [o], ramps: [], gaps: [], lurkers: [] }); let n = 0;
    while (s.mode !== 'caught' && s.tick < 300) { if (s.mode === 'crash' && ++n === wait) s.chaser = s.y + 50; step(s, { aim: 0 }); }
    assert.equal(s.mode, 'caught'); assert.equal(s.felled, 'snow'); assert.ok(s.snowed, `after ${wait} ticks`); assert.deepEqual(s.shed, [o]); }
});

test('a run without a fall, a long time at x5 and a crash at full speed are all noticed', () => {
  const day = [1, 2, 3, 4, 5, 6].map(d => bot(courseFor(d))); assert.ok(day.every(s => s.clean && !s.fast)); assert.ok(day.some(s => s.hot));
  const run = (tree, from) => { const s = create({ things: [{ kind: 'tree', x: 0, y: tree, s: .8, r: 9, tall: 44 }], ramps: [], gaps: [], lurkers: [] }); s.y = s.py = from; s.sp = speedAt(from); while (!s.crashes) { s.chaser = s.y - 700; step(s, { aim: 0 }); } return s; };
  assert.equal(run(12000, 11000).fast, true); assert.equal(run(5000, 4000).fast, false); const s = run(FINISH - 300, FINISH - 900); while (!s.finished) { s.chaser = s.y - 700; step(s, { aim: 0 }); } assert.equal(s.clean, false);
  const t = create({ things: [], ramps: [], gaps: [], lurkers: [] }); t.combo = 16; for (let i = 0; i < 60 * 16; i++) { t.comboT = 4; t.chaser = t.y - 700; if (i === 600) t.combo = 3; if (i === 610) t.combo = 16; step(t, { aim: 0 }); } assert.equal(t.hot, false, 'a break starts it over');
});
test('the ticket waits for the ordinary photos of the same crash', async () => {
  const { pick } = await import('../js/endings.js'); assert.equal(pick({ by: 'flash', felled: 'snow', fast: true }, {}, '', () => .9).id, 'snow'); assert.equal(pick({ by: 'flash', felled: 'snow', fast: true }, { snow: {} }, '', () => .9).id, 'ticket');
});
test('him: every text fits, and he shares poses and album with her', async () => {
  const { HIS, tell, setWho } = await import('../js/who.js'), { default: Skier } = await import('../js/skier.js'), { ENDINGS } = await import('../js/endings.js'), { readFileSync } = await import('node:fs');
  const all = ENDINGS.flatMap(e => [e.name, e.hint, ...(e.heads || [])]), src = readFileSync(new URL('../js/share.js', import.meta.url), 'utf8') + readFileSync(new URL('../js/endings.js', import.meta.url), 'utf8');
  for (const k in HIS) assert.ok(src.includes(k.replace(/'/g, "\\'")), `nobody says "${k}" any more`);
  const others = ['She was filming herself.', 'She raised him better than this']; // about the influencer and his mum
  setWho('him'); for (const t of all) if (!others.includes(t)) assert.ok(!/\b(she|her|hers|girl|woman|snowwoman|blonde|queen|bikini)\b/i.test(tell(t)), tell(t));
  for (const k in Skier.POSES) for (const o of [{}, { small: true }]) assert.ok(!/NaN|undefined/.test(Skier.toSVG(Skier.POSES[k], o)), k); const him = Skier.toSVG(Skier.POSES.glide); setWho('her'); assert.notEqual(Skier.toSVG(Skier.POSES.glide), him); assert.equal(tell('Cover girl'), 'Cover girl'); assert.equal(Skier.toSVG(Skier.POSES.glide, { who: 'him' }), him);
});
test('every photo is explained in the album', async () => {
  const { howTo } = await import('../js/guide.js'), { ENDINGS } = await import('../js/endings.js'); for (const e of ENDINGS) for (const a of [{}, { [e.id]: {} }]) { const t = howTo(e, a, 5); assert.ok(t.length && t.every(q => typeof q === 'string' && q.length > 8 && !/undefined|NaN/.test(q)), `${e.id}: ${t}`); }
});
test('children on skis can be hopped, and there is always a gap in the snake', async () => {
  const { HAZARDS } = await import('../js/hazards.js'); for (let t = 1; t < 3; t += .1) { const p = HAZARDS.school.parts({ x: 0, y: 0, side: 1 }, t).filter(m => Math.abs(m.x) < 120); assert.ok(p.every(m => m.i === 0 || m.tall < 32)); for (let i = 1; i < p.length; i++) assert.ok(Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y) > 38); }
});
test('a live stream: in the picture the run is over, even in the air; behind the camera it is not', async () => {
  const { HAZARDS, filmed, VIEW } = await import('../js/hazards.js'), { pick } = await import('../js/endings.js');
  const h = { x: 0, y: 5000, side: 1, len: 360, kind: 'influencer' }, all = t => HAZARDS.influencer.parts(h, t).filter(m => m.tip);
  assert.deepEqual(all(2.3), all(2.3)); // the same every time, for the ghosts to come
  for (let t = 0; t < 8; t += .1) for (const m of all(t)) { assert.ok(filmed(m, m.x, m.y), 'she films herself'); const back = q => [m.tip.x + Math.cos(m.a) * q, m.tip.y + Math.sin(m.a) * q * .5]; assert.ok(!filmed(m, ...back(20)) && !filmed(m, ...back(-VIEW.long - 5)) && filmed(m, ...back(-VIEW.long + 5))); }
  for (let t = 0; t < 8; t += 1 / 60) { const a = all(t), b = all(t + 1 / 60); a.forEach((m, i) => assert.ok(Math.abs(m.a - b[i].a) < .05, 'no sudden swings')); }
  for (const mode of ['ski', 'air']) {
    const course = { ...courseFor(3), things: [], gaps: [], ramps: [], lurkers: [], hazards: [h] }, s = create(course); Object.assign(s, { y: 5000, chaser: 4500, mode, airT: 9, airH: 80, sp: 0, vx: 0, vy: 0 }); s.haz[0] = 1;
    const m = all(1 + 1 / 60)[0]; s.x = m.tip.x - Math.cos(m.a) * 150; s.y = m.tip.y - Math.sin(m.a) * 75; step(s, { aim: 0, jump: false }); assert.equal(s.by, 'live', mode); assert.equal(pick(s, {}, '', () => .999).cause, 'live');
  }
});
test('finger down is crouching at full speed, finger up is standing and slower, and a jump costs no speed', () => {
  const empty = { ...courseFor(3), things: [], ramps: [], gaps: [], hazards: [], lurkers: [] }, run = hold => { const s = create(empty); for (let i = 0; i < 240; i++) step(s, { aim: 0, hold }); return s; };
  const down = run(true), up = run(false), bot = run(undefined);
  assert.ok(down.tuck > .99 && up.tuck < .01); assert.ok(up.sp < down.sp * .87 && up.sp > down.sp * .8); assert.equal(bot.y, down.y);
  const before = down.sp; step(down, { aim: 0, hold: false, jump: true }); assert.equal(down.mode, 'air'); assert.ok(down.sp > before * .99);
  while (down.mode === 'air') step(down, { aim: 0, hold: false }); assert.ok(down.rest > 0 && down.tuck > .5); for (let i = 0; i < 60; i++) step(down, { aim: 0, hold: false }); assert.ok(down.tuck < .01);
});
