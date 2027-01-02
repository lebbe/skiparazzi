// Draws the mountain. The same function draws the game and the Polaroid, so the photo shows exactly what happened.
import Skier from './skier.js';
import Paparazzo from './paparazzo.js';
import * as cast from './cast.js';
import { influencer } from './starlets.js';
import { HAZARDS, WIND, VIEW, blowing } from './hazards.js';
import { drawFlag } from './flags.js';
import { snowwoman, buried } from './snowwoman.js';
import { FINISH, EDGE, LURK, CRASH, COVER, REST } from './sim.js';

export const SIZE = 92;            // her height in world units
const K = SIZE / 237, INK = '#1c1235';
export const THEMES = [
  { name: 'morning', snow: '#f7fbff', shade: '#d6e3f8', track: '#cddcf5', tree: '#17a08c', dark: '#0f7f78' },
  { name: 'sunrise', snow: '#fff4ef', shade: '#f6d6d3', track: '#f0c9c9', tree: '#1f978c', dark: '#177570' },
  { name: 'dusk', snow: '#efeaff', shade: '#cfc3f3', track: '#c3b5ee', tree: '#2f78a0', dark: '#235b80' },
  { name: 'moonlight', snow: '#d9e2ff', shade: '#b0c0f0', track: '#a3b4ea', tree: '#22698f', dark: '#184f70' }
];
const P = d => new Path2D(d);
const S = {
  trunk: P('M-7 0h14v-16h-14z'),
  tree: [P('M0 -112L30 -62H18L40 -12H-40L-18 -62H-30Z'), P('M0 -116L22 -80H14L31 -46H20L41 -12H-41L-20 -46H-31L-14 -80H-22Z'), P('M0 -104C10 -92 34 -44 40 -12H-40C-34 -44 -10 -92 0 -104Z')],
  cap: [P('M0 -112L17 -84Q0 -72 -17 -84Z'), P('M0 -116L17 -88Q0 -78 -17 -88Z'), P('M0 -104C5 -98 13 -82 18 -72Q0 -62 -18 -72C-13 -82 -5 -98 0 -104Z')],
  half: [P('M0 -112L30 -62H18L40 -12H8Q14 -60 0 -112Z'), P('M0 -116L22 -80H14L31 -46H20L41 -12H8Q14 -60 0 -116Z'), P('M0 -104C10 -92 34 -44 40 -12H8Q14 -60 0 -104Z')],
  rock: P('M-19 2L-17 -11L-6 -21L8 -18L18 -8L19 2Q0 7 -19 2Z'), rockCap: P('M-17 -11L-6 -21L8 -18L13 -13Q4 -8 -3 -12Q-10 -6 -17 -11Z'),
  star: P('M0 -11L3.2 -4L11 -3.4L5.2 1.8L7 9.4L0 5.2L-7 9.4L-5.2 1.8L-11 -3.4L-3.2 -4Z')
};
const blob = (c, x, y, rx, ry, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); };
const both = (c, p, f, w = 6) => { c.lineWidth = w; c.strokeStyle = INK; c.stroke(p); c.fillStyle = f; c.fill(p); };

