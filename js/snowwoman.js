/* What is left of the star after a crash: a snowwoman in sports glasses. Same units and renderers as skier.js. */
import Skier from './skier.js';

const { circ, cap } = Skier, INK = '#1c1235', R = Math.PI / 180;
export function snowwoman({ wob = 0, line = 4.6, small = false } = {}) {
  const out = []; let M = [1, 0, 0, 1, 0, 0];
  const at = (x, y, deg, fn) => { const k = M, c = Math.cos(deg * R), s = Math.sin(deg * R); M = [k[0] * c + k[2] * s, k[1] * c + k[3] * s, k[2] * c - k[0] * s, k[3] * c - k[1] * s, k[0] * x + k[2] * y + k[4], k[1] * x + k[3] * y + k[5]]; fn(); M = k; };
  const add = (d, f, s, w) => out.push({ d, f: f || null, s: s || null, w: w || 0, m: M }), det = (...a) => { if (!small) add(...a); };
  const group = l => { for (const [d] of l) add(d, INK, INK, line * 2); for (const [d, f] of l) add(d, f); };
  const hair = '#ffd84a', hairDark = '#f0a621', snow = '#ffffff', shade = '#cfdcf6';

  group([[cap(-20, -5, 9, -30, -2, 8), '#3436a8'], [cap(20, -5, 9, 30, -2, 8), '#3436a8']]);
  at(0, 0, wob * .4, () => {
    at(0, -104, wob * .7, () => {
      // hair refuses to stay inside
      group([['M-20 -60C-52 -58 -62 -30 -70 -8C-54 -14 -50 -16 -44 -8C-36 -22 -26 -34 -16 -40Z', hairDark], ['M20 -60C52 -58 62 -30 70 -8C54 -14 50 -16 44 -8C36 -22 26 -34 16 -40Z', hairDark]]);
      det('M-24 -56C-46 -50 -54 -32 -60 -16C-46 -30 -34 -40 -22 -46Z', hair); det('M24 -56C46 -50 54 -32 60 -16C46 -30 34 -40 22 -46Z', hair);
    });
    // stiff arms with her mittens still on
    for (const s of [-1, 1]) { group([[cap(s * 34, -98, 10, s * 72, -116 - wob * s * .8, 8), snow]]); group([[circ(s * 82, -121 - wob * s * .8, 10), '#ee1c36'], [cap(s * 72, -124 - wob * s * .8, 4, s * 76, -109 - wob * s * .8, 4), snow]]); }
    group([[circ(0, -43, 48, 43), snow], [circ(0, -98, 38, 35), snow]]);
    det('M47 -52C52 -22 26 0 0 0C-14 0 -26 -4 -34 -12C4 -4 34 -18 40 -64Z', shade); det('M37 -106C42 -82 24 -64 4 -63C22 -72 30 -88 30 -114Z', shade);
    add('M-30 -73Q0 -57 30 -73', null, shade, 5);
    for (const y of [-104, -87, -44, -26]) add(circ(0, y, 3.8), INK);
    at(0, -128, wob, () => {
      group([[circ(0, -28, 32, 30), snow]]); det('M31 -36C35 -14 16 2 -2 2C14 -6 24 -18 24 -44Z', shade);
      const g = 'M-29 -40C-13 -44 13 -44 29 -40C30 -30 24 -23 14 -22.5C7 -22.5 5 -28 2.500 -29Q0 -30 -2.500 -29C-5 -28 -7 -22.500 -14 -22.500C-24 -23 -30 -30 -29 -40Z';
      add(g, INK, INK, line * 1.5); add(g, '#ff8a1f'); add('M-29 -40C-13 -44 13 -44 29 -40Q29 -35 27 -31.500C13 -35 -13 -35 -27 -31.500Q-29 -35 -29 -40Z', '#f0367a'); det('M-20 -27L-15.500 -34', null, '#fff', 3.4);
      add('M-5 -17C-4 -22 4 -22 7 -17L36 -5Q14 -4 1 -8Q-6 -11 -5 -17Z', '#ff8c2b', INK, line * .7); det('M10 -15l2 4M18 -11.500l1.500 3', null, '#c9560c', 2);
      add(circ(-13, -5, 3.6, 3), INK);
      // the last lump from the tree
      add('M-27 -48C-26 -66 -10 -68 -4 -66C6 -72 24 -66 27 -48C18 -42 10 -50 0 -45C-10 -50 -18 -42 -27 -48Z', snow, INK, line * .9);
      add('M-6 -66C-12 -78 -4 -86 6 -84C0 -80 2 -74 4 -68Z', hair, INK, line * .7);
    });
  });
  return out;
}
