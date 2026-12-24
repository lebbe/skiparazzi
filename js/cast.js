// Everyone else on the mountain. All drawn with their feet at 0,0 in the same units as the skier (she is 237 tall).
import { INK, shape, flat, line, oval, put, limb, words } from './art.js';

const O = 9; // outline
// A person in full 1990s ski gear. Hands and feet are positions; everything else is wardrobe.
export function person(c, o = {}) {
  const { suit = '#ff3fa4', suit2 = '#ffe14d', pants = suit, skin = '#f2b48c', hair = '#6b3b22', glove = '#4b2fa8', boot = '#3b3a55', lean = 0, arms = [[-60, -96], [60, -96]], feet = [[-20, 0], [20, 0]], hip = [0, -86], head = 0,
    hat = '', hatC = '#12c4c9', shades = '', tash = 0, mullet = 0, mouth = 'smile', eyes = 1, bare = 0 } = o;
  feet.forEach((f, i) => { const s = i ? 1 : -1; limb(c, [[hip[0] + s * 13, hip[1]], [(hip[0] + s * 16 + f[0]) / 2 + s * 5, (hip[1] + f[1]) / 2], [f[0], f[1] - 12]], pants, 27, O * 2 - 4); oval(c, f[0] + s * 5, f[1] - 7, 19, 11, boot, O); });
  put(c, hip[0], hip[1], 1, lean, () => {
    const back = [], front = [];
    arms.forEach((a, i) => { const s = i ? 1 : -1, x = a[0] - hip[0], y = a[1] - hip[1], q = () => { limb(c, [[s * 27, -64], [(s * 27 + x) / 2 + s * 13, (y - 64) / 2 + 9], [x, y]], bare ? skin : suit, 20, O * 2 - 4); oval(c, x, y, 12, 12, glove, O - 1); }; (Math.abs(x) < 26 ? front : back).push(q); });
    if (mullet) shape(c, 'M-28 -112C-40 -84 -38 -62 -30 -54L-14 -64H14L30 -54C38 -62 40 -84 28 -112Z', hair, O);
    for (const q of back) q();
    shape(c, 'M-32 8C-36 -30 -41 -60 -30 -74Q0 -86 30 -74C41 -60 36 -30 32 8Q0 16 -32 8Z', suit, O);
    flat(c, 'M-37 -44L-18 -56L0 -43L18 -56L37 -44V-27L18 -39L0 -26L-18 -39L-36 -27Z', suit2); if (!bare) line(c, 'M0 -78V10', INK, 3);
    for (const q of front) q();
    put(c, 0, -104, 1, head, () => {
      flat(c, 'M-9 14H9V34H-9Z', skin); for (const s of [-1, 1]) oval(c, s * 27, 0, 6, 8, skin, O - 2);
      shape(c, 'M-26 -8C-27 -34 27 -34 26 -8C27 14 14 27 0 27C-14 27 -27 14 -26 -8Z', skin, O);
      if (mouth === 'open') { oval(c, 0, 15, 7, 8, '#7a1230', 4); } else if (mouth === 'grin') { shape(c, 'M-13 9Q0 14 13 9Q11 21 0 21Q-11 21 -13 9Z', '#fff', 4); } else if (mouth === 'flat') line(c, 'M-8 15H8', INK, 4); else line(c, 'M-10 11Q0 21 10 11', INK, 4.5);
      if (shades) { shape(c, 'M-27 -13H27Q28 4 13 4Q3 4 0 -4Q-3 4 -13 4Q-28 4 -27 -13Z', shades, 6); line(c, 'M-18 -3L-13 -10', '#fff', 3.4); }
      else if (eyes) for (const s of [-1, 1]) { oval(c, s * 10, -5, 5.5, 6.5, '#fff', 3.6); oval(c, s * 9, -4, 2.6, 3.2, INK, 0); } else for (const s of [-1, 1]) line(c, `M${s * 5} -4h${s * 10}`, INK, 4.4);
      oval(c, 0, 3, 5, 4.4, '#e58a70', 0); if (tash) shape(c, 'M0 7C-6 3 -14 6 -18 12C-8 15 -4 13 0 11C4 13 8 15 18 12C14 6 6 3 0 7Z', hair, 3);
      if (hat === 'bald') return;
      if (hat !== 'cap' && hat !== 'beanie') shape(c, 'M-28 -4C-34 -42 34 -42 28 -4C24 -18 12 -22 0 -20C-12 -22 -24 -18 -28 -4Z', hair, O - 1);
      if (hat === 'band') { shape(c, 'M-28 -12Q0 -22 28 -12L27 -23Q0 -33 -27 -23Z', hatC, 6); flat(c, 'M-10 -18l6 -8l6 8l6 -8l5 7', '#fff'); }
      if (hat === 'beanie') { shape(c, 'M-28 -9C-32 -48 32 -48 28 -9Q0 -20 -28 -9Z', hatC, O - 1); line(c, 'M-27 -13Q0 -24 27 -13', '#fff', 6); oval(c, 0, -41, 9, 9, '#fff', 6); }
      if (hat === 'cap') { shape(c, 'M-28 -10C-31 -42 31 -42 28 -10Q0 -20 -28 -10Z', hatC, O - 1); shape(c, 'M-26 -15C-44 -18 -52 -10 -50 -5C-40 -4 -34 -6 -25 -6Z', hatC, 6); }
      if (hat === 'tyrol') { shape(c, 'M-22 -18C-24 -48 -4 -54 2 -46C10 -54 24 -44 22 -18Z', '#3f7a4c', O - 1); shape(c, 'M-40 -14Q0 -32 40 -14Q0 -4 -40 -14Z', '#3f7a4c', 6); line(c, 'M-21 -22Q0 -30 21 -22', '#ffe14d', 5); shape(c, 'M16 -26C24 -52 36 -58 42 -56C40 -42 32 -30 20 -24Z', '#ee1c36', 5); }
    });
  });
}
export const board = (c, f = '#c6ff2e', f2 = '#ff3fa4') => { shape(c, 'M-92 -3Q-104 -18 -86 -17H86Q104 -18 92 -3Q86 7 70 7H-70Q-86 7 -92 -3Z', f, O); flat(c, 'M-56 -12L-30 2H-14L-40 -12ZM10 -12L36 2H52L26 -12Z', f2); };
export const GANG = [
  { suit: '#7a35e0', suit2: '#c6ff2e', pants: '#23b0a8', hat: 'cap', hatC: '#ee1c36', hair: '#e8c04a', mullet: 1, mouth: 'grin' },
  { suit: '#ff7a1a', suit2: '#12c4c9', pants: '#3a3a8c', hat: 'beanie', hatC: '#c6ff2e', skin: '#8d5a3c', shades: '#ffe14d' },
  { suit: '#c6ff2e', suit2: '#ff3fa4', pants: '#5b2a86', hat: 'band', hatC: '#ff3fa4', hair: '#b4442a', shades: '#12c4c9', mouth: 'open' }];
