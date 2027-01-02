// The rules. No drawing and no clock here: step() advances exactly 1/60 s, so a run is the same on every phone.
import { HAZARDS, WIND, blowing, filmed } from './hazards.js';
import { restart } from './tutorial.js';
import { sin, cos, hypot } from './exact.js';

export const DT = 1 / 60, FINISH = 20000, EDGE = 300;
export const HOP = .66, REST = .25, AIR = 1.15, POP = 1.35;
export const STAND = .84; // standing up, the wind takes some of the speed. Crouching gives the full speed, and that is what the courses are tested with
export const CRASH = 1.35, COVER = .42; // seconds on the ground, and when the snow comes down
export const HEAT = 15; // seconds in a row at x5 to be on fire
export const SPEEDING = 10000; // from here on, crashing at full speed is a matter for the police
export const START_LEAD = 620, MAX_LEAD = 760;
// range: how close she must be when he shoots. warn: the least warning she gets, in seconds. gap: seconds between flashes.
// How early he pops out differs from one to the next (o.aim), so jumping on sight is not always enough.
export const LURK = { range: 180, warn: .5, gap: 1.4 };

export const speedAt = y => y < 0 ? 200 : 295 + 200 * Math.min(1, Math.max(0, y) / FINISH) - 60 * Math.max(0, 1 - Math.max(0, y) / 3000); // the first 300 m are kinder
export const hopLength = y => speedAt(y) * HOP;

export function create(course) {
  return {
    course: { hazards: [], ...course }, tick: 0, time: 0, mode: 'ski', x: 0, y: 0, z: 0, px: 0, py: 0, pz: 0, vx: 0, vy: 0, sp: 150, steer: 0, sway: 0, tuck: 0, still: 1, low: 0, // tuck: 0 standing, 1 crouching. still: seconds straight ahead. low: 1 in the racing crouch, which she leaves as soon as she turns
    at: 0, airT: 0, airH: 0, rest: 0, want: 0, hold: 0, safe: 0, crashY: 0, crashX: 0,
    chaser: -START_LEAD, over: 0, finished: false, score: 0, combo: 0, comboT: 0, by: '', crashes: 0, hit: null, felled: '', did: {}, sums: {}, haz: {}, dog: null, wind: 0, flat: false, nextHaz: 0, shed: [], snowed: false, lastFlash: -9, lurker: null, stars: 0, beers: 0, heat: 0, hot: false, clean: false, fast: false,
    trail: [], events: [], next: 0, nextRamp: 0, nextGap: 0
  };
}
export const mult = s => Math.min(5, 1 + Math.floor(s.combo / 4));
export const lead = s => s.y - s.chaser;
// seconds until the ring closes, at her present speed
export const untilFlash = s => s.lurker && s.lurker.d === Infinity ? (s.lurker.at - s.y) / Math.max(40, cos(s.steer * 1.15) * s.sp) : 9;
export const metres = s => Math.max(0, Math.floor(s.y / 10));

function award(s, type, pts, label, stunt, name = label) {
  if (s.y < 0) return; // still learning
  const p = pts * mult(s); s.score += p; const t = s.sums[name] ||= { n: 0, pts: 0, all: 0 }; t.n++; t.pts += pts; t.all += p; s.combo++; s.comboT = 4; if (stunt) s.did[stunt] = (s.did[stunt] || 0) + 1;
  s.events.push({ type, pts: p, label, stunt, n: s.did[stunt], x: s.x, y: s.y, z: s.z });
}
function crash(s, type, past, hit = null, felled = 'snow') {
  s.fast = type === 'crash' && s.y >= SPEEDING && s.sp >= speedAt(s.y) * .9;
  s.mode = type === 'fall' ? 'fall' : 'crash'; s.hold = type === 'fall' ? 1.05 : CRASH; s.z = 0; s.hit = hit; s.felled = felled; s.flat = felled === 'groomer'; s.snowed = false; s.sp = 0; s.tuck = 0;
  s.crashY = past; s.crashX = s.x; s.combo = 0; s.crashes++; s.events.push({ type, x: s.x, y: s.y, z: 0 });
}
function launch(s, T, H) {
  const a = s.steer * 1.15, v = T > HOP ? Math.max(s.sp, speedAt(s.y) * .85) : s.sp;
  s.sp = v; s.vx = sin(a) * v; s.vy = s.y < 0 ? 200 : cos(a) * v; s.mode = 'air'; s.at = 0; s.airT = T; s.airH = H;
}