function drawTree(c, o, th, bald) {
  const i = o.look % 3; c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); blob(c, 9, -2, 44, 10, th.shade);
  c.fillStyle = '#7a3b2e'; c.fill(S.trunk); both(c, S.tree[i], th.tree); c.fillStyle = th.dark; c.fill(S.half[i]); if (!bald) { c.fillStyle = '#fff'; c.fill(S.cap[i]); } c.restore();
}
function drawRock(c, o, th) {
  c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); blob(c, 5, 2, 24, 7, th.shade);
  if (o.kind === 'rock') { both(c, S.rock, '#8c8fb0', 5); c.fillStyle = '#fff'; c.fill(S.rockCap); }
  else { c.lineWidth = 5; c.strokeStyle = INK; c.fillStyle = '#8a5236'; c.beginPath(); c.moveTo(-13, -14); c.lineTo(-15, 1); c.quadraticCurveTo(0, 7, 15, 1); c.lineTo(13, -14); c.closePath(); c.stroke(); c.fill(); c.beginPath(); c.ellipse(0, -14, 13, 5.5, 0, 0, 7); c.stroke(); c.fillStyle = '#e8bd86'; c.fill(); c.lineWidth = 1.8; c.beginPath(); c.ellipse(0, -14, 6.5, 2.6, 0, 0, 7); c.stroke(); }
  c.restore();
}
function drawRamp(c, r, th) {
  c.save(); c.translate(r.x, r.y); blob(c, 4, 6, 58, 12, th.shade);
  c.lineWidth = 5; c.strokeStyle = INK; c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-38, -44); c.lineTo(38, -44); c.lineTo(46, -8); c.lineTo(-46, -8); c.closePath(); c.stroke(); c.fill();
  c.fillStyle = '#ee1c36'; c.beginPath(); c.moveTo(-46, -8); c.lineTo(46, -8); c.lineTo(46, 5); c.lineTo(-46, 5); c.closePath(); c.stroke(); c.fill();
  c.lineWidth = 5; c.strokeStyle = '#12c4c9'; for (const y of [-34, -23]) { c.beginPath(); c.moveTo(-13, y); c.lineTo(0, y + 10); c.lineTo(13, y); c.stroke(); }
  c.restore();
}
function drawGap(c, g, L, R, th) {
  const wob = (x, k) => Math.sin(x * .045 + g.wob + k) * 6 + Math.sin(x * .11 + k * 3) * 3, top = P2(), a = g.y, b = g.y + g.len;
  function P2() { return new Path2D(); }
  top.moveTo(L, a); for (let x = L; x <= R; x += 12) top.lineTo(x, a + wob(x, 0)); for (let x = R; x >= L; x -= 12) top.lineTo(x, b + wob(x, 2)); top.closePath();
  c.lineWidth = 6; c.strokeStyle = INK; c.stroke(top); c.fillStyle = '#2b2a78'; c.fill(top); c.save(); c.clip(top);
  c.fillStyle = '#6fb9ea'; c.beginPath(); c.moveTo(L, a - 20); for (let x = L; x <= R; x += 24) { c.lineTo(x, a + wob(x, 0) + 14); c.lineTo(x + 12, a + wob(x + 12, 0) + 30); } c.lineTo(R, a - 20); c.fill();
  c.fillStyle = '#17164f'; c.beginPath(); c.moveTo(L, b + 20); for (let x = L; x <= R; x += 30) { c.lineTo(x, b + wob(x, 2) - 12); c.lineTo(x + 15, b + wob(x + 15, 2) - 26); } c.lineTo(R, b + 20); c.fill(); c.restore();
}
function drawSign(c, x, y) {
  c.save(); c.translate(x, y); c.lineWidth = 5; c.strokeStyle = INK; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -22); c.stroke(); c.fillStyle = '#ffe14d'; c.beginPath(); c.moveTo(0, -56); c.lineTo(20, -22); c.lineTo(-20, -22); c.closePath(); c.stroke(); c.fill();
  c.lineWidth = 4.4; c.beginPath(); c.moveTo(0, -43); c.lineTo(0, -34); c.moveTo(0, -28.4); c.lineTo(0, -28); c.stroke(); c.restore();
}
// floorboards of the après-ski terrace
function drawDeck(c, h) {
  const a = h.y - 14, b = h.y + h.len + 6; c.lineWidth = 6; c.strokeStyle = INK; c.fillStyle = '#d99a62'; c.beginPath(); c.roundRect(-302, a, 604, b - a, 12); c.stroke(); c.fill();
  c.strokeStyle = '#b87a45'; c.lineWidth = 3; c.beginPath(); for (let y = a + 24; y < b; y += 24) { c.moveTo(-298, y); c.lineTo(298, y); } c.stroke();
  const f = ['#ff3fa4', '#ffe14d', '#12c4c9', '#c6ff2e', '#ff7a1a']; c.lineWidth = 3; c.strokeStyle = INK; for (const y of [a, b]) { c.beginPath(); c.moveTo(-302, y - 40); for (let i = 0; i < 6; i++) c.quadraticCurveTo(-252 + i * 101, y - 22, -201 + i * 101, y - 40); c.stroke(); for (let i = 0; i < 24; i++) { const u = (i + .5) / 24 * 6, v = u % 1, yy = y - 40 + 36 * v * (1 - v); c.fillStyle = f[i % 5]; c.beginPath(); c.moveTo(-302 + u * 101 - 8, yy); c.lineTo(-302 + u * 101 + 8, yy); c.lineTo(-302 + u * 101, yy + 17); c.closePath(); c.fill(); c.stroke(); } }
}
function drawFinish(c) {
  const y = FINISH, w = EDGE + 22; c.save(); c.translate(0, y);
  for (let i = 0; i < 44; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? INK : '#fff'; c.fillRect(-w + i * w * 2 / 44, j * 12 - 12, w * 2 / 44 + .5, 12); }
  c.restore();
}
function drawArch(c, at = FINISH, word = 'KEEP RUNNING') {
  const w = 150; c.save(); c.translate(0, at); c.lineWidth = 6; c.strokeStyle = INK; c.fillStyle = '#ee1c36';
  for (const x of [-w, w]) { c.beginPath(); c.rect(x - 8, -150, 16, 152); c.stroke(); c.fill(); }
  c.beginPath(); c.roundRect(-w - 16, -186, w * 2 + 32, 48, 10); c.stroke(); c.fill(); c.fillStyle = '#fff'; c.font = '30px "Lilita One",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(word, 0, -161); c.restore();
}

