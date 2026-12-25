// The influencers: one-piece ski suits, big hair, bigger glasses. Feet at 0,0, about 200 units tall, like everyone in cast.js.
import { INK, shape, flat, line, oval, put, limb } from './art.js';

const O = 9;
export const STARLETS = [
  { print: 'flake', suit: '#d8203c', suit2: '#ffffff', hair: '#5a3020', hair2: '#8a4f33', skin: '#f2b48c', shades: '#2b2a44', glint: '#ffb14a', glove: '#26264a', boot: '#ffffff', belt: '#26264a', buckle: '#ffffff', hat: 'pom', hatC: '#fff3dc', lip: '#c4163a' },
  { print: 'check', suit: '#ffffff', suit2: '#26357a', suit3: '#ee1c36', hair: '#1f1b2e', hair2: '#4a3f63', skin: '#a86b48', shades: '#ff3fa4', glint: '#ffd3ea', glove: '#ffc2dd', boot: '#ffffff', belt: '#ee1c36', buckle: '#ffe14d', hat: 'fur', hatC: '#ffffff', lip: '#d61f55', bag: 1 },
  { print: 'zip', suit: '#2450e0', suit2: '#1a3ab0', hair: '#f3cf6b', hair2: '#d9a53c', skin: '#f6c39c', shades: '#1f1b2e', glint: '#8fa3dc', glove: '#1f1b2e', boot: '#2b2a44', belt: '#1a3ab0', buckle: '#ffd21f', hat: '', lip: '#e0486a' }];

// what is printed on the cloth, at one spot of it
const flake = (c, x, y, r, f) => { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + .52; line(c, `M${(x - Math.cos(a) * r).toFixed(1)} ${(y - Math.sin(a) * r).toFixed(1)}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`, f, r * .52); } };
const check = (c, x, y, r, f) => flat(c, `M${x - r} ${y - r * .5}H${x - r * .1}V${y - r}H${x + r * .5}V${y - r * .1}H${x + r}V${y + r * .5}H${x + r * .1}V${y + r}H${x - r * .5}V${y + r * .1}H${x - r}Z`, f);
// a row of prints along a sleeve or a leg
function along(c, o, pts, from, to, n, r, side = 0) {
  if (o.print === 'zip') { return; }
  const L = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), all = L.reduce((a, b) => a + b, 0);
  for (let k = 0; k < n; k++) { let u = (from + (to - from) * (k + .5) / n) * all, i = 0; while (i < L.length - 1 && u > L[i]) u -= L[i++];
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], l = L[i] || 1, q = u / l, nx = -(by - ay) / l, ny = (bx - ax) / l, w = side * (k % 2 ? 1 : -1), x = ax + (bx - ax) * q + nx * w, y = ay + (by - ay) * q + ny * w;
    if (o.print === 'flake') flake(c, x, y, r, o.suit2); else { check(c, x, y, r, k % 3 === 2 ? o.suit3 : o.suit2); if (side) check(c, x - nx * w * 2, y - ny * w * 2 + r * .9, r * .8, k % 3 === 0 ? o.suit3 : o.suit2); } }
}
const fur = (c, d, f) => { shape(c, d, f, O - 1); };