// If he comes while the snow is still on its way down from the tree, it lands at once: the photo is always the finished snowwoman.
function bury(s) { s.snowed = true; if (s.hit?.kind === 'tree') s.shed.push(s.hit); }
function caught(s, by) {
  if (s.mode === 'crash' && s.felled === 'snow' && !s.snowed) bury(s);
  s.by = by; s.lastMode = s.mode; s.mode = 'caught'; s.events.push({ type: 'caught', by, x: s.x, y: s.y, z: s.z }); return s;
}

// input: aim -1..1, jump (finger released), hold (finger down; left out means yes)
export function step(s, input) {
  s.events.length = 0; if (s.mode === 'caught') return s;
  s.tick++; s.time += DT; s.px = s.x; s.py = s.y; s.pz = s.z;
  const c = s.course, V = speedAt(s.y);
  if (s.safe > 0) s.safe -= DT; if (s.rest > 0) s.rest -= DT; s.want = input.jump ? .16 : s.want - DT;
  if (s.comboT > 0 && (s.comboT -= DT) <= 0) s.combo = 0;
  if (mult(s) < 5) s.heat = 0; else if ((s.heat += DT) >= HEAT && !s.hot) { s.hot = true; award(s, 'all', 500, 'ON FIRE!'); }

  if (s.mode === 'drag' || s.mode === 'lick') { // hooked by the lift and taken back up, or washed by a dog
    s.hold -= DT; s.steer *= .9; if (s.mode === 'drag') { s.y -= 165 * DT; s.x -= 60 * s.dragSide * DT; }
    if (s.hold <= 0) { s.mode = 'ski'; s.safe = 1; s.sp = V * .5; }
  } else if (s.mode === 'crash' || s.mode === 'fall') {
    s.hold -= DT; s.steer *= .9;
    if (s.mode === 'crash' && !s.flat && !s.snowed && CRASH - s.hold >= COVER) { bury(s); s.events.push({ type: 'cover', x: s.x, y: s.y }); }
    if (s.mode === 'crash') s.y += (s.crashY - s.y) * .06;
    if (s.hold <= 0 && s.mode === 'fall') return caught(s, 'gap');
    if (s.hold <= 0) { s.y = s.py = Math.max(s.y, s.crashY); if (s.snowed) s.events.push({ type: 'shake', x: s.x, y: s.y }); s.snowed = s.flat = false; if (s.felled === 'snow') s.felled = s.dog?.met ? 'dog' : ''; /* she forgets the tree, but not the dog */ s.mode = 'ski'; s.safe = 1.1; s.sp = V * .35;
      if (s.y < 0) { s.y = s.py = restart(s.y); s.x = s.px = s.steer = 0; s.next = s.nextHaz = s.nextGap = 0; s.haz = {}; s.trail.length = 0; s.safe = 0; s.felled = ''; s.events.push({ type: 'back' }); } }
  } else if (s.mode === 'air') {
    s.at += DT; s.x += s.vx * DT; s.y += s.vy * DT;
    const p = Math.min(1, s.at / s.airT); s.z = 4 * s.airH * p * (1 - p);
    if (p >= 1) {
      s.mode = 'ski'; s.z = 0; s.rest = REST; s.events.push({ type: 'land', x: s.x, y: s.y, big: s.airT > HOP });
      if (s.overGap) award(s, 'gap', 150, 'MIND THE GAP', 'gap');
      s.overGap = false;
    }
  } else {
    s.steer += (Math.max(-1, Math.min(1, input.aim)) - s.steer) * Math.min(1, DT * 10);
    const up = input.hold === false; s.tuck += ((up ? 0 : 1) - s.tuck) * Math.min(1, DT * (up ? 7 : 11));
    s.still = Math.abs(s.steer) > .2 ? 0 : s.still + DT; s.low += ((s.still > .5 ? 1 : 0) - s.low) * DT * (s.still > .5 ? 6 : 9);
    s.sp += (V * (up ? STAND : 1) * (1 - .4 * s.steer * s.steer) - s.sp) * DT * 2.4;
    const a = s.steer * 1.15; s.x += sin(a) * s.sp * DT; s.y += (s.y < 0 ? Math.min(200, s.sp * 1.7) : cos(a) * s.sp) * DT; /* an even pace while learning, so the countdown is even too */
  }
  const side = s.y < 0 ? 215 : EDGE; if (Math.abs(s.x) > side) { s.x = Math.sign(s.x) * side; s.sp *= .985; }
  s.sway += (s.steer - s.sway) * DT * 4;

  // ramps
  while (s.nextRamp < c.ramps.length && c.ramps[s.nextRamp].y < s.y - 60) s.nextRamp++;
  const r = c.ramps[s.nextRamp];
  if (s.mode === 'ski' && r && Math.abs(s.x - r.x) < 44) {
    if (s.py <= r.y && s.y > r.y) { launch(s, AIR, 86); award(s, 'ramp', 100, 'BIG AIR', 'ramp'); }
    else if (input.jump && r.y >= s.y && r.y - s.y < 55) { launch(s, POP, 112); award(s, 'pop', 200, 'PERFECT POP', 'pop'); }
  }
  if (s.mode === 'ski' && s.want > 0 && s.rest <= 0) { s.want = 0; launch(s, HOP, 32); s.events.push({ type: 'hop', x: s.x, y: s.y }); }

  // crevasses
  while (s.nextGap < c.gaps.length && c.gaps[s.nextGap].y + c.gaps[s.nextGap].len < s.y) s.nextGap++;
  const g = c.gaps[s.nextGap];
  if (g && s.y > g.y + (g.grace || 8) && s.y < g.y + g.len) {
    if (s.mode === 'air') s.overGap = true; else if (s.mode === 'ski') crash(s, 'fall', g.y + g.len + 30);
  }

  // whatever else is out here today
  if (s.wind > 0) s.wind -= DT;
  while (s.nextHaz < c.hazards.length && c.hazards[s.nextHaz].y + c.hazards[s.nextHaz].len + 300 < s.y) s.nextHaz++;
  for (let k = s.nextHaz; k < c.hazards.length && c.hazards[k].y < s.y + 700; k++) {
    const h = c.hazards[k], H = HAZARDS[h.kind];
    if (H.near && s.haz[k] === undefined) { if (h.y - s.y > H.near) continue; s.haz[k] = 0; s.events.push({ type: 'enter', kind: h.kind, x: h.x, y: h.y }); if (h.kind === 'dog') s.dog = { x: h.side * 330, y: h.y + 90, t: 0, done: 0, met: s.dog?.met }; }
    else if (H.near) s.haz[k] += DT;
    if (h.kind === 'cannon') { const u = s.y - h.y; if (u > WIND.a && u < WIND.b && blowing(s.time) && (s.mode === 'ski' || s.mode === 'air')) { s.x -= h.side * WIND.push * DT; if (s.wind <= 1.35) s.events.push({ type: 'gust', x: s.x, y: s.y }); s.wind = 1.8; } }
    if (!H.parts) continue;
    for (const m of H.parts(h, H.clock ? s.time : s.haz[k])) {
      const dx = Math.abs(m.x - s.x), dy = Math.abs(m.y - s.y);
      if ((s.mode === 'ski' || (s.mode === 'air' && s.z < m.tall)) && s.safe <= 0 && dx < m.r + 8 && dy < (m.deep || (m.r + 8) * .7)) {
        if (h.kind === 'hooks') { s.mode = 'drag'; s.hold = 1.1; s.z = 0; s.sp = 0; s.combo = 0; s.crashes++; s.dragSide = h.side; s.felled = 'hooks'; s.events.push({ type: 'hooked', x: s.x, y: s.y }); }
        else crash(s, 'crash', h.kind === 'groomer' ? s.y + 4 : s.y + 26, null, h.kind);
        break;
      }
      if (m.tip && s.safe <= 0 && (s.mode === 'ski' || s.mode === 'air') && filmed(m, s.x, s.y)) { s.felled = 'live'; s.live = `${k}_${m.i}`; return caught(s, 'live'); } // on the air: a jump does not help
      const id = `h${k}_${m.i}`; if (!s[id] && s.y > m.y && s.mode !== 'crash') { s[id] = 1; if (!m.part && dx < m.r + (H.pass || 40) && s.safe <= 0 && (s.mode === 'ski' || s.mode === 'air')) award(s, 'dodge', 100, H.call, h.kind); }
    }
  }
  if (s.dog && !s.dog.done) {
    const d = s.dog, ahead = s.y + 30, dx = s.x - d.x, dy = ahead - d.y, l = hypot(dx, dy) || 1, v = V * .92; d.t += DT; if (d.t < 4.5) { d.x += dx / l * v * DT; d.y += dy / l * v * DT; d.dir = Math.sign(dx) || 1; } else d.done = 1;
    if (hypot(s.x - d.x, s.y - d.y) < 34 && s.mode === 'ski') { d.done = 2; d.met = 1; s.mode = 'lick'; s.hold = .7; s.sp = 0; s.felled = 'dog'; s.dragSide = 0; s.chaser = Math.min(s.chaser, s.y - MAX_LEAD - 120); award(s, 'dog', 100, 'GOOD BOY! BIG LEAD!', 'dog'); }
  }

  // trees, rocks, stars
  while (s.next < c.things.length && c.things[s.next].y < s.y - 60) s.next++;
  for (let i = s.next; i < c.things.length && c.things[i].y < s.y + 40; i++) {
    const o = c.things[i], dx = Math.abs(o.x - s.x), dy = Math.abs(o.y - s.y);
    if (o.kind === 'star') {
      if (dx < 32 && dy < 24 && (s.mode === 'ski' || s.mode === 'air') && !s['s' + i]) { s['s' + i] = 1; award(s, 'star', o.mug ? 50 : 25, '', undefined, o.mug ? 'Beers' : 'Stars');
        if (o.mug) { if (++s.beers === c.beers) award(s, 'all', 500, 'ALL THE BEERS!'); } else if (++s.stars === c.stars) award(s, 'all', 1000, 'ALL THE STARS!'); }
      continue;
    }
    if (s.mode === 'ski' || (s.mode === 'air' && s.z < o.tall)) {
      if (s.safe <= 0 && dx < o.r + 8 && dy < (o.r + 8) * .62) { crash(s, 'crash', o.y + 18, o, o.bar ? 'bar' : o.haz || (s.wind > 0 || o.kind === 'cannon' ? 'cannon' : 'snow')); break; }
      if (s.safe <= 0 && s.py <= o.y && s.y > o.y && dx < o.r + 27) award(s, 'near', 50, 'CLOSE CALL', 'near');
    } else if (s.mode === 'air' && o.kind === 'table' && s.py <= o.y && s.y > o.y && dx < 42) award(s, 'over', 100, 'TABLE DANCE', 'table');
    else if (s.mode === 'air' && o.kind === 'tree' && s.py <= o.y && s.y > o.y && dx < 24) award(s, 'over', 75, 'TREE HOPPER', 'tree');
  }

  // paparazzi behind the trees: be in the air or out of reach when the flash goes, or the run is over
  if (!s.lurker) {
    for (const o of c.lurkers) if (o.y > s.y - 10 && o.y - s.y < V * o.aim + o.early && !s['l' + o.id] && s.time - s.lastFlash > LURK.gap && (s.mode === 'ski' || s.mode === 'air')) {
      s['l' + o.id] = 1; const at = Math.max(o.y - o.early, s.y + V * LURK.warn); if (at > o.y + 110) continue; // too late to warn her: he stays hidden
      s.lurker = { o, t: 0, d: Infinity, from: s.y, at, p: 0 }; s.events.push({ type: 'spot', x: o.x, y: o.y }); break;
    }
  } else {
    // The ring closes with the distance, not the clock. However fast or slow she comes, he shoots as she crosses the line `at`.
    const l = s.lurker, was = l.t; l.t += DT; l.p = Math.max(l.p, Math.min(1, (s.y - l.from) / (l.at - l.from)));
    if (l.d === Infinity && l.p >= 1) {
      l.d = l.t; const far = hypot(l.o.x - s.x, l.o.y - s.y); s.lastFlash = s.time; s.events.push({ type: 'flash', x: l.o.x, y: l.o.y, far });
      if (far < LURK.range) {
        if (s.mode === 'air') { award(s, 'blur', 250, 'BLURRED!', 'blur'); l.miss = true; }
        else if (s.mode !== 'fall') { if (l.o.disguise) s.felled = 'disguise'; return caught(s, 'flash'); }
      } else if (far < LURK.range + 70) award(s, 'far', 100, 'OUT OF RANGE', 'far');
    }
    if (l.miss && was < l.d + .12 && l.t >= l.d + .12) { s['p' + l.o.id] = 1; s.events.push({ type: 'pants', x: l.o.x, y: l.o.y }); }
    if (l.t > l.d + .7) s.lurker = null;
  }

  if (!s.finished && s.y >= FINISH) { s.finished = true; award(s, 'finish', 1000, 'FINISH!'); if (!s.crashes) { s.clean = true; award(s, 'all', 1000, 'NOT ONE FALL!'); } }
  if (s.finished) s.over += DT;
  if (s.py < 0 && s.y >= 0) s.crashes = 0; // what happened in the tutorial stays there

  if (s.y < 0) { s.chaser = s.y - START_LEAD; s.trail.push(s.x, s.y, s.z, s.steer); return s; } // he waits at the start line

  // the one who never gives up
  s.chaser += V * (.84 + s.over * .02) * DT;
  s.chaser = Math.max(s.chaser, s.y - MAX_LEAD - (s.felled === 'dog' && s.mode === 'lick' ? 120 : 0));
  s.score += (s.y - Math.max(0, s.py)) / 10;
  s.trail.push(s.x, s.y, s.z, s.steer);
  if (s.mode !== 'fall' && s.chaser >= s.y - 26) return caught(s, 'chaser');
  return s;
}