const UP = 38; // how high they hold the phone
function drawView(c, m, hot) {
  const w = Math.atan(VIEW.wide), dir = m.a + Math.PI, at = (r, a) => [m.tip.x + Math.cos(a) * r, m.tip.y + Math.sin(a) * r * .5], f = c.createRadialGradient(m.tip.x, m.tip.y, 10, m.tip.x, m.tip.y, VIEW.long);
  f.addColorStop(0, hot ? 'rgba(238,28,54,.62)' : 'rgba(255,63,164,.5)'); f.addColorStop(1, hot ? 'rgba(238,28,54,.34)' : 'rgba(255,63,164,.2)');
  c.beginPath(); c.moveTo(m.tip.x, m.tip.y - UP); for (let i = 0; i <= 12; i++) c.lineTo(...at(VIEW.long, dir - w + w * i / 6)); c.closePath(); c.fillStyle = f; c.fill(); c.lineWidth = 3.4; c.strokeStyle = hot ? '#ee1c36' : '#ff3fa4'; c.stroke();
}
function drawMover(c, h, m, now, th) {
  blob(c, 0, 2, m.r * 1.7, 5, th.shade); c.scale(K, K);
  if (h.kind === 'boarders') { c.scale(m.dir, 1); cast.boarder(c, m.i, now); }
  if (h.kind === 'groomer') cast.groomer(c, now);
  if (h.kind === 'influencer') influencer(c, m.look, [(m.tip.x - m.x) / K, (m.tip.y - m.y) / K - UP / K], now);
  if (h.kind === 'school') m.i ? cast.kid(c, m.i - 1, now) : cast.teacher(c, { arms: m.dir > 0 ? [[-64, -96], [58, -186]] : [[-58, -186], [64, -96]] });
  if (h.kind === 'sauna') { c.scale(m.dir, 1); cast.sprinter(c, m.i, now); }
  if (h.kind === 'snowball') { c.translate(0, -m.z / K); cast.snowball(c); }
  if (h.kind === 'plow') cast.plough(c, m.i, now);
  if (h.kind === 'hooks') { c.translate(0, 26); cast.hook(c, Math.sin(now * 2.6 + m.i * 2) * 9); }
}

export function skierPose(s, v, extra = {}) {
  if (s.flat) return { ...Skier.POSES.trick, gear: 1, mouth: 'oh', heading: 0 };
  if (s.mode === 'drag') return { ...Skier.POSES.crash, gear: 1, puff: 0, stars: 0, skiL: -8, skiR: 8, pitchL: 20, pitchR: 16, footLx: -14, footRx: 14, footLy: 26, footRy: 30, kneeUp: 0, hip: 50, rot: Math.sin(s.time * 16) * 7, hairUp: 62, mouth: 'open', handLx: -58, handLy: -110, handRx: 58, handRy: -106 };
  if (s.mode === 'lick') return { ...Skier.POSES.crash, gear: 1, puff: 0, stars: 0, mouth: 'open', head: 10 };
  if (s.mode === 'crash' || (s.mode === 'caught' && (s.lastMode === 'crash' || s.lastMode === 'fall'))) { const o = { ...Skier.POSES.crash, gear: 0 }; o.hip += Math.sin(s.time * 30) * Math.max(0, s.hold - .9) * 8; return o; }
  const o = Skier.live({ steer: s.steer, tuck: s.tuck, low: s.low, at: s.mode === 'air' ? s.at : -1, airT: s.airT, landed: s.mode === 'ski' ? Math.max(0, s.rest) / REST : 0, time: s.time, sway: s.sway });
  if (s.mode === 'air' && s.airT > .8) { const t = Math.min(1, v.z / 70) * .8, q = Skier.mix(o, { ...Skier.POSES.trick, heading: o.heading * .15, flex: .5 }, t); q.mouth = 'open'; Object.assign(o, q); }
  return Object.assign(o, extra);
}

// Someone who was here before: see-through, with the name above, and nothing to steer around
const sheet = globalThis.document?.createElement('canvas');
function drawGhost(c, g, now, scale) {
  const o = g.mode === 'down' ? { ...Skier.POSES.crash, gear: 0 } : Skier.live({ steer: g.steer, tuck: g.tuck, low: 0, at: g.mode === 'air' ? .3 : -1, airT: .66, landed: 0, time: now, sway: g.steer });
  const size = Math.ceil(SIZE * 1.9 * scale), q = sheet.getContext('2d'); if (sheet.width !== size) sheet.width = sheet.height = size; else q.clearRect(0, 0, size, size); // drawn apart first, or every limb would show through the next
  Skier.draw(q, o, size / 2, size * .78, SIZE * scale); c.save(); c.translate(g.x, g.y); blob(c, 0, 2, 20, 4.4, 'rgba(90,110,190,.35)');
  c.globalAlpha = .5; c.drawImage(sheet, -size / 2 / scale, -size * .78 / scale - g.z, size / scale, size / scale); c.globalAlpha = .9;
  c.font = '15px "Lilita One",sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = INK; c.strokeText(g.name, 0, -SIZE - 10 - g.z); c.fillStyle = g.colour; c.fillText(g.name, 0, -SIZE - 10 - g.z); c.restore();
}

