// The rules. No drawing and no clock here: step() advances exactly 1/60 s, so a run is the same on every phone.
export const DT = 1 / 60, FINISH = 20000, EDGE = 300;
export const HOP = .72, AIR = 1.15, POP = 1.35, FLIP = .5;
export const START_LEAD = 620, MAX_LEAD = 760, PHOTO_COST = 120;
export const LURK = { reach: 215, lead: .95, flash: .5, gap: 2.5 };

export const speedAt = y => 235 + 145 * Math.min(1, Math.max(0, y) / FINISH);
export const hopLength = y => speedAt(y) * HOP;

export function create(course) {
  return {
    course, tick: 0, time: 0, mode: 'ski', x: 0, y: 0, z: 0, px: 0, py: 0, pz: 0, vx: 0, vy: 0, sp: 150, steer: 0, sway: 0,
    at: 0, airT: 0, airH: 0, flip: -1, flips: 0, hold: 0, safe: 0, crashY: 0, crashX: 0,
    chaser: -START_LEAD, over: 0, finished: false, score: 0, combo: 0, comboT: 0, photos: 0, crashes: 0, lastFlash: -9, lurker: null,
    trail: [], log: Array(10).fill(0), events: [], next: 0, nextRamp: 0, nextGap: 0
  };
}
export const mult = s => Math.min(5, 1 + Math.floor(s.combo / 4));
export const lead = s => s.y - s.chaser;
export const metres = s => Math.floor(s.y / 10);

const RANK = { clean: 0, style: 1, photo: 2, crash: 3 };
function mark(s, kind) { const i = Math.min(9, Math.floor(s.y / FINISH * 10)); if (!s.finished) s.log[i] = Math.max(s.log[i], RANK[kind]); }
function award(s, type, pts, label) {
  const p = pts * mult(s); s.score += p; s.combo++; s.comboT = 4;
  if (type !== 'star') mark(s, 'style');
  s.events.push({ type, pts: p, label, x: s.x, y: s.y, z: s.z });
}
function crash(s, type, past) {
  s.mode = type === 'fall' ? 'fall' : 'crash'; s.hold = type === 'fall' ? 1.05 : 1.15; s.z = 0; s.flip = -1; s.flips = 0; s.sp = 0;
  s.crashY = past; s.crashX = s.x; s.combo = 0; s.crashes++; mark(s, 'crash'); s.events.push({ type, x: s.x, y: s.y, z: 0 });
}
function launch(s, T, H) {
  const a = s.steer * 1.15, v = T > HOP ? Math.max(s.sp, speedAt(s.y) * .85) : s.sp;
  s.sp = v; s.vx = Math.sin(a) * v; s.vy = Math.cos(a) * v; s.mode = 'air'; s.at = 0; s.airT = T; s.airH = H; s.flip = -1; s.flips = 0;
}

