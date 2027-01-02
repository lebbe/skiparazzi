// Today's mountain. The route is laid first and everything else is placed around it, then a bot skis it before you do.
import { SALTS } from './salts.js';
import { HAZARDS, hazardsFor } from './hazards.js';
import { FINISH, untilFlash, AIR, POP, hopLength, speedAt, create, step } from './sim.js';
import { sin, cos, atan2 } from './exact.js';

export const END = FINISH + 15000, STARS = 40; // every course has this many stars, all of them before the finish
function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hash(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

export function generate(day, salt = 0) {
  // the old name of the game: change this word and every course changes
  const rand = rng(hash(`skiparazzi/${day}/${salt}`)), R = (a, b) => a + (b - a) * rand(), pick = a => a[Math.floor(rand() * a.length)];
  const today = hazardsFor(day), ramps = [], gaps = [], lurkers = [], hazards = [], yards = [], things = [], zones = [], straights = [], keep = [];

  // 1. what happens where
  let y = 900, last = '', since = 0, sinceHaz = 1, turn = 0;
  while (y < END - 1500) {
    const hard = Math.min(1, y / FINISH);
    let kind; do kind = since > 2 && y > 1600 && last !== 'lurk' && last !== 'disguise' ? 'lurk' : sinceHaz > 1 && !HAZARDS[last] && !(last === 'lurk' && today[turn % today.length] === 'disguise') ? today[turn++ % today.length] : pick(['ramp', 'ramp', 'gap', 'gap', 'lurk', 'lurk', 'forest', 'rocks', 'stars']); while (kind === last || (kind === 'lurk' && last === 'disguise') || (kind === 'gap' && y < 2200) || (kind === 'lurk' && y < 1600));
    if (kind === 'stars' && y > FINISH - 700) kind = 'forest';
    last = kind; since = kind === 'lurk' || kind === 'disguise' ? 0 : since + 1; sinceHaz = HAZARDS[kind] ? 0 : sinceHaz + 1; let len = 0;
    if (kind === 'ramp') { len = 150 + speedAt(y) * POP + 160; straights.push([y, y + len]); ramps.push({ y: y + 150 }); }
    if (kind === 'gap') { const w = hopLength(y) * R(.42, .56 + .04 * hard); len = 190 + w + 210; straights.push([y, y + len]); gaps.push({ y: y + 190, len: w, wob: R(0, 9) }); keep.push([y + 10, y + len]); }
    if (HAZARDS[kind] && kind !== 'disguise') { const H = HAZARDS[kind]; len = H.len; hazards.push({ kind, y: y + (H.near ? 90 : 30), len: H.len - 60, side: rand() < .5 ? -1 : 1 }); if (H.yard) yards.push([y - 20, y + len + 60, H.yard]); if (kind === 'bar') straights.push([y, y + 1]); }
    if (kind === 'lurk' || kind === 'disguise') { len = 560; const aim = R(.5, Math.min(1.02, 455 / speedAt(y))); lurkers.push({ y: y + 420, aim, early: Math.min(60, 415 - speedAt(y) * aim), side: rand() < .5 ? -1 : 1, off: kind === 'disguise' ? R(48, 80) : R(68, 112), disguise: kind === 'disguise' ? 1 + Math.floor(rand() * 2) : 0, id: lurkers.length }); }
    if (kind === 'forest' || kind === 'rocks') { len = R(550, 850); zones.push({ kind, a: y, b: y + len }); }
    if (kind === 'stars') { len = 460; zones.push({ kind, a: y, b: y + len, amp: R(-26, 26) }); }
    y += len + R(150, 380) * (1.25 - hard * .5);
  }

  // 2. a route a person can ski: gentle bends, dead straight through jumps
  const knots = [[-400, 0], [420, 0]]; let si = 0;
  while (knots.at(-1)[0] < END) {
    const [ky, kx] = knots.at(-1), st = straights[si], dy = R(300, 480);
    if (st && ky + dy > st[0] - 120) {
      const ny = Math.max(st[0], ky + 40), nx = Math.max(-150, Math.min(150, kx + R(-.3, .3) * (ny - ky))); knots.push([ny, nx], [st[1], nx]); si++; continue;
    }
    knots.push([ky + dy, Math.max(-205, Math.min(205, kx + R(-.4, .4) * dy))]);
  }
  let k = 0;
  const waves = zones.filter(z => z.kind === 'stars'), wave = py => { for (const z of waves) if (py > z.a && py < z.a + 400) return sin((py - z.a) / 400 * Math.PI) * z.amp; return 0; };
  const path = py => { while (k > 0 && knots[k][0] > py) k--; while (k < knots.length - 2 && knots[k + 1][0] < py) k++; const [a, ax] = knots[k], [b, bx] = knots[k + 1], t = Math.min(1, Math.max(0, (py - a) / (b - a))); return ax + (bx - ax) * (1 - cos(t * Math.PI)) / 2 + wave(py); };

  // 3. place things, never on the route and never where a jump can land
  for (const r of ramps) r.x = path(r.y);
  for (const g of gaps) g.x = path(g.y);
  const spot = [];
  const free = (x, yy, r, clear) => {
    if (yy < 520 || Math.abs(x) > 318 || (yy > FINISH - 160 && yy < FINISH + 260)) return false;
    if (Math.abs(x - path(yy)) < clear + r) return false;
    for (const [a, b] of keep) if (yy > a && yy < b) return false;
    for (const [a, b, w] of yards) if (yy > a && yy < b && Math.abs(x - path(yy)) < w) return false;
    for (const l of lurkers) if (l.ok && yy > l.y - 30 && yy < l.y + 130 && Math.abs(x - l.x) < 78) return false; // he must be seen
    for (const q of ramps) {
      const d = yy - q.y, reach = speedAt(q.y) * POP + 130;
      if (d > -170 && d < reach && Math.abs(x - q.x) < 62 + Math.max(0, d) * .5) return false;
    }
    for (let i = spot.length - 1; i >= 0; i--) { const o = spot[i]; if (Math.abs(o.y - yy) < 34 && Math.abs(o.x - x) < 40) return false; }
    return true;
  };
  const tree = (x, yy, extra = {}) => { const s = extra.s || R(.6, .95), o = { kind: 'tree', x, y: yy, s, r: 9 * s + 2, tall: 44, look: Math.floor(rand() * 3), ...extra }; things.push(o); spot.push(o); return o; };
  const rock = (x, yy) => { const s = R(.75, 1.2), o = { kind: rand() < .7 ? 'rock' : 'stump', x, y: yy, s, r: 13 * s, tall: 11, look: Math.floor(rand() * 3) }; things.push(o); spot.push(o); };

  for (const l of lurkers) {
    l.x = path(l.y) + l.side * l.off; if (Math.abs(l.x) > 270) l.x = path(l.y) - l.side * l.off;
    if (l.disguise) { l.ok = Math.abs(l.x) < 280; continue; }
    if (free(l.x, l.y, 10, 40)) { tree(l.x, l.y, { s: .92, lurker: l.id }); l.ok = true; }
  }
  for (const r of ramps) { // trees to fly over, for those who take the ramp
    const v = speedAt(r.y) * AIR; for (let i = 0; i < 4; i++) tree(r.x + (i - 1.5) * 44 + R(-8, 8), r.y + v * R(.36, .5), { s: R(.55, .7) });
  }
  for (const h of hazards) {
    h.x = path(h.y + (HAZARDS[h.kind].near ? 40 : h.len / 2));
    if (h.kind === 'bar') { // tables, barrels and a brass band, with a way through
      keep.push([h.y - 30, h.y + h.len + 40]);
      for (let r = 0; r < 6; r++) { const yy = h.y + 34 + r * 72, px = path(yy); let xx = -262 + (r % 2) * 38;
        while (xx < 275) { if (Math.abs(xx - px) > 52) { const q = rand(), kind = q < .56 ? 'table' : q < .8 ? 'barrel' : 'tuba'; things.push({ kind, bar: 1, x: xx, y: yy + R(-9, 9), s: 1, r: kind === 'table' ? 25 : 13, tall: kind === 'tuba' ? 44 : 13, look: Math.floor(rand() * 4) }); } xx += R(84, 118); }
        if (h.y + h.len < FINISH) things.push({ kind: 'star', mug: 1, x: px, y: yy }); }
    }
    const side = (kind, yy, d, r, tall) => { const x = Math.max(-278, Math.min(278, path(yy) + d * 185)); things.push({ kind, haz: h.kind, x, y: yy, s: 1, r, tall, side: d, look: Math.floor(rand() * 4) }); };
    if (h.kind === 'sauna') { h.side = h.x > 0 ? -1 : 1; side('hut', h.y + 50, -h.side, 27, 90); side('hole', h.y + 190, h.side, 30, 3); }
    if (h.kind === 'snowball') for (const d of [-1, 1]) side('fort', h.y + 215, d, 27, 34);
    if (h.kind === 'cannon') { h.cx = Math.max(-275, Math.min(275, path(h.y + 200) + h.side * 165)); things.push({ kind: 'cannon', x: h.cx, y: h.y + 200, s: 1, r: 26, tall: 60, side: h.side }); for (let i = 0; i < 9; i++) { const yy = h.y + 70 + i * 44, xx = path(yy) - h.side * R(66, 118); if (Math.abs(xx) < 300) tree(xx, yy, { s: R(.55, .75) }); } keep.push([h.y, h.y + h.len]); }
  }
  for (const z of zones) {
    if (z.kind === 'stars') continue;
    const n = Math.round((z.b - z.a) / (z.kind === 'forest' ? 17 : 34));
    for (let i = 0; i < n; i++) {
      const yy = R(z.a, z.b), x = z.kind === 'rocks' ? path(yy) + R(-150, 150) : R(-315, 315), clear = z.kind === 'forest' ? 40 : 25;
      if (free(x, yy, 12, clear)) z.kind === 'forest' ? tree(x, yy) : rock(x, yy);
    }
  }
  for (let yy = 520; yy < END; yy += 1000 / (15 + 13 * Math.min(1, yy / FINISH))) {
    const x = R(-315, 315), q = yy + R(-20, 20); if (free(x, q, 12, 46 - 9 * Math.min(1, yy / FINISH))) rand() < .8 ? tree(x, q) : rock(x, q);
  }
  // Stars lie along the route, in rows: a welcome, the open rows, then over ramps and through woods until there are enough
  const row = (a, n) => Array.from({ length: n }, (_, i) => ({ kind: 'star', x: path(a + i * 50), y: a + i * 50 })), more = [];
  for (const r of ramps) { const v = speedAt(r.y) * AIR; more.push(Array.from({ length: 6 }, (_, i) => ({ kind: 'star', x: r.x, y: r.y + v * (.2 + i * .11), lift: 1 }))); }
  for (const z of zones) if (z.kind !== 'stars') more.push(row(z.a + 100, 5));
  for (let i = more.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [more[i], more[j]] = [more[j], more[i]]; }
  let left = STARS; for (const g of [row(260, 5), ...waves.map(z => row(z.a, 9)), ...more]) if (g.at(-1).y < FINISH - 100) { things.push(...g.slice(0, left)); left = Math.max(0, left - g.length); }
  things.sort((a, b) => a.y - b.y);
  return { day, salt, stars: STARS - left, beers: things.filter(o => o.mug).length, things, ramps, gaps, hazards, today, lurkers: lurkers.filter(l => l.ok), path, theme: Math.floor(rand() * 4) };
}

// The test skier. On open snow it follows the safe route, hops crevasses and times the photographers.
// Among moving things it looks a second ahead, tries a few ways through and takes the best.
const quiet = { length: 0, push() {} }, TRIES = [0, -.35, .35, -.75, .75, -1.2, 1.2];
function habit(s, out) {
  const ahead = 62, dx = s.course.path(s.y + ahead) - s.x, g = s.course.gaps[s.nextGap];
  out.aim = Math.max(-1, Math.min(1, atan2(dx, ahead) / 1.15));
  out.jump = s.mode === 'ski' && ((!!g && g.y - s.y < 9 && g.y - s.y > -8) || untilFlash(s) < .3); return out;
}
function copy(s) { const q = { ...s, events: [], trail: quiet, shed: [], did: {}, sums: {}, haz: { ...s.haz } }; if (s.dog) q.dog = { ...s.dog }; if (s.lurker) q.lurker = { ...s.lurker }; return q; }
function busy(s) { for (let k = s.nextHaz; k < s.course.hazards.length; k++) { const h = s.course.hazards[k]; if (h.y > s.y + 460) return false; if ((HAZARDS[h.kind].parts || h.kind === 'cannon') && s.y < h.y + h.len + 120) return true; } return false; }
function plan(s) {
  let best = null, bestCost = 1e9; const out = { aim: 0, jump: false };
  for (const hop of [false, true]) for (const off of TRIES) {
    if (hop && (off || s.mode !== 'ski')) continue;
    const q = copy(s); let bad = 0;
    for (let i = 0; i < 66 && !bad; i++) { habit(q, out); if (i < 20) { out.aim = Math.max(-1, Math.min(1, out.aim + off)); if (hop && i === 0) out.jump = true; } step(q, out); if (q.crashes || q.mode === 'caught') bad = 1000 - i * 5; }
    const cost = bad + Math.abs(off) * 12 + (hop ? 9 : 0) + Math.abs(q.x - s.course.path(q.y)) * .25; if (cost < bestCost) { bestCost = cost; best = { off, hop }; }
  }
  return best;
}
export function bot(course) {
  const s = create(course), out = { aim: 0, jump: false }; let way = null;
  while (s.y < FINISH + 3000 && s.mode !== 'caught' && !s.crashes && s.tick < 12000) {
    let hop = false; if (busy(s)) { if (s.tick % 6 === 0 || !way) { way = plan(s); hop = way.hop; } } else way = null;
    habit(s, out); if (way) { out.aim = Math.max(-1, Math.min(1, out.aim + way.off)); out.jump ||= hop; } step(s, out);
  }
  return s;
}
export function findSalt(day) { for (let salt = 0; salt < 36; salt++) { const c = generate(day, salt); if (c.stars < STARS) continue; const s = bot(c); if (!s.crashes && s.finished && s.stars === c.stars && s.beers === c.beers) return salt; } return -1; }
// The safe draw is looked up. Past the end of the table the phone works it out itself.
export const courseFor = day => generate(day, SALTS[day - 1] ? parseInt(SALTS[day - 1], 36) : Math.max(0, findSalt(day)));
