// Sets and extras for the photos: the figures, the backdrops, and everyone who lives on this mountain.
import Skier from './skier.js';
import { isHim } from './who.js';
import Paparazzo from './paparazzo.js';
import * as cast from './cast.js';
import { INK, shape, flat, line, oval, put, limb } from './art.js';

// Everything here is drawn on a 1000 x 1000 picture.
export const her = (c, pose, x, y, h, a = 0) => put(c, x, y, 1, a, () => Skier.draw(c, { ...Skier.POSES.pose, ...pose }, 0, 0, h, { line: 4.4 }));
// Where one of her hands ends up in the photo: side -1 is the one to the left. For things she holds.
export function hand(pose, side, x, y, h) {
  const p = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = p.lean * Math.PI / 180, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = p.hipX + (side < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (side < 0 ? p.handLy : p.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * q) * h / 237, y + (y0 + dy * q) * h / 237];
}
// A hand closed round something, seen as we see it when the one who holds it faces us: the palm is towards us, behind the thing held.
// The fingers come round it from the far side, their tips point back at the wrist, and the thumb lies across them. The thing held runs up
// and down, thumb side up; turn it with a. side: which way the arm is, 1 is right. cuff: how far the arm is turned down from that.
export const fist = (c, x, y, k, a = 0, side = 1, f = '#ee1c36', light = '#ff8d92', w = 4.4, cuff = f === '#ee1c36' ? 0 : null, thumb = 1) => put(c, x, y, k, a, () => {
  c.lineWidth = w; c.strokeStyle = INK; if (cuff !== null) { c.save(); c.rotate(cuff * Math.PI / 180); c.beginPath(); c.roundRect(13, -10, 9, 20, 3.5); c.stroke(); c.fillStyle = '#ffffff'; c.fill(); c.restore(); }
  shape(c, 'M-4 -12.500C8 -14 15 -9 15 0C15 9 8 14 -4 12.500Z', f, w); // the palm
  const tips = [[-11, 3, -9.6], [-13.5, 5, -3.2], [-13.5, 4.5, 3.2], [-11, 2, 9.4]], bar = ([u, v, q]) => { c.beginPath(); c.roundRect(u, q - 3.3, v - u, 6.6, 3.3); };
  for (const t of tips) { bar(t); c.lineWidth = w; c.stroke(); } c.fillStyle = f; for (const t of tips) { bar(t); c.fill(); c.lineWidth = w * .4; c.stroke(); }
  line(c, 'M-9.500 -4.500V-1.900M-9.500 1.900V4.500', light, 1.8);
  if (thumb) { shape(c, 'M13 -2C10 -6 6 -7 -1 -6C-6 -5.500 -6.500 -12 -1.500 -12.800C5 -14 11 -12.500 14 -8Z', f, w * .55); flat(c, 'M9 -8L13.600 -7L13.300 1L8 -2Z', f); line(c, 'M-1.500 -9.800H2', light, 1.8); }
}, side);
export const him = (c, pose, x, y, k, flip = 1) => put(c, x, y, 1, 0, () => Paparazzo.draw(c, { ...Paparazzo.POSES.stand, ...pose }, 0, 0, k, { line: 4.4 }), flip);

// ---- the bottom of a crevasse ----
export function cave(c, { floor = 800, wall = '#2c2f86', deep = '#1a1b58', glow = '#5f7fe0', ground = '#c9dcff' } = {}) {
  c.fillStyle = deep; c.fillRect(0, 0, 1000, 1000); oval(c, 500, 480, 470, 430, wall, 0); oval(c, 500, 500, 330, 330, glow, 0);
  c.globalAlpha = .4; flat(c, `M430 0H570L740 ${floor}H260Z`, '#dff1ff'); c.globalAlpha = 1;
  flat(c, `M0 ${floor}Q240 ${floor - 46} 500 ${floor}T1000 ${floor - 10}V1000H0Z`, ground); flat(c, `M0 ${floor + 80}Q300 ${floor + 30} 620 ${floor + 90}T1000 ${floor + 60}V1000H0Z`, '#aec6f5');
  for (const [x, w, h] of [[40, 90, 260], [150, 70, 150], [250, 50, 90], [760, 60, 110], [860, 80, 190], [965, 90, 290]]) { shape(c, `M${x - w} -20L${x} ${h}L${x + w} -20Z`, '#8fc7f2', 10); flat(c, `M${x - w * .5} -20L${x - 4} ${h * .8}L${x - 6} -20Z`, '#dff4ff'); }
}
export const beanie = (c, f, y = 0) => { shape(c, `M-46 ${y}C-48 ${y - 62} 48 ${y - 62} 46 ${y}Z`, f, 10); shape(c, `M-52 ${y - 8}H52V${y + 12}H-52Z`, '#fff', 9); oval(c, 0, y - 56, 15, 15, '#fff', 9); };