export function boarder(c, i, t = 0) { const w = Math.sin(t * 8 + i * 2) * 6; c.save(); c.rotate(.1); board(c, ['#c6ff2e', '#ff3fa4', '#12c4c9'][i], ['#ff3fa4', '#ffe14d', '#7a35e0'][i]); person(c, { ...GANG[i], feet: [[-40, -12], [40, -12]], hip: [-4, -74], lean: 14, arms: [[-78, -132 + w], [74, -104 - w]] }); c.restore(); }

export const mug = (c, x, y, k = 1, a = 0) => put(c, x, y, k, a, () => { line(c, 'M12 -22h12v18h-12', INK, 12); line(c, 'M12 -22h12v18h-12', '#dfe9ff', 5); shape(c, 'M-14 -30H14V0H-14Z', '#ffb52e', 7); shape(c, 'M-17 -28C-22 -42 -8 -46 -4 -40C2 -48 14 -46 14 -38C22 -38 20 -26 16 -26Z', '#fff', 6); });
export function table(c, look = 0) {
  for (const x of [-50, 50]) line(c, `M${x} -34L${x * 1.12} 2`, INK, 17), line(c, `M${x} -34L${x * 1.12} 2`, '#a8683a', 8);
  shape(c, 'M-72 -48H72L78 -32H-78Z', '#d9975a', O); line(c, 'M-60 -40H60', '#a8683a', 3);
  if (look === 1) { line(c, 'M0 -46V-150', INK, 13); line(c, 'M0 -46V-150', '#f4e9d6', 5); shape(c, 'M-86 -118Q0 -210 86 -118Q58 -130 43 -116Q22 -130 0 -116Q-22 -130 -43 -116Q-58 -130 -86 -118Z', '#ee1c36', O); flat(c, 'M-43 -116Q-34 -152 0 -164Q-20 -140 -14 -122Q-28 -126 -43 -116ZM43 -116Q34 -152 0 -164Q20 -140 14 -122Q28 -126 43 -116Z', '#fff'); }
  if (look === 4) return; // cleared
  mug(c, -40, -48, .9); if (look !== 2) mug(c, 34, -48, .9); if (look === 3) { shape(c, 'M-14 -50Q0 -64 14 -50Z', '#c97b34', 5); }
}
export function barrel(c) { shape(c, 'M-24 0C-34 -20 -34 -44 -24 -62H24C34 -44 34 -20 24 0Q0 6 -24 0Z', '#b06a35', O); oval(c, 0, -62, 24, 8, '#e0a262', 7); line(c, 'M-31 -20Q0 -12 31 -20M-31 -42Q0 -34 31 -42', '#6b6a8c', 6); }
export function tuba(c, t = 0) {
  const b = 1 + Math.sin(t * 9) * .04; person(c, { suit: '#fff6e0', suit2: '#fff6e0', pants: '#6b4a2a', glove: '#f2b48c', hat: 'tyrol', hair: '#b9793f', tash: 1, arms: [[-22, -118], [30, -112]], mouth: 'open' }); flat(c, 'M-24 -158l8 74h9l-8 -78zM24 -158l-8 74h-9l8 -78z', '#6b4a2a');
  put(c, 14, -120, b, 0, () => { line(c, 'M-16 -36Q40 -40 38 2Q34 34 0 30Q-24 26 -20 0', INK, 26); line(c, 'M-16 -36Q40 -40 38 2Q34 34 0 30Q-24 26 -20 0', '#ffcf3f', 13); line(c, 'M36 4V-66', INK, 28); line(c, 'M36 4V-66', '#ffcf3f', 15); shape(c, 'M8 -112Q36 -96 78 -118Q64 -70 48 -60H26Q18 -74 8 -112Z', '#ffcf3f', O); oval(c, 43, -114, 36, 11, '#b97a12', 7, -.09); });
}
export function snack(c, now, i) { const b = Math.sin(now * 5 + i) * 2; mug(c, 0, b - 6, .62); }
export function boombox(c) { line(c, 'M-44 -66Q0 -96 44 -66', INK, 12); shape(c, 'M-66 -62H66V0H-66Z', '#4a4a68', O); for (const x of [-38, 38]) { oval(c, x, -28, 22, 22, '#1c1235', 5); oval(c, x, -28, 10, 10, '#ff3fa4', 0); } shape(c, 'M-12 -44H12V-26H-12Z', '#c6ff2e', 4); line(c, 'M-10 -12H10', '#ffe14d', 6); }