// view: {x, y, scale, cx, cy, w, h}: world x,y sits at pixel cx,cy
export function drawScene(c, s, view, opt = {}) {
  const { scale, cx, cy, w, h } = view, th = THEMES[s.course.theme], now = s.time, big = opt.photo;
  const L = view.x - cx / scale, R = L + w / scale, T = view.y - cy / scale, B = T + h / scale, px = opt.her || s;
  c.save(); c.fillStyle = th.snow; c.fillRect(0, 0, w, h); c.translate(cx, cy); c.scale(scale, scale); c.translate(-view.x, -view.y); c.lineCap = c.lineJoin = 'round';

  // dents in the snow give a sense of speed
  c.strokeStyle = th.shade; c.lineWidth = 3;
  for (let j = Math.floor(T / 46); j < B / 46; j++) { const q = Math.abs(Math.sin(j * 127.1) * 43758.5) % 1, x = -EDGE + q * EDGE * 2; c.beginPath(); c.arc(x, j * 46, 12 + q * 14, 3.6, 5.6); c.stroke(); }
  // forest floor outside the piste
  c.fillStyle = th.shade; c.fillRect(L, T, Math.max(0, -EDGE - 34 - L), B - T); c.fillRect(EDGE + 34, T, Math.max(0, R - EDGE - 34), B - T);

  if (T < FINISH + 20 && B > FINISH - 200) drawFinish(c);

  // fresh corduroy behind the groomer
  (s.course.hazards || []).forEach((h, k) => { if (h.kind !== 'groomer' || h.lesson || s.haz[k] === undefined || h.y > B || h.y + 500 < T) return; const t = s.haz[k], y = h.y + 420 - t * 95; c.strokeStyle = th.track; c.lineWidth = 2.6; c.beginPath(); for (let i = -7; i <= 7; i++) for (let v = 0; v <= 14; v++) { const q = Math.max(0, t - v * .45), x = h.x + Math.sin(q * .9) * 36 * h.side + i * 7.4, yy = h.y + 420 - q * 95; v ? c.lineTo(x, yy + (v === 14 ? 120 : 0)) : c.moveTo(x, y); } c.stroke(); });
  for (const h of s.course.hazards || []) if (h.kind === 'bar' && h.y < B + 40 && h.y + h.len > T - 40) drawDeck(c, h);

  // what the influencers have in the picture: the point is at the phone, and it opens out behind them
  (s.course.hazards || []).forEach((h, k) => { if (big || h.kind !== 'influencer' || s.haz[k] === undefined || h.y > B + 260 || h.y + h.len < T - 200) return; for (const m of HAZARDS.influencer.parts(h, s.haz[k])) if (m.tip) drawView(c, m, s.live === `${k}_${m.i}`); });

  // her tracks
  const tr = s.trail; c.strokeStyle = th.track; c.lineWidth = 3.4;
  for (const o of [-6, 6]) { c.beginPath(); let on = false; for (let i = Math.max(0, tr.length - 4 * 220); i < tr.length; i += 8) { if (tr[i + 2] > 0) { on = false; continue; } on ? c.lineTo(tr[i] + o, tr[i + 1]) : c.moveTo(tr[i] + o, tr[i + 1]); on = true; } if (s.mode === 'ski' && on) c.lineTo(px.x + o, px.y); c.stroke(); }

  const g = s.course.gaps; for (const q of g) if (q.y < B + 80 && q.y + q.len > T) { drawGap(c, q, L - 20, R + 20, th); for (const d of [-1, 1]) drawSign(c, q.x + d * 96, q.y - 26); }
  for (const r of s.course.ramps) if (r.y > T - 30 && r.y < B + 60) drawRamp(c, r, th);

  if (opt.under) opt.under(c, th);
  // how far the camera reaches, shown while he aims
  if (s.lurker && s.lurker.t < s.lurker.d + .12 && !big) {
    const q = s.lurker, r = LURK.range * Math.min(1, q.t * 9); c.beginPath(); c.arc(q.o.x, q.o.y, r, 0, 7); c.fillStyle = 'rgba(255,205,40,.3)'; c.fill();
    c.lineWidth = 4; c.strokeStyle = '#ee1c36'; c.setLineDash([12, 11]); c.stroke(); c.setLineDash([]);
    const left = Math.max(0, 1 - q.p); c.lineWidth = 7; c.strokeStyle = INK; c.beginPath(); c.arc(q.o.x, q.o.y, 16 + (LURK.range - 16) * left, 0, 7); c.stroke(); c.lineWidth = 3.4; c.strokeStyle = '#fff'; c.stroke(); // he shoots when this ring closes
  }

  // everything that stands up, back to front
  const list = [], add = (y, f) => list.push({ y, f });
  const th0 = s.course.things; let lo = 0, hi = th0.length; while (lo < hi) { const m = (lo + hi) >> 1; th0[m].y < T - 8 ? lo = m + 1 : hi = m; }
  for (let i = lo; i < th0.length && th0[i].y < B + 120; i++) {
    const o = th0[i];
    if (o.kind === 'star') { if (!s['s' + i]) add(o.lift ? o.y + 200 : o.y, () => { const b = Math.sin(now * 5 + i) * 2, up = o.lift ? 74 : 12; if (!o.lift) blob(c, o.x, o.y + 3, 8, 2.6, th.shade); c.save(); c.translate(o.x, o.y - up + b); c.scale(1 - .22 * Math.abs(Math.sin(now * 3 + i)), 1); if (o.mug) cast.mug(c, 0, 14, .85); else both(c, S.star, '#ffd21f', 5); c.restore(); }); continue; }
    if (o.x < L - 50 || o.x > R + 50) continue;
    if (big && o.y > s.y && o.y - s.y < 120 && Math.abs(o.x - s.x) < 58) continue; // nothing blocks the photo
    if (o.lurker !== undefined) {
      const mine = s.lurker && s.lurker.o.id === o.lurker, won = mine && s.mode === 'caught' && s.by === 'flash', D = mine ? s.lurker.d : 1, act = mine ? s.lurker.t + (won ? Math.min(.35, opt.caughtT || 0) : 0) : -1, gone = s['l' + o.lurker] && act < 0, side = px.x > o.x ? 1 : -1;
      const pap = () => {
        const e = act < 0 ? 0 : Math.min(1, act * 5) * (1 - Math.max(0, Math.min(1, (act - D - .4) * 4))), q = won && opt.caughtT > .75 ? { ...Paparazzo.POSES.gotcha } : s['p' + o.lurker] ? { ...Paparazzo.POSES.pants, hatUp: 22 + Math.sin(now * 14) * 5, handLy: -88 + Math.sin(now * 18) * 8, handRy: -86 - Math.sin(now * 18) * 8 } : Paparazzo.mix(Paparazzo.POSES.lurk, Paparazzo.POSES.snap, e), f = act - D;
        q.flash = f >= 0 && f < .18 ? 1 - f * 2 : 0; q.glint = act < 0 && !gone ? Math.max(0, Math.sin(now * 5 + o.x)) : 0; q.mouth = e > .5 ? 'grin' : 'shut';
        const out = s['p' + o.lurker] ? 1 : e; if (out > e) { q.flash = q.glint = 0; }
        c.save(); c.translate(o.x + side * (13 + 17 * out) + side * (out > e ? 6 : 0), o.y - 2 - Math.sin(Math.PI * e) * 10); c.scale(side, 1); Paparazzo.draw(c, q, 0, 0, K, big ? {} : undefined); c.restore();
        if (act >= 0 && act < D) { c.save(); c.translate(o.x + side * 30, o.y - 92); c.font = '34px "Lilita One",sans-serif'; c.textAlign = 'center'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText('!', 0, 0); c.fillStyle = '#ffe14d'; c.fillText('!', 0, 0); c.restore(); }
      };
      if (big && mine) { add(o.y, () => drawTree(c, o, th)); continue; } // he is behind the camera now
      const front = act >= .1 || s['p' + o.lurker]; if (!front) add(o.y - .1, pap); add(o.y, () => drawTree(c, o, th, s.shed.includes(o))); if (front) add(o.y + .1, pap); continue;
    }
    if (o.bar) { add(o.y, () => { c.save(); c.translate(o.x, o.y); c.scale(K * 1.02, K * 1.02); o.kind === 'table' ? cast.table(c, o.look) : o.kind === 'barrel' ? cast.barrel(c) : cast.tuba(c, now + o.x); c.restore(); }); continue; }
    if (o.kind === 'cannon') { const on = blowing(now); add(o.y, () => { c.save(); c.translate(o.x, o.y); blob(c, 0, 0, 24, 6, th.shade); c.scale(-o.side * K * 1.25, K * 1.25); cast.cannon(c, now, on); c.restore(); }); if (!big) add(o.y + 200, () => { for (let i = 0; i < 46; i++) { const q = (i * .137 + now * (.9 + (i % 5) * .13)) % 1, live = blowing(now - q * .7); if (!live) continue; const x = o.x - o.side * (28 + q * 330), y = o.y - 40 + Math.sin(i * 2.4) * (12 + q * 165) + q * 20; blob(c, x, y, 3 + q * 9, 3 + q * 9, th.track); blob(c, x, y - 1, 2 + q * 8, 2 + q * 8, '#fff'); } }); continue; }
    if (o.haz) { add(o.kind === 'hole' ? o.y - 30 : o.y, () => { c.save(); c.translate(o.x, o.y); if (o.kind !== 'hole') blob(c, 0, 0, 34, 7, th.shade); c.scale(K, K); o.kind === 'hut' ? cast.hut(c, now) : o.kind === 'hole' ? cast.hole(c, now) : cast.fort(c, o.look, o.side, now); c.restore(); }); continue; }
    if (o.kind !== 'tree') { add(o.y, () => drawRock(c, o, th)); continue; }
    if (o === s.hit && s.mode === 'crash' && !s.snowed) { // the tree shakes, then lets go of its snow
      const e = CRASH - s.hold, k = Math.max(0, (e - COVER * .45) / (COVER * .55));
      add(o.y, () => { c.save(); c.translate(o.x, o.y); c.rotate(Math.sin(e * 60) * .07 * (1 - e)); c.translate(-o.x, -o.y); drawTree(c, o, th, k > 0); c.restore(); });
      if (k > 0) add(s.y + 40, () => { const x = o.x + (px.x - o.x) * k, y = o.y - 92 * o.s + (px.y - 74 - o.y + 92 * o.s) * k * k; c.lineWidth = 5; c.strokeStyle = INK; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, y, 20 + 8 * k, 13 + 4 * k, 0, 0, 7); c.stroke(); c.fill(); });
      continue;
    }
    add(o.y, () => drawTree(c, o, th, s.shed.includes(o)));
  }
  // paparazzi dressed as something else: they stand right by the route, with no tree to hide behind
  for (const o of s.course.lurkers) if (o.disguise && o.y > T - 10 && o.y < B + 90 && !(big && s.lurker?.o === o)) {
    const act = s.lurker?.o === o ? s.lurker.t : -1, D = act < 0 ? 1 : s.lurker.d, f = act - D, up = act < 0 ? 0 : Math.min(1, act * 6) * (1 - Math.max(0, Math.min(1, (f - .4) * 4)));
    add(o.y, () => { blob(c, o.x, o.y, 22, 5, th.shade); if (s['p' + o.id]) { Paparazzo.draw(c, { ...Paparazzo.POSES.pants, handLy: -88 + Math.sin(now * 18) * 8, hatUp: 26 }, o.x, o.y, K); return; }
      c.save(); c.translate(o.x, o.y); c.scale(K * 1.05, K * 1.05); c.rotate(act < 0 ? Math.sin(now * 2 + o.x) * .03 : 0); cast.costume(c, o.disguise, up, f >= 0 && f < .18 ? 1 - f * 2 : 0, act < 0 ? Math.max(0, Math.sin(now * 4 + o.x)) : 0); c.restore();
      if (act >= 0 && act < D) { c.font = '34px "Lilita One",sans-serif'; c.textAlign = 'center'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText('!', o.x, o.y - 98); c.fillStyle = '#ffe14d'; c.fillText('!', o.x, o.y - 98); } });
  }
  // the lift: two pylons and a cable, with the hooks travelling up between them
  for (const h of s.course.hazards || []) if (h.kind === 'hooks' && !big && h.y < B + 240 && h.y + 660 > T) {
    const P = u => [h.x + (u - 320) * .38 * h.side, h.y + u]; for (const u of [-6, 652]) { const [x, y] = P(u); add(y, () => { blob(c, x, y + 2, 16, 5, th.shade); c.strokeStyle = INK; c.lineWidth = 14; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 104); c.moveTo(x - 22, y - 98); c.lineTo(x + 22, y - 98); c.stroke(); c.strokeStyle = '#c5cbe0'; c.lineWidth = 7; c.stroke(); }); }
    add(1e9, () => { const [a, b] = P(-6), [d, e] = P(652); c.strokeStyle = INK; c.lineWidth = 3.4; c.beginPath(); c.moveTo(a, b - 98); c.lineTo(d, e - 98); c.stroke(); });
  }
  if (s.dog && !big && s.dog.y > T - 30 && s.dog.y < B + 60) { const d = s.dog, lick = s.mode === 'lick'; add(d.y + (lick ? 40 : 0), () => { c.save(); c.translate(d.x + (lick ? (Math.sign(d.x - s.x) || -1) * 30 : 0), d.y); blob(c, 0, 1, 30, 6, th.shade); c.scale((lick ? Math.sign(s.x - d.x) || 1 : d.dir || 1) * K, K); cast.dog(c, { run: lick || d.done ? 0 : now, sit: lick || d.done ? 1 : 0, look: lick ? -24 + Math.sin(now * 20) * 9 : 0 }); c.restore(); }); }
  // everyone who moves
  (s.course.hazards || []).forEach((h, k) => {
    const H = HAZARDS[h.kind]; if (big || !H.parts || h.y > B + 300 || h.y + h.len < T - 700 || (H.near && s.haz[k] === undefined)) return;
    for (const m of H.parts(h, H.clock ? s.time : s.haz[k])) if (!m.part && m.x > L - 60 && m.x < R + 60 && m.y > T - 20 && m.y < B + 90) add(m.y, () => { c.save(); c.translate(m.x, m.y); drawMover(c, h, m, now, th); c.restore(); });
  });
  // flags where runs have ended
  if (!big) for (const q of opt.flags || []) if (q.y > T - 10 && q.y < B + 100) add(q.y > px.y && q.y < px.y + 90 ? px.y : q.y, () => drawFlag(c, q, now, th.shade));
  if (!big) for (const q of opt.ghosts || []) if (q.y > T - 10 && q.y < B + 100) add(q.y, () => drawGhost(c, q, now, scale));
  // solid forest along both sides
  for (let j = Math.floor(T / 38); j < B / 38 + 3; j++) for (const d of [-1, 1]) { const q = Math.abs(Math.sin(j * 91.7 + d) * 9973) % 1, x = d * (EDGE + 42 + q * 26 + (j % 2) * 34), y = j * 38; if (x > L - 50 && x < R + 50) add(y, () => drawTree(c, { x, y, s: .8 + q * .2, look: j & 3 }, th)); }

  // the paparazzo on her heels, exactly in her tracks
  if (!big && !(s.mode === 'caught' && s.by === 'chaser') && s.chaser > T - 10) {
    let i = tr.length - 4; while (i > 0 && tr[i + 1] > s.chaser) i -= 4; const x = i > 0 ? tr[i] : s.x, z = i > 0 ? tr[i + 2] : 0, st = i > 0 ? tr[i + 3] : 0;
    add(s.chaser, () => { blob(c, x, s.chaser + 2, 18, 4.4, th.shade); Paparazzo.draw(c, Paparazzo.chase({ heading: st * 60, time: now }), x, s.chaser - z * .7, K); });
  }
  if (s.mode === 'caught' && s.by === 'chaser' && !big) { const d = s.x > 0 ? -1 : 1, q = { ...Paparazzo.POSES[opt.caughtT > .75 ? 'gotcha' : 'snap'] }; q.flash = Math.max(0, 1 - (opt.caughtT || 0) * 2.2); add(s.y + 1, () => { c.save(); c.translate(s.x + d * 52, s.y + 4); c.scale(-d, 1); Paparazzo.draw(c, q, 0, 0, K); c.restore(); }); }

  // the star of the show
  add(px.y + .5, () => {
    if (s.by === 'gap' || opt.noHer) return;
    if (s.mode === 'fall') { const t = Math.min(1, (1.05 - s.hold) / .7); if (t >= 1) return; c.save(); c.translate(px.x, px.y + t * 34); c.rotate(t * 2); Skier.draw(c, { ...Skier.POSES.jump, mouth: 'oh' }, 0, 0, SIZE * (1 - t)); c.restore(); return; }
    if (s.snowed) { const left = s.mode === 'caught' ? 1 : s.hold, wob = Math.sin(now * (left < .35 ? 48 : 9)) * (left < .35 ? 9 : 4); blob(c, px.x, px.y + 2, 24, 6, th.shade); if (big) Skier.draw(c, buried(), px.x, px.y, SIZE, { line: 4.6 }); Skier.paint(c, snowwoman(big ? { wob: 5, shell: true } : { wob, line: 5.6, small: true }), px.x, px.y, K * 1.05); return; }
    if (s.safe > 0 && s.mode === 'ski' && Math.floor(s.safe * 12) % 2 && !big) c.globalAlpha = .45;
    blob(c, px.x, px.y + 2, SIZE * (.25 - Math.min(.1, px.z / 900)), 5, s.mode === 'air' ? '#8fa3dc' : th.shade);
    if (s.flat) { c.save(); c.translate(px.x, px.y + 6); const w = 1 + Math.sin(now * 18) * .02; c.scale(1.25 * w, .34); Skier.draw(c, skierPose(s, px), 0, 0, SIZE, { line: 5.2 }); c.restore(); c.strokeStyle = th.track; c.lineWidth = 2.4; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(px.x + i * 11, px.y - 26); c.lineTo(px.x + i * 11, px.y + 10); } c.stroke(); return; }
    Skier.draw(c, skierPose(s, px, opt.pose), px.x, px.y - px.z, SIZE, big ? { line: 4.6 } : s.mode === 'crash' || s.mode === 'caught' ? { line: 5.2 } : view.scale * SIZE > 270 ? { line: 4.8 } : undefined); c.globalAlpha = 1;
  });
  list.sort((a, b) => a.y - b.y); for (const q of list) q.f();
  if (T < FINISH && B > FINISH - 200) drawArch(c);
  if (s.course.lesson && T < 0 && B > -200) drawArch(c, 0, 'START');
  if (opt.over) opt.over(c, th);
  c.restore();
}