export function skeleton(c, { hat = '#ee1c36', swim = '#12c4c9', bikini = 0, arms = [[-92, -170], [96, -300]], hair = 0, ski = '#ffd84a', glasses = 0 }) {
  const B = '#fff8e6';
  for (const s of [-1, 1]) { put(c, s * 42, -6, 1, s * 5, () => { limb(c, [[-88, 4], [96, 4]], ski, 15, 11); }); limb(c, [[s * 20, -168], [s * 46, -92], [s * 40, -16]], B, 13); oval(c, s * 46, -92, 13, 12, B, 7); }
  limb(c, [[0, -320], [0, -180]], B, 15);
  for (const y of [-292, -264, -238]) line(c, `M${-50 + (y + 292) * .3} ${y}Q0 ${y + 26} ${50 - (y + 292) * .3} ${y}`, INK, 20), line(c, `M${-50 + (y + 292) * .3} ${y}Q0 ${y + 26} ${50 - (y + 292) * .3} ${y}`, B, 10);
  if (bikini) { for (const s of [-1, 1]) shape(c, `M${s * 4} -262L${s * 24} -304L${s * 52} -262Q${s * 28} -246 ${s * 4} -262Z`, swim, 8); shape(c, 'M-46 -188H46L10 -148H-10Z', swim, 9); }
  else { shape(c, 'M-44 -196H44L52 -132H8L0 -158L-8 -132H-52Z', swim, 9); flat(c, 'M-26 -190h12l-4 50h-14zM20 -190h12l8 50h-14z', '#ffffff88'); }
  arms.forEach(([x, y], i) => { const s = i ? 1 : -1; limb(c, [[s * 46, -300], [(s * 46 + x) / 2 + s * 26, (y - 300) / 2 + 20], [x, y]], B, 12); oval(c, x, y, 13, 13, B, 8); });
  put(c, 0, -376, 1, 0, () => {
    if (hair) shape(c, 'M-44 -20C-86 6 -80 60 -92 84C-66 82 -52 60 -48 20ZM44 -20C86 6 80 60 92 84C66 82 52 60 48 20Z', '#ffd84a', 9);
    shape(c, 'M-46 -8C-50 -62 50 -62 46 -8C46 14 32 18 28 26V46H-28V26C-32 18 -46 14 -46 -8Z', B, 11);
    if (glasses) { shape(c, 'M-44 -20H44Q46 8 18 8Q6 8 0 -4Q-6 8 -18 8Q-46 8 -44 -20Z', '#ff8a1f', 8); line(c, 'M-26 0L-18 -14', '#fff', 6); } else for (const s of [-1, 1]) { oval(c, s * 19, -4, 13, 15, INK, 0); oval(c, s * 19 + 3, -6, 4, 4, '#fff', 0); }
    flat(c, 'M0 10L7 22H-7Z', INK); line(c, 'M-24 33H24M-12 26V44M0 26V44M12 26V44', INK, 4); beanie(c, hat, -36);
  });
}
export function bat(c, x, y, k, { hang = 1, mood = 0 } = {}) {
  put(c, x, y, k, 0, () => {
    if (hang) {
      line(c, 'M-12 0V-22M12 0V-22', INK, 10);
      shape(c, 'M0 -6C52 -4 58 70 34 128C20 108 8 116 0 132C-8 116 -20 108 -34 128C-58 70 -52 -4 0 -6Z', '#6a4a92', 10); line(c, 'M0 6V112', INK, 5);
      shape(c, 'M-28 170L-34 206L-6 188ZM28 170L34 206L6 188Z', '#6a4a92', 9); oval(c, 0, 152, 38, 36, '#8a66b8', 10);
      for (const s of [-1, 1]) { if (mood) line(c, `M${s * 22} 152q${-s * 8} -8 ${-s * 15} 0`, INK, 6); else { oval(c, s * 14, 154, 11, 12, '#fff', 5); oval(c, s * 11, 156, 4.5, 5.5, INK, 0); } } line(c, 'M-11 134q11 -9 22 0', INK, 5); flat(c, 'M-8 131l4 -10 4 9zM8 131l-4 -10 -4 9z', '#fff');
    } else {
      shape(c, 'M0 0C-40 -46 -84 -46 -120 -14C-96 -16 -88 -2 -86 16C-70 4 -56 8 -50 26C-38 12 -20 14 0 34C20 14 38 12 50 26C56 8 70 4 86 16C88 -2 96 -16 120 -14C84 -46 40 -46 0 0Z', '#6a4a92', 10); shape(c, 'M-20 -14L-24 -44L-4 -26ZM20 -14L24 -44L4 -26Z', '#6a4a92', 8); oval(c, 0, 0, 27, 27, '#8a66b8', 9); for (const s of [-1, 1]) { oval(c, s * 10, -3, 7, 8, '#fff', 4); oval(c, s * 9, -2, 3, 4, INK, 0); } line(c, 'M-8 12q8 7 16 0', INK, 4);
    }
  });
}
export function nisse(c, x, y, k, i) { // a small cave dweller with a hat over his eyes
  const coat = ['#2f8f83', '#4b57c4', '#b5743c', '#7a4fb0', '#c94f6d', '#4d8a3d', '#5c6b8a'][i], tall = [150, 190, 120, 170, 210, 135, 160][i], wide = [1, .9, 1.15, 1, .85, 1.2, .95][i], lean = [-14, 10, 4, -8, 14, -4, 18][i], up = i % 3 !== 1;
  put(c, x, y, k, 0, () => {
    c.scale(wide, 1); for (const s of [-1, 1]) oval(c, s * 28, -10, 30, 15, '#5b3a2a', 9);
    shape(c, 'M-52 -14C-62 -96 -34 -122 0 -122C34 -122 62 -96 52 -14Z', coat, 11);
    for (const s of [-1, 1]) { const u = up || s > 0; limb(c, [[s * 42, -92], [s * 74, u ? -112 : -66], [s * (u ? 82 : 58), u ? -164 : -34]], coat, 21, 11); oval(c, s * (u ? 82 : 58), u ? -174 : -28, 15, 15, '#ffe14d', 9); }
    shape(c, `M-46 -126C-54 -60 -26 -${i % 2 ? 26 : 44} 0 -${i % 2 ? 14 : 34}C26 -${i % 2 ? 26 : 44} 54 -60 46 -126Z`, ['#ffffff', '#e9e2d2', '#d9a35f', '#ffffff', '#cfd6e6', '#ffffff', '#b98a5a'][i], 10);
    flat(c, 'M-15 -92Q0 -72 15 -92Q0 -84 -15 -92Z', '#7a1230');
    shape(c, `M-58 -124C-50 -150 -34 -${100 + tall * .6} ${lean} -${126 + tall}C${lean + 24} -${100 + tall * .7} 52 -150 58 -124Q0 -104 -58 -124Z`, '#d8232f', 11); line(c, 'M-55 -122Q0 -102 55 -122', '#fff3df', 9);
    oval(c, 0, -112, 17, 15, '#f2a27e', 9);
  });
}
export function troll(c) {
  shape(c, 'M-250 330C-280 60 -210 -60 0 -70C210 -60 280 60 250 330Z', '#7fa05b', 14);
  for (const s of [-1, 1]) { shape(c, `M${s * 170} -150C${s * 260} -200 ${s * 300} -150 ${s * 250} -90C${s * 220} -60 ${s * 180} -80 ${s * 165} -100Z`, '#7fa05b', 13); limb(c, [[s * 215, 60], [s * 320, 130], [s * 380, 70]], '#7fa05b', 62, 26); }
  shape(c, 'M-180 -130C-190 -300 190 -300 180 -130C190 0 110 40 0 40C-110 40 -190 0 -180 -130Z', '#93b56b', 14);
  shape(c, 'M-120 -240C-150 -330 -90 -300 -80 -350C-50 -300 -20 -370 0 -330C30 -390 50 -300 90 -340C90 -290 150 -310 120 -240Q0 -290 -120 -240Z', '#4a6b2f', 12);
  put(c, 66, -318, .62, 8, () => { shape(c, 'M-7 0h14v-16h-14z', '#7a3b2e', 9); shape(c, 'M0 -112L30 -62H18L40 -12H-40L-18 -62H-30Z', '#17a08c', 10); });
  for (const s of [-1, 1]) { oval(c, s * 62, -142, 32, 30, '#fff', 10); oval(c, s * 56, -138, 11, 13, INK, 0); line(c, `M${s * 26} -188Q${s * 66} -204 ${s * 104} -176`, '#4a6b2f', 18); }
  oval(c, 0, -76, 58, 48, '#7fa05b', 13); oval(c, -16, -92, 14, 10, '#b4d08c', 0); line(c, 'M-92 -18Q0 26 92 -18', INK, 11); shape(c, 'M34 0L42 -34L62 -8Z', '#fffbe8', 8); shape(c, 'M-52 -4L-46 -28L-30 4Z', '#fffbe8', 8);
}
export const steam = c => { c.globalAlpha = .5; for (const [x, y] of [[170, 470], [380, 380], [610, 400], [850, 450]]) line(c, `M${x} ${y}q34 -40 0 -80t0 -80`, '#fff', 20); c.globalAlpha = 1; };