// The paparazzo's idea of blending in
const face = (c, x, y, k) => put(c, x, y, k, 0, () => { oval(c, 0, 0, 27, 25, '#f0b48c', 7); for (const s of [-1, 1]) { oval(c, s * 9, -7, 6, 7, '#fff', 3.6); oval(c, s * 8, -6, 2.8, 3.6, INK, 0); line(c, `M${s * 3} -17L${s * 17} -20`, '#4a2c2a', 4.4); } shape(c, 'M0 6C-7 2 -15 5 -19 11C-10 16 -4 14 0 11C4 14 10 16 19 11C15 5 7 2 0 6Z', '#4a2c2a', 3); oval(c, 0, 1, 7, 6, '#ea8d74', 3.6); });
export const camera = (c, x, y, k, flash = 0, glint = 0) => put(c, x, y, k, 0, () => { if (flash > .02) { let d = ''; for (let i = 0; i < 18; i++) { const r = (i % 2 ? 42 : 96) * flash, a = i * Math.PI / 9; d += `${i ? 'L' : 'M'}${(r * Math.sin(a)).toFixed(1)} ${(-30 - r * Math.cos(a)).toFixed(1)}`; } shape(c, new Path2D(d + 'Z'), '#fff29a', 4); }
  shape(c, 'M-15 -36h30v14h-30z', '#6b6a8c', 7); shape(c, 'M-30 -22H30V18H-30Z', '#3b3a55', 8); flat(c, 'M-12 -33h24v8h-24z', flash > .02 ? '#fff' : '#c5cbe0'); oval(c, 0, -1, 17, 17, '#6b6a8c', 6); oval(c, 0, -1, 11, 11, '#231a44', 3); oval(c, -4, -5, 3.6, 3.6, '#bdf0ff', 0); if (glint > .02) flat(c, `M8 ${-10 - 20 * glint}L11 -13L${8 + 20 * glint} -10L11 -7L8 ${-10 + 20 * glint}L5 -7L${8 - 20 * glint} -10L5 -13Z`, '#fff'); });
