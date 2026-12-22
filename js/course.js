// Today's mountain. The route is laid first and everything else is placed around it, then a bot skis it before you do.
import { FINISH, AIR, POP, hopLength, speedAt, create, step } from './sim.js';

export const END = FINISH + 15000;
function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hash(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }

export function generate(day, salt = 0) {
  const rand = rng(hash(`skiparazzi/${day}/${salt}`)), R = (a, b) => a + (b - a) * rand(), pick = a => a[Math.floor(rand() * a.length)];
  const ramps = [], gaps = [], lurkers = [], things = [], zones = [], straights = [], keep = [];

  // 1. what happens where
  let y = 900, last = '', since = 0;
  while (y < END - 1500) {
    const hard = Math.min(1, y / FINISH);
    let kind; do kind = since > 2 && y > 1600 && last !== 'lurk' ? 'lurk' : pick(['ramp', 'ramp', 'gap', 'gap', 'lurk', 'lurk', 'forest', 'rocks', 'stars']); while (kind === last || (kind === 'gap' && y < 2200) || (kind === 'lurk' && y < 1600));
    last = kind; since = kind === 'lurk' ? 0 : since + 1; let len = 0;
    if (kind === 'ramp') { len = 150 + speedAt(y) * POP + 160; straights.push([y, y + len]); ramps.push({ y: y + 150 }); }
    if (kind === 'gap') { const w = hopLength(y) * R(.42, .56 + .04 * hard); len = 190 + w + 210; straights.push([y, y + len]); gaps.push({ y: y + 190, len: w, wob: R(0, 9) }); keep.push([y + 10, y + len]); }
    if (kind === 'lurk') { len = 560; const aim = R(.5, Math.min(1.02, 455 / speedAt(y))); lurkers.push({ y: y + 420, aim, early: Math.min(60, 415 - speedAt(y) * aim), side: rand() < .5 ? -1 : 1, off: R(68, 112), id: lurkers.length }); }
    if (kind === 'forest' || kind === 'rocks') { len = R(550, 850); zones.push({ kind, a: y, b: y + len }); }
    if (kind === 'stars') { len = 460; zones.push({ kind, a: y, b: y + len, amp: R(-38, 38) }); }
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
  const path = py => { while (k > 0 && knots[k][0] > py) k--; while (k < knots.length - 2 && knots[k + 1][0] < py) k++; const [a, ax] = knots[k], [b, bx] = knots[k + 1], t = Math.min(1, Math.max(0, (py - a) / (b - a))); return ax + (bx - ax) * (1 - Math.cos(t * Math.PI)) / 2; };

  // 3. place things, never on the route and never where a jump can land
  for (const r of ramps) r.x = path(r.y);
  for (const g of gaps) g.x = path(g.y);
  const spot = [];
  const free = (x, yy, r, clear) => {
    if (yy < 520 || Math.abs(x) > 318 || (yy > FINISH - 160 && yy < FINISH + 260)) return false;
    if (Math.abs(x - path(yy)) < clear + r) return false;
    for (const [a, b] of keep) if (yy > a && yy < b) return false;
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
    if (free(l.x, l.y, 10, 40)) { tree(l.x, l.y, { s: .92, lurker: l.id }); l.ok = true; }
  }
  for (const r of ramps) { // trees to fly over, for those who take the ramp
    const v = speedAt(r.y) * AIR; for (let i = 0; i < 4; i++) tree(r.x + (i - 1.5) * 44 + R(-8, 8), r.y + v * R(.36, .5), { s: R(.55, .7) });
    for (let i = 0; i < 6; i++) things.push({ kind: 'star', x: r.x, y: r.y + v * (.2 + i * .11), lift: 1 });
  }
  for (const z of zones) {
    const n = z.kind === 'stars' ? 9 : Math.round((z.b - z.a) / (z.kind === 'forest' ? 17 : 34));
    for (let i = 0; i < n; i++) {
      if (z.kind === 'stars') { const yy = z.a + i * 50; things.push({ kind: 'star', x: path(yy) + Math.sin(i / 8 * Math.PI) * z.amp, y: yy }); continue; }
      const yy = R(z.a, z.b), x = z.kind === 'rocks' ? path(yy) + R(-150, 150) : R(-315, 315), clear = z.kind === 'forest' ? 40 : 25;
      if (free(x, yy, 12, clear)) z.kind === 'forest' ? tree(x, yy) : rock(x, yy);
    }
  }
  for (let yy = 520; yy < END; yy += 1000 / (15 + 13 * Math.min(1, yy / FINISH))) {
    const x = R(-315, 315), q = yy + R(-20, 20); if (free(x, q, 12, 46 - 9 * Math.min(1, yy / FINISH))) rand() < .8 ? tree(x, q) : rock(x, q);
  }
  for (let i = 0; i < 5; i++) things.push({ kind: 'star', x: path(260 + i * 50), y: 260 + i * 50 });
  things.sort((a, b) => a.y - b.y);
  return { day, salt, things, ramps, gaps, lurkers: lurkers.filter(l => l.ok), path, theme: Math.floor(rand() * 4) };
}

// Skis the safe route, hops the crevasses and jumps when a paparazzo pops out. Returns the state at the finish, or at the first crash.
export function bot(course) {
  const s = create(course), aim = { aim: 0, jump: false };
  while (s.y < FINISH + 3000 && s.mode !== 'caught' && !s.crashes && s.tick < 12000) {
    const ahead = 62, dx = course.path(s.y + ahead) - s.x, g = course.gaps[s.nextGap];
    aim.aim = Math.max(-1, Math.min(1, Math.atan2(dx, ahead) / 1.15));
    aim.jump = s.mode === 'ski' && ((!!g && g.y - s.y < 9 && g.y - s.y > -8) || (!!s.lurker && s.lurker.t > s.lurker.d - .3 && s.lurker.t < s.lurker.d));
    step(s, aim);
  }
  return s;
}
export function courseFor(day) {
  for (let salt = 0; salt < 40; salt++) { const c = generate(day, salt); const s = bot(c); if (!s.crashes && s.finished) return c; }
  return generate(day, 0);
}
