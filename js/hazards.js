// Who and what else is on the mountain today. Pure rules: where things are, how they move, how big they are.
// parts() gives the moving pieces t seconds after the player set them off (or by the clock, for things that never stop).
export const HAZARDS = {
  bar: { name: 'après-ski terrace', len: 520 },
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
  cannon: { name: 'snow cannon', len: 520 }
};
export const ALL = ['bar', 'boarders', 'disguise', 'plow', 'hooks', 'dog', 'groomer', 'cannon'];

function shuffle(list, seed) { const a = [...list]; let q = seed * 7919 + 13; for (let i = a.length - 1; i > 0; i--) { q = (q * 1103515245 + 12345) & 0x7fffffff; const j = q % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// Three a day. Within a round every one turns up equally often, and neighbouring days have nothing in common once there are eight.
export function hazardsFor(day) {
  const n = ALL.length, round = Math.floor(day / n), i = day % n, a = shuffle(ALL, round);
  return [...new Set([a[i], a[(i + 3) % n], a[(i + 5) % n], ...a])].slice(0, 3);
}
export const WIND = { a: 60, b: 420, push: 230 };
export const blowing = time => (time * .8) % 1 < .6;