// kind 1: a tree with feet. kind 2: a snowman with a moustache. up 0..1: how far he has given himself away
export function costume(c, kind, up = 0, flash = 0, glint = 0, open = 0) {
  const hop = up * 12; for (const s of [-1, 1]) { limb(c, [[s * 15, -26 - hop], [s * 18, -8]], '#4d4866', 13, 11); oval(c, s * 23, -6, 17, 9, '#352c4c', O - 1); }
  c.save(); c.translate(0, -hop);
  if (kind === 1) {
    shape(c, 'M0 -196L52 -112H32L68 -20Q0 0 -68 -20L-32 -112H-52Z', '#2fae7e', O); flat(c, 'M0 -196L52 -112H32L68 -20Q40 -12 14 -11Q26 -100 0 -196Z', '#1f8a64'); flat(c, 'M0 -196L28 -150Q0 -134 -28 -150Z', '#fff'); line(c, 'M0 -148V-14', '#1c1235', 3); for (const [x, y, f] of [[-34, -40, '#ee1c36'], [36, -52, '#ffe14d'], [-26, -84, '#ffe14d']]) oval(c, x, y, 7, 7, f, 4);
    if (up > .05 || open) { face(c, 0, -98, .95); if (!open) camera(c, 0, -62 - 32 * up, .82, flash); } else { oval(c, 0, -90, 12, 12, '#231a44', 6); oval(c, -4, -94, 3.6, 3.6, '#bdf0ff', 0); if (glint > .02) camera0(c, glint); }
  } else {
    shape(c, 'M-58 -56C-58 -96 58 -96 58 -56C58 -8 -58 -8 -58 -56Z', '#fff', O); oval(c, 0, -112, 40, 36, '#fff', O); flat(c, 'M52 -76C62 -34 20 -18 -6 -20C30 -34 40 -54 38 -84Z', '#cfdcf6'); line(c, 'M0 -92V-26', '#b9c8ee', 3); for (const y of [-74, -52]) oval(c, 0, y, 4.6, 4.6, INK, 0);
    for (const s of [-1, 1]) line(c, `M${s * 38} -110L${s * 74} -${128 + up * 30}M${s * 62} -${121 + up * 20}l${s * 14} 4`, INK, 7); face(c, 0, -120, .98); shape(c, 'M-2 -122L40 -114L-2 -112Z', '#ff8c2b', 5);
    shape(c, 'M-27 -146V-190H27V-146Z', '#3b3a55', O - 1); shape(c, 'M-42 -150H42V-140H-42Z', '#3b3a55', O - 2); flat(c, 'M-25 -160H25V-152H-25Z', '#ee1c36'); if (up > .05 && !open) camera(c, 0, -60 - 62 * up, .85, flash); else if (glint > .02) camera0(c, glint);
  }
  c.restore();
}
const camera0 = (c, g) => flat(c, `M8 ${-94 - 20 * g}L11 -97L${8 + 20 * g} -94L11 -91L8 ${-94 + 20 * g}L5 -91L${8 - 20 * g} -94L5 -97Z`, '#fff');