// Snow, stars and floating words
export class Effects {
  constructor() { this.p = []; this.w = []; this.g = []; }
  // everything she was holding leaves in its own direction, and one ski carries on without her
  gear(x, y) {
    const fly = (kind, vx, vy, vz) => this.g.push({ kind, x, y, z: 30, vx, vy, vz, a: Math.random() * 6, va: (vx < 0 ? -1 : 1) * (9 + Math.random() * 8), t: 2.2 });
    fly('ski', -105, 40, 260); fly('pole', 120, 25, 300); fly('pole', -60, 95, 330); this.g.push({ kind: 'ski', solo: true, x: x + 14, y: y + 10, z: 0, vx: 26, vy: 330, vz: 0, a: 0, va: 0, t: 4 });
  }
  under(c, th) {
    for (const q of this.g) {
      c.save(); c.globalAlpha = Math.min(1, q.t * 3); if (q.z > 1) blob(c, q.x, q.y, 14, 4, th.shade); c.translate(q.x, q.y - q.z); c.rotate(q.solo ? -.08 + Math.sin(q.t * 9) * .1 : q.a); c.lineCap = 'round';
      if (q.kind === 'ski') { c.strokeStyle = INK; c.lineWidth = 11; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, 30); c.stroke(); c.strokeStyle = '#12c4c9'; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#ee1c36'; c.beginPath(); c.moveTo(0, 24); c.lineTo(0, 30); c.stroke(); }
      else { c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -18); c.lineTo(0, 18); c.stroke(); c.strokeStyle = '#8fa0c4'; c.lineWidth = 2.4; c.stroke(); blob(c, 0, 13, 5, 2.4, '#ee1c36'); }
      c.restore();
    }
  }
  snow(x, y, n, pow = 90, vx = 0) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = pow * (.3 + Math.random() * .7); this.p.push({ x, y, vx: Math.cos(a) * q + vx, vy: Math.sin(a) * q * .5 - q * .7, r: 2 + Math.random() * 4, t: .35 + Math.random() * .4, c: '#fff' }); } }
  sparks(x, y) { for (let i = 0; i < 6; i++) { const a = i * 1.05; this.p.push({ x, y, vx: Math.cos(a) * 80, vy: Math.sin(a) * 80, r: 3, t: .3, c: '#ffd21f' }); } }
  word(text, x, y, c = '#fff', size = 22) { this.w.push({ text, x, y, t: 0, c, size }); if (this.w.length > 5) this.w.shift(); }
  step(dt) {
    for (const q of this.g) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.solo) { q.vy += 90 * dt; continue; } q.z += q.vz * dt; q.vz -= 900 * dt; q.a += q.va * dt; if (q.z < 0) { q.z = 0; q.vz *= -.3; q.vx *= .4; q.vy *= .4; q.va *= .25; } }
    this.g = this.g.filter(q => q.t > 0);
    for (const q of this.p) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 260 * dt; } this.p = this.p.filter(q => q.t > 0); for (const q of this.w) q.t += dt; this.w = this.w.filter(q => q.t < 1.1); }
  draw(c, th, s, top = -1e9) {
    for (const q of this.p) { const r = q.r * Math.min(1, q.t * 4); if (q.c === '#fff') blob(c, q.x, q.y, r + 1.4, r + 1.4, th.track); blob(c, q.x, q.y, r, r, q.c); }
    c.textAlign = 'center'; c.lineJoin = 'round';
    // The words rise above her head, but never behind the counters: `top` is where those end. A jump that takes her too high for that
    // puts them under her skis instead. With no room for them all, the newest win.
    const peak = s.mode === 'air' ? (s.at < s.airT / 2 ? s.airH : s.z) : 0, head = s.y - SIZE - 16 - s.z, seen = { up: 0, low: 0 }, up = this.w.filter(q => !q.low).length;
    for (const q of [...this.w].reverse()) {
      q.low ??= s.mode === 'air' && s.y - SIZE - 16 - peak < top + 22 + (s.z - peak) * .25; // the camera follows a quarter of the jump
      const n = seen[q.low ? 'low' : 'up']++, fit = Math.max(1, 1 + Math.floor((head - top - 22) / 23)); if (!q.low && n >= fit) continue;
      const y = q.low ? s.y + 48 + n * 24 : Math.max(head - q.t * 34 - n * 23, top + 22 + (Math.min(up, fit) - 1 - n) * 23), k = Math.min(1, q.t * 8);
      c.save(); c.translate(s.x, y); c.scale(k, k); c.globalAlpha = Math.max(0, Math.min(1, (1.1 - q.t) * 4)); c.font = `${q.size}px "Lilita One",sans-serif`; c.lineWidth = 7; c.strokeStyle = INK; c.strokeText(q.text, 0, 0); c.fillStyle = q.c; c.fillText(q.text, 0, 0); c.restore();
    }
  }
}