// i: which of them, or her own wardrobe. arms and feet: where the hands and the feet are, as for cast.person. sign: the free hand makes a V
export function starlet(c, i, own = {}) {
  const o = { arms: [[-46, -78], [46, -78]], feet: [[-15, 0], [17, 0]], hip: [0, -88], lean: 0, head: 0, mouth: 'grin', glasses: 1, sign: 0, ...(typeof i === 'object' ? i : STARLETS[i % 3]), ...own }, [hx, hy] = o.hip;
  const legs = o.feet.map((f, k) => { const s = k ? 1 : -1; return [[hx + s * 11, hy + 4], [(hx + s * 15 + f[0]) / 2 + s * 3, (hy + f[1]) / 2], [f[0], f[1] - 20]]; });
  legs.forEach((l, k) => { const s = k ? 1 : -1, [x, y] = o.feet[k]; // boots first, then the legs over them
    shape(c, `M${x - 12} ${y - 25}H${x + 12}L${x + 13 + s * 3} ${y - 10}Q${x + 17 + s * 7} ${y + 1} ${x + 9 + s * 6} ${y + 2}H${x - 9 + s * 6}Q${x - 17 + s * 7} ${y + 1} ${x - 13 + s * 3} ${y - 10}Z`, o.boot, O); line(c, `M${x - 10} ${y - 12}h20`, o.boot === '#ffffff' ? '#c5cbe0' : '#ee1c36', 4);
    limb(c, l, o.suit, 22, O * 2 - 4); });
  legs.forEach(l => along(c, o, l, .12, .97, 4, 5.4, o.print === 'check' ? 5 : 3));
  if (o.print === 'zip') legs.forEach((l, k) => { const s = k ? 8 : -8; line(c, 'M' + l.map(q => `${q[0] + s} ${q[1]}`).join('L'), o.suit2, 4); });
  put(c, hx, hy, 1, o.lean, () => {
    const local = o.arms.map((a, k) => { const s = k ? 1 : -1, x = a[0] - hx, y = a[1] - hy, X = s * 23, Y = -58, d = Math.hypot(x - X, y - Y), b = Math.sqrt(Math.max(0, 36 * 36 - d * d / 4)), up = y < Y - 14 ? -1 : 1; return { s, x, y, pts: [[X, Y], [(X + x) / 2 + s * Math.min(b, 22) * Math.abs((y - Y) / (d || 1)), (Y + y) / 2 + Math.min(b, 22) * up * .5 * Math.abs((x - X) / (d || 1)) + 3], [x, y]], over: Math.abs(x) < 24 && y > -84 }; });
    const arm = q => { limb(c, q.pts, o.suit, 16, O * 2 - 4); along(c, o, q.pts, .2, .85, 3, 4.4, o.print === 'check' ? 3 : 1.5);
      if (o.sign === q.s) { for (const g of [-5, 6]) limb(c, [[q.x + g * .4, q.y - 4], [q.x + g * 1.5, q.y - 21]], o.glove, 6, 7); }
      oval(c, q.x, q.y, 10.5, 10.5, o.glove, O - 1); };
    // hair down the back
    put(c, 0, -98, 1, o.head * .5, () => shape(c, 'M-27 -6C-40 14 -28 26 -38 46C-32 58 -14 56 -10 44H10C14 56 32 58 38 46C28 26 40 14 27 -6Z', o.hair, O));
    for (const q of local) if (!q.over) arm(q);
    // the suit: shoulders, waist, hips
    const body = 'M-23 -66C-31 -62 -31 -50 -25 -40C-19 -30 -16 -26 -17 -18C-19 -8 -26 -2 -25 9Q0 17 25 9C26 -2 19 -8 17 -18C16 -26 19 -30 25 -40C31 -50 31 -62 23 -66Q0 -74 -23 -66Z';
    shape(c, body, o.suit, O); flat(c, 'M-21 4H21L19 17Q8 12 0 17Q-8 12 -19 17Z', o.suit); // one piece: no hem
    if (o.print === 'flake') for (const [x, y, r] of [[-15, -48, 6], [14, -52, 5.4], [1, -33, 5], [-12, 1, 5.6], [12, 3, 5.6]]) flake(c, x, y, r, o.suit2);
    if (o.print === 'check') [[-16, -54], [16, -54], [-5, -46], [6, -36], [-15, -39], [16, -42], [-17, 0], [-6, 5], [6, 1], [16, 5]].forEach(([x, y], k) => check(c, x, y, 5, k % 3 === 1 ? o.suit3 : o.suit2));
    if (o.print === 'zip') { line(c, 'M-19 -40Q-10 -32 -2 -38M19 -40Q10 -32 2 -38', o.suit2, 3.4); shape(c, 'M-9 -70L0 -52L9 -70Z', o.skin, 4); line(c, 'M0 -52V-22', INK, 6); line(c, 'M0 -52V-22', o.buckle, 3); }
    shape(c, 'M-17.500 -22Q0 -17 17.500 -22L18.500 -13Q0 -8 -18.500 -13Z', o.belt, 5);
    if (o.bag) shape(c, 'M-13 -22Q0 -26 13 -22Q17 -8 9 -4Q0 -1 -9 -4Q-17 -8 -13 -22Z', o.belt, 6), line(c, 'M-8 -17Q0 -14 8 -17', o.buckle, 3); else shape(c, 'M-6 -21H6V-10H-6Z', o.buckle, 4);
    for (const q of local) if (q.over) arm(q);
    put(c, 0, -96, 1, o.head, () => {
      flat(c, 'M-7 14H7V32Q0 37 -7 32Z', o.skin); line(c, 'M-7 25Q0 30 7 25', '#1c123533', 5);
      if (o.print !== 'zip') shape(c, 'M-15 27Q0 35 15 27L14 37Q0 44 -14 37Z', o.print === 'check' ? '#ffffff' : o.suit, 6);
      shape(c, 'M-23 -8C-24 -32 24 -32 23 -8C23 8 13 25 0 25C-13 25 -23 8 -23 -8Z', o.skin, O);
      for (const s of [-1, 1]) oval(c, s * 15, 8, 5, 3.4, '#ff5a6e55', 0);
      if (o.mouth === 'open') oval(c, 0, 14, 6, 7.5, '#7a1230', 4.4); else if (o.mouth === 'flat') line(c, 'M-7 16Q0 11 7 16', INK, 4.4); else if (o.mouth === 'pout') shape(c, 'M-7 13C-6 8 -2 9 0 11C2 9 6 8 7 13C6 19 -6 19 -7 13Z', o.lip, 3.6);
      else { shape(c, 'M-11 9Q0 13 11 9Q9 20 0 20Q-9 20 -11 9Z', '#fff', 4.4); line(c, 'M-9 18Q0 24 9 18', o.lip, 3); }
      if (o.glasses) { shape(c, 'M-24 -13Q0 -18 24 -13C27 2 14 7 7 3Q0 -4 -7 3C-14 7 -27 2 -24 -13Z', o.shades, 6); line(c, 'M-17 -4L-11 -11M10 -3L15 -9', o.glint, 3.6); }
      else for (const s of [-1, 1]) { oval(c, s * 10, -4, 5.4, 6.6, '#fff', 3.6); oval(c, s * 9.4, -3, 3, 3.8, INK, 0); line(c, `M${s * 5} -10Q${s * 11} -14 ${s * 18} -9`, INK, 4); }
      // hair round the face, then what is on the head
      shape(c, 'M0 -31C-34 -36 -36 -6 -29 12C-31 24 -35 32 -28 42C-18 34 -22 14 -21 -4C-16 -14 -8 -20 4 -22C14 -18 19 -12 21 -4C22 14 18 34 28 42C35 32 31 24 29 12C36 -6 34 -36 0 -31Z', o.hair, O - 1); line(c, 'M-26 -4Q-29 14 -28 30M26 -4Q29 14 28 30', o.hair2, 3.4);
      if (!o.hat) { shape(c, 'M7 -33C-22 -46 -40 -22 -32 6C-27 -6 -12 -12 7 -33C14 -16 27 -8 32 6C40 -24 26 -40 7 -33Z', o.hair, 6); line(c, 'M-2 -31Q-20 -26 -26 -10M14 -28Q25 -20 28 -9', o.hair2, 3.4); line(c, 'M-8 -36Q-20 -34 -26 -25', '#fff3b8', 4); }
      if (o.hat === 'pom') { shape(c, 'M-28 -12C-32 -50 32 -50 28 -12Q0 -23 -28 -12Z', o.hatC, O - 1); line(c, 'M-13 -36Q-17 -28 -17 -22M0 -40V-25M13 -36Q17 -28 17 -22', '#d9b98a', 3.4); shape(c, 'M-30 -9Q0 -22 30 -9L29 -20Q0 -32 -29 -20Z', o.hatC, 6); oval(c, 0, -47, 12, 11, o.hatC, O - 2); }
      if (o.hat === 'fur') { for (const s of [-1, 1]) fur(c, `M${s * 21} -20C${s * 36} -24 ${s * 44} -8 ${s * 41} 4C${s * 43} 18 ${s * 32} 25 ${s * 27} 17C${s * 20} 12 ${s * 24} -4 ${s * 21} -20Z`, o.hatC); fur(c, 'M-34 -11C-45 -22 -37 -37 -29 -36C-27 -50 -9 -54 0 -49C9 -54 27 -50 29 -36C37 -37 45 -22 34 -11C24 -15 16 -10 8 -16C2 -10 -6 -11 -11 -16C-18 -10 -26 -15 -34 -11Z', o.hatC); line(c, 'M-24 -28l6 7M-6 -36l4 9M14 -34l-3 9M29 -24l-5 5M-34 2l5 4M34 2l-5 4', '#c5cbe0', 4); }
    });
  });
}
// The phone: its screen, or the back with the lens and a red light
export function camera(c, x, y, k = 1, a = 0, back = 0, on = 1) {
  put(c, x, y, k, a, () => { c.beginPath(); c.roundRect(-15, -26, 30, 52, 7); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.fillStyle = back ? '#ff9ac4' : '#2b2a44'; c.fill();
    if (back) { oval(c, -5, -15, 6.5, 6.5, '#2b2a44', 3); oval(c, -6, -16, 2.2, 2.2, '#8fe0f0', 0); } else { flat(c, 'M-11 -21H11V21H-11Z', '#8fe0f0'); flat(c, 'M-11 21L0 4L11 21Z', '#fff'); }
    if (on) oval(c, back ? 7 : 6, -15, 4, 4, '#ee1c36', back ? 3 : 0); });
}
// On the slope. tip: where the phone is, seen from her feet. She faces it, and shows us the back of it when it is on our side.
export function influencer(c, i, tip = [120, -96], t = 0) {
  const side = tip[0] < 0 ? -1 : 1, near = tip[1] > -92, sx = side * 23, sy = -146, d = Math.hypot(tip[0] - sx, tip[1] - sy) || 1, r = Math.min(50, d * .6), hand = [sx + (tip[0] - sx) / d * r, sy + (tip[1] - sy) / d * r], free = [-side * 50, -158 + Math.sin(t * 4) * 4], q = `M${hand.map(v => v.toFixed(1)).join(' ')}L${tip.map(v => v.toFixed(1)).join(' ')}`;
  const stick = () => { line(c, q, INK, 14); line(c, q, '#ff3fa4', 6.4); camera(c, tip[0], tip[1], 1.2, tip[0] * .1, near, Math.floor(t * 2.5) % 2 === 0); };
  if (!near) stick(); starlet(c, i, { head: side * 7, lean: -side * 3, sign: -side, arms: side > 0 ? [free, hand] : [hand, free] }); if (near) { stick(); oval(c, hand[0], hand[1], 10.5, 10.5, STARLETS[i % 3].glove, O - 1); }
}