// Rental gear, no lessons
export const TOURISTS = [
  { suit: '#ff7a1a', suit2: '#ffe14d', pants: '#7a35e0', hat: 'beanie', hatC: '#ff3fa4', tash: 1, mouth: 'open' },
  { suit: '#12c4c9', suit2: '#fff', pants: '#12c4c9', hat: 'band', hatC: '#ffe14d', hair: '#e8c04a', shades: '#ff3fa4', mouth: 'open' },
  { suit: '#ff3fa4', suit2: '#c6ff2e', pants: '#2b2a78', hat: 'beanie', hatC: '#c6ff2e', skin: '#a86b48', mouth: 'flat' },
  { suit: '#ffe14d', suit2: '#ee1c36', pants: '#23b0a8', hat: 'cap', hatC: '#7a35e0', hair: '#3a2a22', mouth: 'open' },
  { suit: '#7a35e0', suit2: '#ff7a1a', pants: '#ff3fa4', hat: 'band', hatC: '#12c4c9', hair: '#b4442a', tash: 1, shades: '#ffe14d', mouth: 'flat' }];
export function plough(c, i, t = 0) { // arms out, tips together, eyes shut
  const w = Math.sin(t * 6 + i * 1.7); for (const s of [-1, 1]) { put(c, s * 33, -4, 1, s * 62, () => { shape(c, 'M-62 -7H52Q74 -4 74 0Q74 5 52 8H-62Z', ['#ee1c36', '#ffe14d'][i % 2], O - 1); }, s); }
  person(c, { ...TOURISTS[i % 5], feet: [[-34, -6], [34, -6]], hip: [w * 5, -76], lean: w * 7, arms: [[-80, -128 - w * 14], [80, -128 + w * 14]] }); if (i === 0) { put(c, 0, -112, 1, 0, () => shape(c, 'M-15 -10H15V20H-15Z', '#fff', 5)); }
}
// The T-bar: a cable overhead, a pole and something to catch her by. Hangs from 0,-230.
export function hook(c, a = 0) { put(c, 0, -230, 1, a, () => { shape(c, 'M-13 -12H13V14H-13Z', '#6b6a8c', 7); line(c, 'M0 14V176', INK, 17); line(c, 'M0 14V176', '#c5cbe0', 8); line(c, 'M0 60V120', '#ffe14d', 8); shape(c, 'M-50 172H50V192H-50Z', '#ee1c36', O - 1); }); }
export function dog(c, { run = 0, tongue = 1, sit = 0, look = 0 } = {}) { // facing right
  const s = Math.sin(run * 14) * 16, F = '#a9622f', W = '#fff7ea', D = '#5b3522'; shape(c, `M-78 -78C-120 -${92 + s} -124 -${122 + s} -106 -${128 + s}C-100 -108 -88 -100 -68 -96Z`, F, O);
  const leg = (x, k) => { limb(c, [[x, -52], [x + k, -10]], W, 20, 14); oval(c, x + k + 5, -7, 16, 9, W, O - 1); }; if (!sit) { leg(-52, s); leg(48, -s); }
  c.save(); if (sit) { c.rotate(-.35); c.translate(8, -14); } shape(c, 'M-84 -70C-92 -112 60 -124 78 -84C84 -44 50 -34 0 -34C-50 -34 -80 -40 -84 -70Z', F, O); flat(c, 'M-40 -38C-20 -58 40 -60 72 -56C62 -38 30 -36 0 -36Z', W); c.restore(); if (sit) { leg(-40, 14); leg(44, 8); } else { leg(-66, -s); leg(62, s); }
  put(c, 84, -112, 1, look, () => { shape(c, 'M-36 -34C-30 -56 34 -58 40 -30C64 -26 70 -4 54 6C40 26 -10 28 -28 12C-42 0 -44 -18 -36 -34Z', W, O); flat(c, 'M-34 -36C-28 -54 0 -56 8 -50C2 -30 -8 -10 -30 6C-42 -4 -42 -20 -34 -36ZM22 -50C34 -46 40 -36 38 -26C30 -26 24 -36 22 -50Z', F); shape(c, 'M-30 -40C-56 -36 -58 2 -44 14C-28 10 -22 -14 -20 -34Z', D, O - 1);
    if (tongue) { shape(c, 'M22 12C20 40 30 52 42 46C52 38 46 20 42 8Z', '#ff6f86', 6); } oval(c, 56, -14, 11, 9, INK, 0); oval(c, 12, -24, 6, 7, INK, 0); oval(c, 14, -26, 2, 2, '#fff', 0); line(c, 'M-2 6Q26 20 50 0', INK, 5); });
  shape(c, 'M44 -84C56 -70 86 -68 98 -80L100 -70C86 -56 54 -58 40 -74Z', '#ee1c36', 6); put(c, 72, -52, 1, 6, () => { shape(c, 'M-26 -16C-32 -6 -32 6 -26 16H26C32 6 32 -6 26 -16Z', '#b06a35', O - 1); line(c, 'M-14 -16V16M14 -16V16', '#6b6a8c', 6); flat(c, 'M-4 -9H4V-3H10V5H4V11H-4V5H-10V-3H-4Z', '#fff'); });
}

