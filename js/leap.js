// Turning the pages of the album. The photos slide, but the star does not go with them: she lets go of one pose and moves
// straight into the next. Every photo is drawn with the same rig, so all it takes is a photo in layers: what is behind
// her, how she stands, and what is in front of her.
import Skier from './skier.js';
import { print, SIZE } from './share.js';

const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const lerp = (a, b, t) => a + (b - a) * t, smooth = t => t * t * (3 - 2 * t);

// One Polaroid in layers. her is null in the photo she is not in.
export function layers(s, info, ending) {
  const { W, H, B, A } = SIZE, back = canvas(A, A); let her = null;
  Skier.star.seen = (c, pose, x, y, height, opt = {}) => {
    if (c.canvas.width !== A) return false;
    const m = c.getTransform().translate(x, y).scale(height / 237), p = { ...Skier.BASE, ...pose }, hip = m.transformPoint({ x: 0, y: -p.hip });
    her = { pose: { ...p, rot: 0 }, x: hip.x, y: hip.y, k: Math.hypot(m.a, m.b), turn: Math.atan2(m.b, m.a) * 180 / Math.PI + p.rot, line: opt.line || 4.6 }; // she turns about her hips
    if (ending.whole) return false; // a photo that cuts itself to pieces can't be taken apart: she goes in behind it
    back.getContext('2d').drawImage(c.canvas, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, A, A); c.restore(); return true; // from here on: what is in front of her
  };
  try { const card = canvas(W, H), top = canvas(W, H), photo = print(card.getContext('2d'), top.getContext('2d'), s, info, ending); return her ? { card, back, her, front: photo, top } : { card, back: photo, her, front: null, top }; } finally { Skier.star.seen = null; }
}

// How far down she reaches. A leap must lift her feet clear of the edge of the photo, or they would show below the hot tub.
const low = q => { const down = Math.cos(q.turn * Math.PI / 180); return q.y + q.k * (down > 0 ? q.pose.hip * down : -150 * down); };
function between(a, b, t) {
  const pose = Skier.mix(a.pose, b.pose, t), near = t < .5 ? a.pose : b.pose, hop = Math.sin(Math.PI * t), up = Math.max(60, (low(a) + low(b)) / 2 - SIZE.A + 40); let d = b.turn - a.turn; d -= Math.round(d / 360) * 360;
  for (const k of ['gear', 'stars', 'mohawk', 'puff', 'poles', 'hat', 'vest', 'tail']) pose[k] = near[k]; pose.hairUp += hop * 30; if (t > .12 && t < .88) pose.mouth = 'open';
  return { pose, x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) - hop * up, k: a.k * (b.k / a.k) ** t, turn: a.turn + d * t, line: lerp(a.line, b.line, t) };
}
function draw(c, q) { c.save(); c.translate(q.x, q.y); c.rotate(q.turn * Math.PI / 180); c.scale(q.k, q.k); Skier.paint(c, Skier.build(q.pose, { line: q.line }), 0, q.pose.hip, 1); c.restore(); }

// a and b side by side, with b to the right when dir is 1. t: how far from a to b. box: where the photo hangs. far: how far apart they are.
export function turn(c, a, b, t, dir, box, far) {
  const { W, B, A } = SIZE, u = box.width / W, gap = far / u, at = [[a, -t * gap * dir], [b, (1 - t) * gap * dir]];
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.setTransform(u, 0, 0, u, box.left, box.top);
  const each = fn => { for (const [p, x] of at) if (p && Math.abs(x) < gap) { c.save(); c.translate(x, 0); fn(p); c.restore(); } }, frame = (more = 0, below = 0) => { c.beginPath(); c.rect(B - more, B - more, A + more * 2, A + more + below); c.clip(); };
  const both = b && a.her && b.her;
  each(p => { c.drawImage(p.card, 0, 0); c.drawImage(p.back, B, B); if (!both && p.her) { c.save(); frame(0); c.translate(B, B); draw(c, p.her); c.restore(); } });
  if (both) { const out = smooth(Math.min(1, t / .25, (1 - t) / .25)); c.save(); frame(out * 1600, t > .35 && t < .65 ? 1600 : 0); c.translate(B, B); draw(c, between(a.her, b.her, smooth(t))); c.restore(); } // she steps out of the frame, and into the next
  each(p => { if (p.front) c.drawImage(p.front, B, B); c.drawImage(p.top, 0, 0); });
}