// ---- the terrace, late ----
export function party(c) {
  c.fillStyle = '#2b1b5e'; c.fillRect(0, 0, 1000, 1000); const f = ['#ff3fa4', '#12c4c9', '#c6ff2e', '#ff7a1a', '#7a5cff']; c.globalAlpha = .34; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; c.fillStyle = f[i % 5]; c.beginPath(); c.moveTo(500, 90); c.lineTo(500 + Math.cos(a) * 1400, 90 + Math.sin(a) * 1400); c.lineTo(500 + Math.cos(a + .3) * 1400, 90 + Math.sin(a + .3) * 1400); c.fill(); } c.globalAlpha = 1;
  flat(c, 'M0 760H1000V1000H0Z', '#8a5236'); for (let y = 800; y < 1000; y += 48) line(c, `M0 ${y}H1000`, '#6d3e27', 6); line(c, 'M500 0V34', INK, 10); oval(c, 500, 92, 62, 62, '#c5cbe0', 12); for (let i = 0; i < 14; i++) { c.fillStyle = i % 3 ? '#fff' : f[i % 5]; c.fillRect(456 + (i % 5) * 19, 58 + Math.floor(i / 5) * 24, 13, 15); }
  for (let i = 0; i < 9; i++) oval(c, 60 + i * 110, 30 + Math.sin(i / 8 * Math.PI) * 60, 13, 17, f[i % 5], 6);
}
export function slope(c, steep = 1) { c.fillStyle = '#8fd4ff'; c.fillRect(0, 0, 1000, 1000); oval(c, 120, 130, 74, 74, '#ffe14d', 0); shape(c, 'M-40 520L180 260L330 430L520 210L700 440L860 300L1040 480V1040H-40Z', '#b9d4f7', 11); flat(c, 'M520 210L600 312L540 330L500 296L452 296ZM180 260L236 324L180 346L132 318Z', '#fff'); shape(c, steep ? 'M-40 860L1040 420V1040H-40Z' : 'M-40 780Q500 700 1040 780V1040H-40Z', '#f7fbff', 13); }
export function corduroy(c) { c.fillStyle = '#eef4ff'; c.fillRect(0, 0, 1000, 1000); for (let x = 16; x < 1000; x += 44) line(c, `M${x} 0V1000`, '#cfdcf6', 9); }
export function gangWall(c) { c.globalAlpha = .9; flat(c, 'M0 0H1000V150L820 230L640 120L470 250L300 140L130 240L0 160Z', '#ff3fa4'); flat(c, 'M0 0H1000V70L820 150L640 40L470 170L300 60L130 160L0 80Z', '#12c4c9'); c.globalAlpha = 1; }