// The groomer comes uphill, so she sees the front: blade, lights and a driver who has been up since four
export function groomer(c, t = 0, who = 1) {
  const b = Math.sin(t * 22) * 1.5; c.save(); c.translate(0, b);
  for (const s of [-1, 1]) { shape(c, `M${s * 96} -10H${s * 140}Q${s * 150} -40 ${s * 140} -86H${s * 96}Z`, '#3b3a55', O + 1); for (let i = 0; i < 4; i++) { const y = -18 - ((i * 19 + t * 60) % 76); line(c, `M${s * 100} ${y}H${s * 140}`, '#8b89ad', 6); } }
  shape(c, 'M-98 -34H98V-108Q0 -120 -98 -108Z', '#ee1c36', O + 1); flat(c, 'M-94 -58H94V-46H-94Z', '#ffe14d'); shape(c, 'M-66 -108L-56 -196H56L66 -108Z', '#ee1c36', O + 1); shape(c, 'M-52 -118L-45 -184H45L52 -118Z', '#bdf0ff', O - 2); flat(c, 'M-46 -124L-40 -178H-22L-34 -124Z', '#fff');
  if (who) { oval(c, 0, -142, 19, 19, '#f0b48c', 6); shape(c, 'M-20 -148C-22 -170 22 -170 20 -148Z', '#3f7a4c', 5); for (const s of [-1, 1]) line(c, `M${s * 4} -146h${s * 9}`, INK, 4); shape(c, 'M0 -138C-6 -142 -14 -138 -16 -133C-8 -130 -4 -132 0 -134C4 -132 8 -130 16 -133C14 -138 6 -142 0 -138Z', '#6b3b22', 3); }
  for (const s of [-1, 1]) { oval(c, s * 74, -84, 14, 14, '#fff6b0', 7); oval(c, s * 40, -206, 11, 9, '#fff6b0', 6); } oval(c, 0, -206, 12, 10, Math.sin(t * 7) > 0 ? '#ff9d1f' : '#c96a00', 6); c.restore();
  shape(c, 'M-160 -6Q-150 -48 -140 -50H140Q150 -48 160 -6Q0 10 -160 -6Z', '#ffb52e', O + 1); for (let x = -120; x <= 120; x += 40) line(c, `M${x} -44L${x * 1.04} -6`, '#d9860f', 7);
}
// The snow cannon points right
export function cannon(c, t = 0, on = 1) {
  for (const x of [-34, 30]) line(c, `M0 -58L${x} -2`, INK, 20), line(c, `M0 -58L${x} -2`, '#c5cbe0', 9); shape(c, 'M-22 -10H22V4H-22Z', '#6b6a8c', O - 1);
  put(c, 0, -92, 1, -10 + (on ? Math.sin(t * 30) : 0), () => { shape(c, 'M-62 -34Q-76 0 -62 34L58 48V-48Z', '#ffe14d', O + 1); flat(c, 'M-20 -40L0 -42V42L-20 40Z', INK); shape(c, 'M58 -52H76V52H58Z', '#ee1c36', O); line(c, 'M-62 -20H-40M-64 0H-38M-62 20H-40', INK, 6); });
}