// input: aim -1..1, jump (finger released), tap (short tap, a flip while airborne)
export function step(s, input) {
  s.events.length = 0; if (s.mode === 'caught') return s;
  s.tick++; s.time += DT; s.px = s.x; s.py = s.y; s.pz = s.z;
  const c = s.course, V = speedAt(s.y);
  if (s.safe > 0) s.safe -= DT;
  if (s.comboT > 0 && (s.comboT -= DT) <= 0) s.combo = 0;

  if (s.mode === 'crash' || s.mode === 'fall') {
    s.hold -= DT; s.steer *= .9;
    if (s.mode === 'crash') s.y += (s.crashY - s.y) * .06;
    if (s.hold <= 0) { s.y = s.py = Math.max(s.y, s.crashY); s.mode = 'ski'; s.safe = 1.1; s.sp = V * .35; }
  } else if (s.mode === 'air') {
    s.at += DT; s.x += s.vx * DT; s.y += s.vy * DT;
    const p = Math.min(1, s.at / s.airT); s.z = 4 * s.airH * p * (1 - p);
    if (input.tap && s.flip < 0) { s.flip = 0; s.events.push({ type: 'spin', x: s.x, y: s.y, z: s.z }); }
    if (s.flip >= 0 && (s.flip += DT / FLIP) >= 1) { s.flip = -1; s.flips++; }
    if (p >= 1) {
      if (s.flip >= 0) crash(s, 'crash', s.y + 20);
      else {
        s.mode = 'ski'; s.z = 0; s.events.push({ type: 'land', x: s.x, y: s.y, big: s.airT > HOP });
        if (s.flips) award(s, 'flip', s.airT > HOP ? 250 * s.flips * s.flips : 60, s.flips > 1 ? `${s.flips} FLIPS` : 'FLIP');
        if (s.overGap) award(s, 'gap', 150, 'MIND THE GAP');
      }
      s.overGap = false;
    }
  } else {
    s.steer += (Math.max(-1, Math.min(1, input.aim)) - s.steer) * Math.min(1, DT * 10);
    s.sp += (V * (1 - .4 * s.steer * s.steer) - s.sp) * DT * 2.4;
    const a = s.steer * 1.15; s.x += Math.sin(a) * s.sp * DT; s.y += Math.cos(a) * s.sp * DT;
  }
  if (Math.abs(s.x) > EDGE) { s.x = Math.sign(s.x) * EDGE; s.sp *= .985; }
  s.sway += (s.steer - s.sway) * DT * 4;

  // ramps
  while (s.nextRamp < c.ramps.length && c.ramps[s.nextRamp].y < s.y - 60) s.nextRamp++;
  const r = c.ramps[s.nextRamp];
  if (s.mode === 'ski' && r && Math.abs(s.x - r.x) < 44) {
    if (s.py <= r.y && s.y > r.y) { launch(s, AIR, 86); award(s, 'ramp', 100, 'BIG AIR'); }
    else if (input.jump && r.y >= s.y && r.y - s.y < 55) { launch(s, POP, 112); award(s, 'pop', 200, 'PERFECT POP'); }
  }
  if (s.mode === 'ski' && input.jump) { launch(s, HOP, 32); s.events.push({ type: 'hop', x: s.x, y: s.y }); }

  // crevasses
  while (s.nextGap < c.gaps.length && c.gaps[s.nextGap].y + c.gaps[s.nextGap].len < s.y) s.nextGap++;
  const g = c.gaps[s.nextGap];
  if (g && s.y > g.y + 8 && s.y < g.y + g.len) {
    if (s.mode === 'air') s.overGap = true; else if (s.mode === 'ski') crash(s, 'fall', g.y + g.len + 30);
  }

  // trees, rocks, stars
  while (s.next < c.things.length && c.things[s.next].y < s.y - 60) s.next++;
  for (let i = s.next; i < c.things.length && c.things[i].y < s.y + 40; i++) {
    const o = c.things[i], dx = Math.abs(o.x - s.x), dy = Math.abs(o.y - s.y);
    if (o.kind === 'star') {
      if (dx < 27 && dy < 24 && (s.mode === 'ski' || s.mode === 'air') && !s['s' + i]) { s['s' + i] = 1; award(s, 'star', 25, ''); }
      continue;
    }
    if (s.mode === 'ski' || (s.mode === 'air' && s.z < o.tall)) {
      if (s.safe <= 0 && dx < o.r + 8 && dy < (o.r + 8) * .62) { crash(s, 'crash', o.y + 18); break; }
      if (s.safe <= 0 && s.py <= o.y && s.y > o.y && dx < o.r + 27) award(s, 'near', 50, 'CLOSE CALL');
    } else if (s.mode === 'air' && o.kind === 'tree' && s.py <= o.y && s.y > o.y && dx < 24) award(s, 'over', 75, 'TREE HOPPER');
  }

  // paparazzi behind the trees: jump as the flash goes and the picture is blurred
  if (!s.lurker) {
    for (const o of c.lurkers) if (o.y > s.y - 10 && o.y - s.y < V * LURK.lead * .8 && Math.abs(o.x - s.x) < LURK.reach && !s['l' + o.id] && s.time - s.lastFlash > LURK.gap && (s.mode === 'ski' || s.mode === 'air')) {
      s['l' + o.id] = 1; s.lurker = { o, t: 0 }; s.events.push({ type: 'spot', x: o.x, y: o.y }); break;
    }
  } else {
    const l = s.lurker, was = l.t; l.t += DT;
    if (was < LURK.flash && l.t >= LURK.flash) {
      s.lastFlash = s.time; s.events.push({ type: 'flash', x: l.o.x, y: l.o.y });
      if (s.mode === 'air') award(s, 'blur', 200, 'BLURRED!');
      else if (s.mode === 'ski') { s.photos++; s.chaser += PHOTO_COST; s.combo = 0; mark(s, 'photo'); s.events.push({ type: 'photo', x: s.x, y: s.y, z: 0 }); }
    }
    if (l.t > 1.3) s.lurker = null;
  }

  if (!s.finished && s.y >= FINISH) { s.finished = true; award(s, 'finish', 1000, 'FINISH!'); }
  if (s.finished) s.over += DT;

  // the one who never gives up
  s.chaser += V * (.8 + s.over * .018) * DT;
  s.chaser = Math.max(s.chaser, s.y - MAX_LEAD);
  s.score += (s.y - s.py) / 10;
  s.trail.push(s.x, s.y, s.z, s.steer);
  if (s.chaser >= s.y - 26) { s.mode = 'caught'; s.events.push({ type: 'caught', x: s.x, y: s.y, z: s.z }); }
  return s;
}