// One of her poles, lying down: the basket to the left, the grip to the right
export const pole = c => { line(c, 'M-262 0H118', INK, 26); line(c, 'M-262 0H70', '#8fa0c4', 11); line(c, 'M-250 -2H60', '#c9d4ea', 3); oval(c, -214, 0, 11, 27, '#ee1c36', 9); line(c, 'M66 0H112', INK, 34); line(c, 'M66 0H112', '#ee1c36', 19); line(c, 'M72 -4H104', '#ff8d92', 4); };
export const VEST = { a: '#ffe14d', b: '#ff7a1a' }; // what the ski school lends her

// ---- up on the slope, over a picture of the real place ----
export function moose(c) {
  for (const s of [-1, 1]) shape(c, `M${s * 80} -330C${s * 130} -400 ${s * 150} -420 ${s * 190} -420C${s * 180} -470 ${s * 196} -520 ${s * 224} -528C${s * 232} -490 ${s * 240} -470 ${s * 262} -470C${s * 270} -510 ${s * 300} -540 ${s * 330} -536C${s * 322} -500 ${s * 330} -470 ${s * 350} -456C${s * 370} -480 ${s * 400} -480 ${s * 412} -462C${s * 392} -380 ${s * 300} -320 ${s * 200} -330C${s * 160} -334 ${s * 130} -320 ${s * 110} -290Z`, '#e3c08a', 14);
  for (const s of [-1, 1]) { shape(c, `M${s * 120} -270C${s * 190} -330 ${s * 250} -310 ${s * 262} -280C${s * 230} -240 ${s * 170} -220 ${s * 122} -226Z`, '#7b4c31', 13); }
  shape(c, 'M-128 -260C-120 -370 120 -370 128 -260C136 -160 120 -120 150 -20C170 80 90 130 0 130C-90 130 -170 80 -150 -20C-120 -120 -136 -160 -128 -260Z', '#8f5a3a', 15);
  shape(c, 'M-148 -10C-150 -80 150 -80 148 -10C170 86 90 126 0 126C-90 126 -170 86 -148 -10Z', '#c48f66', 0);
  for (const s of [-1, 1]) { oval(c, s * 62, -238, 38, 42, '#fff', 11); oval(c, s * 48, s < 0 ? -226 : -250, 14, 16, INK, 0); oval(c, s * 66, 0, 22, 28, '#4d2b1c', 0, s * .3); }
  line(c, 'M-106 62Q0 104 106 62', INK, 12); shape(c, 'M10 84C6 150 26 190 58 186C92 180 88 120 74 76Z', '#ff6f86', 12); line(c, 'M44 92L52 146', '#d13a58', 8); shape(c, 'M-30 -350C-50 -400 -10 -390 -8 -420C10 -390 40 -410 34 -350Z', '#5b3522', 11);
}
export function ufo(c, x, y) {
  put(c, x, y, 1, -5, () => {
    shape(c, 'M-110 -30C-110 -150 110 -150 110 -30Z', '#bdf0ff', 13); flat(c, 'M-76 -46C-74 -96 -50 -112 -30 -116C-50 -92 -54 -70 -54 -44Z', '#fff');
    shape(c, 'M-26 -34C-60 -100 60 -100 26 -34Z', '#7fd35a', 9); for (const s of [-1, 1]) oval(c, s * 15, -64, 9, 13, INK, 0, s * .4); shape(c, 'M18 -46h40v28h-40z', '#3b3a55', 8); oval(c, 38, -32, 9, 9, '#bdf0ff', 5);
    shape(c, 'M-240 10C-220 -50 220 -50 240 10C220 62 -220 62 -240 10Z', '#c5cbe0', 14); flat(c, 'M-236 14C-160 40 160 40 236 14C216 60 -216 60 -236 14Z', '#8b92b5'); for (let i = -2; i <= 2; i++) oval(c, i * 84, 16 - Math.abs(i) * 5, 17, 14, ['#ffe14d', '#ee1c36', '#12c4c9', '#ee1c36', '#ffe14d'][i + 2], 8);
  });
}