// ---- influencers, ski school, sauna club, snowball war ----
export const heart = (c, x, y, k, f = '#ff3f6c', w = 6) => put(c, x, y, k, 0, () => shape(c, 'M0 18C-34 -4 -24 -32 0 -15C24 -32 34 -4 0 18Z', f, w));
export const phone = (c, x, y, k = 1, a = 0) => put(c, x, y, k, a, () => { shape(c, 'M-13 -24H13V24H-13Z', '#2b2a44', 8); flat(c, 'M-9 -19H9V17H-9Z', '#8fe0f0'); flat(c, 'M-7 17L0 2L8 17Z', '#fff'); });
export const STARLETS = [{ suit: '#ff9ac4', suit2: '#ffffff', pants: '#ff9ac4', hair: '#4a2536', mullet: 1, shades: '#7a35e0', glove: '#ffffff', mouth: 'grin' }, { suit: '#bfa6ff', suit2: '#ffe14d', pants: '#bfa6ff', hair: '#1f1b2e', mullet: 1, skin: '#a86b48', shades: '#ff3fa4', glove: '#ffffff', mouth: 'grin' }];
// tip: where the phone is, in the same units, seen from her feet
export function influencer(c, i, tip = [150, -60], t = 0) {
  const far = tip[1] < -36, d = Math.hypot(tip[0], tip[1] + 100) || 1, hand = [tip[0] / d * 58, -100 + (tip[1] + 100) / d * 40], stick = () => { line(c, `M${hand[0].toFixed(1)} ${hand[1].toFixed(1)}L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}`, INK, 15); line(c, `M${hand[0].toFixed(1)} ${hand[1].toFixed(1)}L${tip[0].toFixed(1)} ${tip[1].toFixed(1)}`, '#ff3fa4', 7); phone(c, tip[0], tip[1], 1.25, tip[0] * .12); };
  if (far) stick(); const right = tip[0] > 0; person(c, { ...STARLETS[i % 2], head: right ? 7 : -7, arms: right ? [[-52, -138 + Math.sin(t * 5) * 6], hand] : [hand, [52, -138 + Math.sin(t * 5) * 6]] }); if (!far) stick();
}
const VEST = ['#7a35e0', '#12c4c9', '#ee1c36', '#3456d8', '#ff3fa4', '#2f8f5a', '#4b2fa8', '#ff7a1a'];
export function kid(c, i, t = 0, o = {}) {
  const w = Math.sin(t * 7 + i * 1.3); if (o.skis !== 0) for (const s of [-1, 1]) put(c, s * 17, -3, 1, s * 64, () => shape(c, 'M-34 -5H28Q42 -3 42 0Q42 4 28 6H-34Z', VEST[(i + 3) % 8], 7), s);
  put(c, 0, 0, .64, 0, () => { person(c, { suit: '#ffe14d', suit2: '#ff7a1a', pants: VEST[i % 8], hat: 'beanie', hatC: VEST[(i + 2) % 8], hair: ['#e8c04a', '#6b3b22', '#1f1b2e', '#b4442a'][i % 4], skin: ['#f2b48c', '#8d5a3c', '#f6c9a4', '#c98a5e'][i % 4], mouth: ['smile', 'open', 'grin'][i % 3], arms: [[-58, -112 - w * 16], [58, -112 + w * 16]], ...o }); });
}
export const teacher = (c, o = {}) => person(c, { suit: '#ee1c36', suit2: '#ffffff', pants: '#26264a', hat: 'band', hatC: '#ee1c36', hair: '#e8c04a', shades: '#ff8a1f', mouth: 'smile', arms: [[-64, -96], [58, -186]], ...o });
const TOWEL = ['#ffffff', '#12c4c9', '#ff9ac4', '#ffe14d'];
export function bather(c, i, o = {}) {
  const skin = ['#f6b9a0', '#8d5a3c', '#f2b48c', '#c98a5e'][i % 4]; person(c, { suit: skin, suit2: skin, pants: skin, skin, glove: skin, boot: skin, bare: 1, hair: ['#b4442a', '#1f1b2e', '#c5cbe0', '#6b3b22'][i % 4], tash: i % 2 === 0 ? 1 : 0, hat: ['', 'band', 'bald', ''][i % 4], hatC: '#fff', mouth: 'open', ...o });
  const [hx, hy] = o.hip || [0, -86]; put(c, hx, hy, 1, (o.lean || 0) * .4, () => { shape(c, 'M-37 -10Q0 0 37 -10L42 44Q0 54 -42 44Z', TOWEL[i % 4], O); line(c, 'M-39 30Q0 40 39 30', i % 4 ? '#ffffff' : '#ee1c36', 6); });
}
export function sprinter(c, i, t = 0) { const w = Math.sin(t * 17 + i * 2) * 1; bather(c, i, { hip: [4, -84], lean: 12, feet: [[-14 + w * 34, -Math.max(0, w) * 26], [14 - w * 34, -Math.max(0, -w) * 26]], arms: [[-52 + w * 10, -96 - w * 26], [66, -110 + w * 26]] }); for (const s of [0, 1, 2]) line(c, `M${-56 - s * 16} ${-150 - s * 26}q-10 -10 0 -20`, '#ffffff', 7); }
export function hut(c, t = 0) {
  for (let i = 0; i < 3; i++) { const q = (t * .4 + i / 3) % 1; c.globalAlpha *= .8 - q * .7; oval(c, 44 + Math.sin(q * 5 + i) * 10, -250 - q * 90, 14 + q * 16, 13 + q * 14, '#ffffff', 0); c.globalAlpha = 1; }
  shape(c, 'M30 -200V-250H60V-190Z', '#8b92b5', O); shape(c, 'M-78 0V-130H78V0Z', '#b06a35', O); for (const y of [-26, -52, -78, -104]) line(c, `M-74 ${y}H74`, '#7d4722', 5); shape(c, 'M-100 -122L0 -222L100 -122L84 -106L0 -190L-84 -106Z', '#ffffff', O); flat(c, 'M-60 -132L0 -190L60 -132Z', '#c97b34'); shape(c, 'M-26 0V-88H26V0Z', '#5b3522', 7); oval(c, 14, -42, 4, 4, '#ffe14d', 0); c.textAlign = 'center'; words(c, 'SAUNA', 0, -118, 32); c.textAlign = 'left';
}
export function hole(c, t = 0) {
  oval(c, 0, 0, 92, 36, '#dff4ff', O); oval(c, 0, 2, 74, 26, '#2c7fb8', 6); const w = Math.sin(t * 3) * 6; line(c, `M${-40 + w} 4q12 -7 24 0M${8 - w} 12q12 -7 24 0`, '#a9e6ff', 5); for (const x of [40, 62]) line(c, `M${x} 18V-46`, INK, 15), line(c, `M${x} 18V-46`, '#d9975a', 7); for (const y of [-30, -10]) line(c, `M40 ${y}H62`, '#d9975a', 7);
}
export function fort(c, look = 0, side = 1, t = 0) {
  const up = Math.sin(t * 4.7 + side) * 12; put(c, 0, -46 - up * .4, .82, 0, () => person(c, side > 0 ? { ...GANG[look % 3], arms: [[-52, -96], [60, -172 + up]] } : { ...TOURISTS[look % 5], arms: [[-60, -172 + up], [52, -96]] }));
  shape(c, 'M-76 0V-52H-46V-68H-18V-52H18V-68H46V-52H76V0Q0 12 -76 0Z', '#ffffff', O); line(c, 'M-72 -26H72M-34 -50V-28M16 -50V-28M-54 -24V0M-8 -24V4M40 -24V0', '#b9c8ee', 5); line(c, 'M-62 -52V-130', INK, 12); line(c, 'M-62 -52V-130', '#d9975a', 5); shape(c, 'M-62 -130L-14 -116L-62 -98Z', side > 0 ? '#ff3fa4' : '#12c4c9', 7);
}
export const snowball = (c, r = 20) => { oval(c, 0, 0, r, r, '#ffffff', 8); line(c, `M${-r * .4} ${r * .5}Q${r * .4} ${r * .6} ${r * .6} ${-r * .1}`, '#b9c8ee', 5); };
