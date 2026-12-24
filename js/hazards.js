// Who and what else is on the mountain today. Pure rules: where things are, how they move, how big they are.
// parts() gives the moving pieces t seconds after the player set them off (or by the clock, for things that never stop).
const STICK = 64;
export const VIEW = { long: 205, wide: .36 }; // what a phone sees: a cone, this long and this much wider for every step away from it
const draw = n => { n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d); n = Math.imul(n ^ n >>> 12, 0x297a2d39); return ((n ^ n >>> 15) >>> 0) / 4294967296; };
// Where the camera points: hold still, swing a bit one way or the other, hold still again
function aim(seed, t) {
  const TURN = .85, STEP = 1.25, n = Math.floor(t / STEP), q = Math.min(1, (t - n * STEP) / TURN); let a = draw(seed * 97 + 5) * 6.283;
  const swing = i => { const r = draw(seed * 97 + i * 31 + 11); return (r < .5 ? -1 : 1) * (.5 + (r * 2 % 1) * .75); };
  for (let i = 0; i < n; i++) a += swing(i); return a + swing(n) * q * q * (3 - 2 * q);
}
// Is x,y on the snow in the picture? The slope is seen from the side, so it is half as deep as it is wide.
export function filmed(m, x, y) {
  const dx = x - m.tip.x, dy = (y - m.tip.y) * 2, u = -(dx * Math.cos(m.a) + dy * Math.sin(m.a)), v = Math.abs(dx * Math.sin(m.a) - dy * Math.cos(m.a));
  return u > 0 && Math.hypot(u, v) < VIEW.long && v < u * VIEW.wide;
}
export const HAZARDS = {
  bar: { name: 'après-ski bar', len: 520 },
  boarders: { name: 'snowboard gang', len: 460, near: 400, yard: 215, call: 'DUDE!',
    parts: (h, t) => [0, 1, 2].map(i => { const q = t - i * .34; return { i, x: h.x + h.side * (-235 + 215 * q), y: h.y + 60 * q + i * 32, r: 11, tall: 40, dir: h.side }; }) },
  disguise: { name: 'paparazzi in disguise', len: 560 },
  plow: { name: 'snowplough tourists', len: 620, near: 440, yard: 200, call: 'SORRY!',
    parts: (h, t) => [0, 1, 2, 3, 4].map(i => ({ i, x: h.x + h.side * (i * 44 - 88) + Math.sin(t * 1.1 + i * .5) * 32, y: h.y + 60 + t * 105 + i * 25, r: 11, tall: 20 })) },
  hooks: { name: 'runaway ski lift', len: 640, yard: 175, clock: 1, call: 'UNHOOKED!',
    parts: (h, t) => [0, 1, 2, 3, 4, 5].map(i => { const u = (((i * 107 - t * 130) % 642) + 642) % 642; return { i, x: h.x + (u - 320) * .38 * h.side + Math.sin(t * 2.6 + i * 2) * 15, y: h.y + u, r: 10, tall: 50 }; }) },
  dog: { name: 'St Bernard', len: 420, near: 430, yard: 70 },
  groomer: { name: 'snow groomer', len: 700, near: 640, yard: 185, call: 'BEEP BEEP!',
    parts: (h, t) => h.lesson ? [0, 1, 2].map(i => ({ i, x: h.x + (i - 1) * 112, y: h.y + (i % 2) * 34 + Math.sin(t * 2 + i) * 5, r: 46, deep: 30, tall: 90 })) : [{ i: 0, x: h.x + Math.sin(t * .9) * 36 * h.side, y: h.y + 420 - t * 95, r: 46, deep: 30, tall: 90 }] },
  cannon: { name: 'snow cannon', len: 520 },
  // two of them, live. They point the camera here and there, in the same way every time, and whoever is in the picture is on the air
  influencer: { name: 'influencers', len: 420, near: 470, yard: 185, pass: 60, call: 'OFF CAMERA!',
    parts: (h, t) => [0, 1].flatMap(k => { const d = k ? 1 : -1, x = h.x + d * h.side * 62, y = h.y + 70 + k * 190, a = aim(Math.round(h.y) * 2 + k, t), at = q => ({ x: x + Math.cos(a) * q, y: y + Math.sin(a) * q * .5 });
      return [{ i: k * 4, x, y, r: 11, tall: 40, look: (Math.round(h.y) + k) % 3, tip: at(STICK), a }, ...[1, 2, 3].map(n => ({ i: k * 4 + n, ...at(22 + n * 14), r: 5, tall: 18, part: 1 }))]; }) },
  // a teacher and eight pupils, one long snake across the slope. Low enough to jump
  school: { name: 'ski school', len: 560, near: 470, yard: 215, call: 'PIZZA! FRIES!',
    parts: (h, t) => Array.from({ length: 9 }, (_, i) => { const q = t + 1.3 - i * .32; return { i, x: h.x - h.side * (q > 0 ? 205 * Math.cos(q * 1.05) : 205 - q * 120), y: h.y + 40 + Math.max(0, q) * 62, r: i ? 9 : 11, tall: i ? 22 : 40, dir: h.side * (Math.sin(Math.max(0, q) * 1.05) < 0 ? -1 : 1) }; }) },
  // out of the sauna, across the slope, into the hole in the ice
  sauna: { name: 'sauna club', len: 440, near: 460, yard: 200, call: 'NICE TOWEL!',
    parts: (h, t) => [0, 1, 2, 3].map(i => ({ i, u: (t - .9 - i * .25) * 250 })).filter(m => m.u > 0 && m.u < 460).map(m => ({ ...m, x: h.x + h.side * (m.u - 240), y: h.y + 70 + m.i * 62, r: 11, tall: 40, dir: h.side })) },
  // two forts, throwing in turn. Duck is not an option, but jump is
  snowball: { name: 'snowball war', len: 470, yard: 135, clock: 1, call: 'MISSED ME!',
    parts: (h, t) => [0, 1, 2, 3, 4].map(i => ({ i, u: (t * .75 + i * .2) % 1 / .72, d: i % 2 ? 1 : -1 })).filter(m => m.u < 1).map(m => ({ ...m, x: h.x + m.d * (m.u * 360 - 180), y: h.y + 60 + m.i * 75, r: 8, tall: 24, z: 10 + Math.sin(m.u * Math.PI) * 14 })) }
};
export const ALL = ['bar', 'boarders', 'disguise', 'plow', 'hooks', 'dog', 'groomer', 'cannon', 'influencer', 'school', 'sauna', 'snowball'];

function shuffle(list, seed) { const a = [...list]; let q = seed * 7919 + 13; for (let i = a.length - 1; i > 0; i--) { q = (q * 1103515245 + 12345) & 0x7fffffff; const j = q % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// Three a day. Within a round every one turns up equally often, and neighbouring days have nothing in common once there are eight or more.
export function hazardsFor(day) {
  const n = ALL.length, round = Math.floor(day / n), i = day % n, a = shuffle(ALL, round);
  return [...new Set([a[i], a[(i + 3) % n], a[(i + 5) % n], ...a])].slice(0, 3);
}
export const WIND = { a: 60, b: 420, push: 230 };
export const blowing = time => (time * .8) % 1 < .6;
