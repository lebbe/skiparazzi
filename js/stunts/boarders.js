import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, R, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope } from '../sets.js';
import { isHim } from '../who.js';

// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)
function hand(pose, side, x, y, h) {
  const p = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = p.lean * R, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = p.hipX + (side < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (side < 0 ? p.handLy : p.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * q) * h / 237, y + (y0 + dy * q) * h / 237];
}
const NEON = ['#c6ff2e', '#ff3fa4', '#12c4c9'];
const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123526', 0);
const poly = pts => 'M' + pts.map(q => q.join(' ')).join('L') + 'Z';
const rounded = (c, x, y, w, h, r, f, o = 10) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (o) { c.lineWidth = o; c.strokeStyle = INK; c.stroke(); } c.fillStyle = f; c.fill(); };
const star5 = (c, x, y, r, f, o = 6) => shape(c, poly([...Array(10)].map((_, i) => { const q = i % 2 ? r * .46 : r, a = i * Math.PI / 5; return [x + q * Math.sin(a), y - q * Math.cos(a)]; })), f, o);

// ---- "hang loose": a big hand with the thumb and the little finger out. (0,0) is the middle of the palm ----
function shaka(c, x, y, k, f, a = 0) {
  put(c, x, y, k, a, () => {
    limb(c, [[-12, 6], [-25, 0], [-36, -18]], f, 14, 9); limb(c, [[12, -6], [23, -22], [28, -40]], f, 11, 9);
    shape(c, 'M-20 -10C-20 -24 -6 -24 -3 -18C0 -26 12 -25 14 -16C24 -16 24 -2 21 8C18 24 -12 26 -18 14C-23 6 -22 -2 -20 -10Z', f, 8);
    line(c, 'M-7 -14L-6 1M5 -15L5 1M14 -11L13 1M-6 1Q4 6 13 1', INK, 3.5); line(c, 'M-18 2Q-4 4 0 13', INK, 3.5); shape(c, 'M-11 18H13L12 30H-10Z', '#ffffff', 6);
  });
}

// ---- the gang, all of them saying the same thing ----
function dude(c, i, x, y, k) {
  const g = cast.GANG[i], skin = g.skin || '#f2b48c';
  shadow(c, x, y, 62 * k);
  put(c, x, y, k, 0, () => {
    cast.person(c, { ...g, shades: g.shades || '#ff3fa4', mouth: 'flat', head: 8, feet: [[-25, 0], [25, 0]], arms: [[-42, -84], [62, -208]] });
    put(c, 0, -190, 1, 8, () => { oval(c, 0, 15, 12, 5, skin, 0); shape(c, 'M-14 9Q0 14 14 7Q11 22 0 22Q-11 21 -14 9Z', '#ffffff', 4); });
    shaka(c, 63, -214, 1.05, '#4b2fa8', 12);
  });
}
const snowboardUp = (c, x, y, h, a, i) => put(c, x, y, 1, a, () => {
  const f = NEON[i % 3], f2 = NEON[(i + 1) % 3];
  rounded(c, -40, -h, 80, h + 30, 40, f, 11);
  flat(c, `M-34 ${-h * .72}L34 ${-h * .82}V${-h * .7}L-34 ${-h * .6}ZM-34 ${-h * .52}L34 ${-h * .62}V${-h * .57}L-34 ${-h * .47}Z`, f2);
  star5(c, 0, -h * .86, 20, '#ffffff', 5); line(c, `M-22 ${-h + 36}Q-22 ${-h + 16} -4 ${-h + 13}`, '#ffffff', 8);
  for (const d of [.34, .18]) { rounded(c, -30, -h * d - 15, 60, 30, 9, '#3b3a55', 7); line(c, `M-18 ${-h * d}H18`, '#c5cbe0', 7); }
  oval(c, 0, 4, 68, 22, '#f7fbff', 0); line(c, 'M-66 6Q-30 -18 0 -14Q36 -20 68 6', INK, 8);
});
const note = (c, x, y, k, a, f) => put(c, x, y, k, a, () => { line(c, 'M10 0V-52Q28 -46 30 -28', INK, 17); line(c, 'M10 0V-52Q28 -46 30 -28', f, 7); oval(c, 0, 2, 15, 11, f, 7, -.4); });

function greeting(c) {
  slope(c, 0);
  flat(c, 'M-40 800Q260 750 520 800T1040 790V1040H-40Z', '#e3eeff');
  oval(c, 120, 130, 80, 80, '#8fd4ff', 0); // no sun behind the bubble
  snowboardUp(c, 268, 850, 500, 6, 2); snowboardUp(c, 566, 840, 500, -7, 0); snowboardUp(c, 966, 870, 440, 10, 1);
  dude(c, 2, 872, 912, 1.95); dude(c, 1, 668, 862, 1.95); dude(c, 0, 108, 884, 2);
  // the bubble they share
  const b = 'M150 40H850C930 40 930 196 850 196H565L505 244L480 196H150C70 196 70 40 150 40Z';
  shape(c, b, '#ffffff', 14);
  c.textAlign = 'center'; c.textBaseline = 'middle'; words(c, 'DUDE.', 500, 124, 128, '#ff3fa4'); c.textBaseline = 'alphabetic';
  shadow(c, 165, 975, 130, 20);
  put(c, 165, 972, 1.55, -3, () => cast.boombox(c));
  note(c, 62, 778, 1.1, -12, '#ffe14d'); note(c, 248, 740, .95, 14, '#ff3fa4'); note(c, 52, 660, .85, 8, '#12c4c9');
  shadow(c, 436, 950, 170, 26);
  const pose = { gear: 0, poles: 0, heading: 10, hip: 108, hipX: 4, lean: -5, head: 8, look: 0, handLx: -34, handLy: -12, handRx: 66, handRy: -110, mouth: 'smile' };
  her(c, pose, 436, 945, 660);
  const [x, y] = hand(pose, 1, 436, 945, 660);
  shaka(c, x + 4, y - 8, 660 / 237 * .86, '#ee1c36', 10);
}

// ---- a portrait in the grand manner: centre of the face at 0,0, about 450 wide ----
function portraitOf(c) {
  const he = isHim(), hair = '#ffd84a', dark = '#f0a621', light = '#fff0a0', skin = '#ffc793';
  if (he) shape(c, 'M-92 -40C-140 0 -130 80 -205 120C-160 128 -150 140 -180 185C-125 180 -100 165 -72 130H72C100 165 125 180 180 185C150 140 160 128 205 120C130 80 140 0 92 -40Z', dark, 12);
  else shape(c, 'M-20 -150C-130 -165 -150 -60 -150 -20C-180 40 -200 50 -245 55C-200 90 -205 130 -240 185C-180 180 -150 165 -130 140C-135 180 -115 200 -100 215C-70 180 -60 150 -50 110H50C60 150 70 180 100 215C115 200 135 180 130 140C150 165 180 180 240 185C205 130 200 90 245 55C200 50 180 40 150 -20C150 -60 130 -165 20 -150Z', dark, 12);
  for (const s of [-1, 1]) line(c, `M${s * 112} ${he ? 40 : -20}Q${s * 130} 100 ${s * 180} ${he ? 135 : 150}`, hair, 18);
  shape(c, he ? 'M-52 60L-58 140Q0 170 58 140L52 60Z' : 'M-36 60L-40 145Q0 165 40 145L36 60Z', skin, 11);
  flat(c, he ? 'M-52 80Q0 135 52 80L54 108Q0 152 -54 108Z' : 'M-36 80Q0 135 36 80L37 108Q0 152 -37 108Z', '#ee9a6b');
  const face = he ? 'M-100 -40C-100 -150 100 -150 100 -40C102 20 96 60 70 98Q40 128 0 128Q-40 128 -70 98C-96 60 -102 20 -100 -40Z' : 'M-96 -40C-96 -150 96 -150 96 -40C96 40 56 112 0 122C-56 112 -96 40 -96 -40Z';
  if (he) for (const s of [-1, 1]) oval(c, s * 101, -2, 17, 24, skin, 10);
  shape(c, face, skin, 13);
  flat(c, 'M94 -30C94 30 70 84 26 114C62 70 74 20 76 -36Z', '#ee9a6b');
  for (const s of [-1, 1]) oval(c, s * 66, 34, 18, 11, '#ff8d92', 0);
  line(c, 'M-10 16Q0 28 10 16', '#c97a50', 8);
  // the huge smile
  const m = 'M-64 46Q0 62 64 44Q48 106 0 106Q-48 106 -64 46Z';
  shape(c, m, '#ffffff', 0); line(c, m, he ? '#8f3a2a' : '#d3123f', 11); line(c, 'M-54 74Q0 88 54 72', '#cfd8ee', 4);
  // goggles
  shape(c, 'M-104 -52C-50 -68 50 -68 104 -52C108 -10 80 10 48 8Q22 6 10 -14Q0 -22 -10 -14Q-22 6 -48 8C-80 10 -108 -10 -104 -52Z', '#ff8a1f', 13);
  flat(c, 'M-100 -50C-50 -65 50 -65 100 -50Q101 -36 94 -26C40 -40 -40 -40 -94 -26Q-101 -36 -100 -50Z', '#f0367a');
  line(c, 'M-96 -50C-48 -64 48 -64 96 -50', '#ffffff', 8); line(c, 'M-76 -6L-52 -32M-58 -2L-48 -14M36 -8L54 -28', '#ffffff', 9);
  // fringe, or short on top
  if (he) { const t = 'M-104 -62C-118 -150 -80 -178 -44 -182C-10 -225 70 -212 96 -176C128 -160 116 -100 104 -62C100 -96 88 -108 70 -112C40 -96 10 -100 -6 -118C-30 -98 -56 -100 -72 -112C-90 -106 -102 -92 -104 -62Z'; shape(c, t, hair, 13); line(c, 'M-70 -140C-40 -180 10 -188 50 -176', light, 16); line(c, 'M-6 -118Q10 -148 46 -156', INK, 6); }
  else { shape(c, 'M-10 -170C-110 -175 -130 -90 -108 -18C-100 -60 -76 -90 -14 -112C20 -90 66 -96 80 -78C90 -60 96 -40 108 -16C138 -90 110 -178 -10 -170Z', hair, 13); line(c, 'M-44 -148C-80 -134 -96 -104 -98 -76', light, 14); line(c, 'M-14 -112Q-28 -134 -16 -158', INK, 6); line(c, 'M30 -148C60 -142 80 -124 88 -100', dark, 9); }
}
const paintedRays = (c, x, y, r0, r1, n, cols, spread = .1) => { for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n + .1, r = i % 2 ? r1 : r1 * .86; shape(c, poly([[x + Math.cos(a - spread) * r0, y + Math.sin(a - spread) * r0], [x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a + spread) * r0, y + Math.sin(a + spread) * r0]]), cols[i % cols.length], 8); } };

const can = (c, x, y, k, a, f) => put(c, x, y, k, a, () => { rounded(c, -15, -22, 30, 52, 8, '#c5cbe0', 7); flat(c, 'M-14 -8H14V18H-14Z', f); rounded(c, -9, -34, 18, 14, 5, f, 6); line(c, 'M-8 -14V22', '#ffffff', 4); });
const mist = (c, x, y, a, f) => put(c, x, y, 1, a, () => { c.globalAlpha = .75; flat(c, 'M0 0L66 -30Q80 0 66 30Z', f); for (const [dx, dy, r] of [[78, -20, 9], [88, 8, 7], [70, 30, 6], [96, -6, 4]]) oval(c, dx, dy, r, r, f, 0); c.globalAlpha = 1; });
function ladder(c) {
  const rail = [[[40, 930], [122, 330]], [[196, 930], [232, 330]]];
  for (let i = 1; i < 8; i++) { const u = i / 8.3, x0 = 40 + 82 * u, x1 = 196 + 36 * u, y = 930 - 600 * u; limb(c, [[x0, y], [x1, y]], '#d9975a', 16, 10); }
  for (const r of rail) limb(c, r, '#e8b278', 24, 12);
}

function mural(c) {
  c.fillStyle = '#b9bdd0'; c.fillRect(0, 0, 1000, 1000);
  for (const x of [330, 668]) line(c, `M${x} 0V850`, '#9a9fb8', 8); line(c, 'M0 420H1000', '#9a9fb8', 8);
  for (const [x, y] of [[40, 40], [300, 40], [360, 40], [640, 40], [700, 40], [960, 40], [40, 390], [960, 390], [960, 450], [700, 450], [40, 800], [640, 800]]) oval(c, x, y, 9, 9, '#8287a2', 0);
  line(c, 'M820 0l-14 70 22 36-18 54M890 620l30 40-8 50', '#8287a2', 5);
  flat(c, 'M-20 850H1020V1020H-20Z', '#f7fbff'); line(c, 'M-20 850Q250 826 520 852T1020 846', INK, 12);
  // the warm-up tags
  for (const [d, f] of [['M800 150q34 -60 52 -6t46 -10t50 -16', '#ff3fa4'], ['M812 182q60 16 128 -30', '#12c4c9'], ['M38 120q30 -44 52 -4t54 -20', '#12c4c9']]) { line(c, d, INK, 22); line(c, d, f, 11); }
  star5(c, 916, 226, 30, '#c6ff2e', 8); star5(c, 96, 196, 22, '#ffe14d', 7);
  // the masterpiece
  const X = 440, Y = 340;
  oval(c, X, Y, 300, 290, '#7a35e0', 0); for (const [x, y, r] of [[170, 190, 60], [710, 230, 74], [690, 520, 52], [240, 570, 70], [590, 80, 50]]) oval(c, x, y, r, r, '#7a35e0', 0);
  paintedRays(c, X, Y, 190, 366, 16, ['#c6ff2e', '#ff3fa4', '#12c4c9', '#ffe14d']);
  oval(c, X, Y, 236, 232, '#2b1b5e', 10); oval(c, X, Y, 208, 204, '#12c4c9', 0);
  put(c, X, Y, 1.16, -5, () => portraitOf(c));
  for (const [x, y, l, f] of [[228, 440, 120, '#c6ff2e'], [272, 530, 70, '#12c4c9'], [600, 540, 130, '#ff3fa4'], [640, 480, 80, '#c6ff2e'], [380, 560, 74, '#12c4c9']]) { line(c, `M${x} ${y}v${l}`, f, 13); oval(c, x, y + l, 11, 13, f, 0); }
  for (const [x, y, r] of [[250, 130, 26], [650, 120, 34], [720, 390, 18]]) star5(c, x, y, r, '#ffffff', 7);
  // the finishing touches
  ladder(c);
  put(c, 130, 640, 1.5, 0, () => { cast.person(c, { ...cast.GANG[0], feet: [[-22, 0], [26, -2]], arms: [[-46, -112], [66, -176]], mouth: 'grin' }); can(c, 70, -182, .95, 74, '#ff3fa4'); oval(c, 66, -176, 11, 11, '#4b2fa8', 7); });
  mist(c, 262, 366, -14, '#ff3fa4');
  shadow(c, 500, 946, 100);
  put(c, 484, 940, 1.5, 0, () => { cast.person(c, { ...cast.GANG[1], feet: [[-28, 0], [28, 0]], lean: -4, arms: [[-58, -92], [50, -196]] }); can(c, 50, -206, .95, -12, '#c6ff2e'); oval(c, 50, -196, 11, 11, '#4b2fa8', 7); });
  mist(c, 556, 590, -72, '#c6ff2e');
  for (const [x, y, k, a, f] of [[258, 926, 1.3, 0, '#12c4c9'], [310, 950, 1.2, 0, '#ff3fa4'], [366, 966, 1.15, 82, '#c6ff2e']]) { shadow(c, x, y + 34, 30); can(c, x, y, k, a, f); }
  shadow(c, 780, 950, 165, 26);
  her(c, { gear: 0, poles: 0, heading: -14, hip: 108, hipX: -4, lean: 4, head: -7, look: 0, handLx: -34, handLy: -12, handRx: 66, handRy: -96, mouth: 'smile' }, 778, 945, 620);
}

// ---- the pro model ----
function proBoard(c, x, y, w, h, i, big) {
  const cols = [['#7a35e0', '#c6ff2e', '#ff3fa4'], ['#12c4c9', '#ff3fa4', '#ffe14d'], ['#ff3fa4', '#ffe14d', '#12c4c9'], ['#c6ff2e', '#7a35e0', '#ff3fa4'], ['#ff7a1a', '#12c4c9', '#c6ff2e'], ['#2b1b5e', '#ffe14d', '#12c4c9']][i];
  const top = y - h, d = new Path2D(); d.roundRect(x - w / 2, top, w, h, w / 2);
  shape(c, d, cols[0], big ? 16 : 9);
  c.save(); c.clip(d);
  const u = w / 240;
  put(c, x, top, u, 0, () => {
    const H = h / u;
    paintedRays(c, 0, 215, 60, 220, 12, [cols[2]], .13);
    for (const [yy, f] of [[370, cols[1]], [H - 120, cols[2]]]) line(c, `M-140 ${yy}l40 -34l40 34l40 -34l40 34l40 -34l40 34l40 -34`, f, 26);
    put(c, 0, 225, .5, 0, () => portraitOf(c));
    star5(c, -62, 76, 22, '#ffffff'); star5(c, 70, 62, 14, '#ffffff'); star5(c, 0, H - 64, 30, cols[1]);
    if (big) { c.textAlign = 'center'; words(c, 'PRO', 0, 482, 108, '#ffffff'); words(c, 'MODEL', 0, 578, 84, '#ffe14d', undefined, 210); }
    else { rounded(c, -90, 440, 180, 70, 20, '#ffffff', 0); line(c, 'M-60 475H60', cols[0], 22); }
  });
  c.restore();
  line(c, `M${x - w * .36} ${y - h * .28}V${top + w * .5}Q${x - w * .34} ${top + w * .16} ${x - w * .1} ${top + w * .09}`, '#ffffff99', big ? 10 : 5);
}
// someone outside, right up against the glass
function noseOnGlass(c, i, x, y, k, a) {
  const g = cast.GANG[i], skin = g.skin || '#f2b48c';
  put(c, x, y, k, a, () => {
    shape(c, 'M-84 130C-86 40 -46 34 0 34C46 34 86 40 84 130Z', g.suit, 10); flat(c, 'M-74 92L-30 66L0 84L30 66L74 92V112L30 88L0 108L-30 88L-74 112Z', g.suit2);
    if (g.mullet) shape(c, 'M-52 -10C-70 30 -62 54 -46 62L-28 40H28L46 62C62 54 70 30 52 -10Z', g.hair, 9);
    oval(c, 0, -4, 52, 54, skin, 10);
    shape(c, 'M-55 -18C-60 -82 60 -82 55 -18Q0 -40 -55 -18Z', g.hatC, 9); line(c, 'M-52 -26Q0 -48 52 -26', '#ffffff', 8);
    if (i === 1) oval(c, 0, -74, 15, 15, '#ffffff', 8);
    for (const s of [-1, 1]) { oval(c, s * 23, -10, 16, 18, '#ffffff', 6); oval(c, s * 20, -8, 8, 9, INK, 0); oval(c, s * 20 + 3, -11, 3, 3, '#ffffff', 0); }
    oval(c, 0, 32, 17, 12, '#7a1230', 5);
    oval(c, 0, 11, 12, 9, i === 1 ? '#a86b48' : '#ea8d74', 5);
    for (const s of [-1, 1]) if (!(i === 2 && s > 0)) put(c, s * 82, 30, 1, s * 14, () => { for (const [dx, dy] of [[-18, -24], [-5, -34], [9, -33], [21, -22]]) limb(c, [[dx * .5, 0], [dx, dy]], '#4b2fa8', 11, 8); oval(c, 0, 4, 20, 19, '#4b2fa8', 8); });
    if (i === 2) { for (const [dx, a2] of [[70, -16], [88, 8], [104, 32]]) put(c, dx, 34, 1, a2, () => { rounded(c, -17, -62, 34, 62, 4, '#9be27a', 7); oval(c, 0, -34, 9, 12, '#4d8a3d', 0); }); oval(c, 84, 36, 21, 18, '#4b2fa8', 8); }
    c.globalAlpha = .45; oval(c, 0, 52, 40, 17, '#ffffff', 0); c.globalAlpha = 1;
  });
}
function launch(c) {
  c.fillStyle = '#3b2a74'; c.fillRect(0, 0, 1000, 1000);
  for (let x = 30; x < 1000; x += 66) line(c, `M${x} 0V830`, '#46327f', 26);
  // the shop window, and who is at it
  c.save(); const w = new Path2D(); w.roundRect(34, 34, 932, 300, 26); c.clip(w);
  flat(c, 'M0 0H1000V360H0Z', '#8fd4ff'); shape(c, 'M0 270L120 130L250 250L420 90L600 250L760 120L1000 280V360H0Z', '#b9d4f7', 8); flat(c, 'M420 90L478 144L440 138L412 156L368 138ZM760 120L812 154L770 154L740 144Z', '#ffffff');
  noseOnGlass(c, 0, 148, 216, 1.2, -7); noseOnGlass(c, 1, 350, 186, 1.15, 6); noseOnGlass(c, 2, 798, 210, 1.2, -4);
  c.globalAlpha = .28; flat(c, 'M90 34H170L60 334H34V190ZM560 34H610L500 334H450ZM940 34H966V100L880 334H840Z', '#ffffff'); c.globalAlpha = 1;
  c.restore();
  c.beginPath(); c.roundRect(34, 34, 932, 300, 26); c.lineWidth = 30; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = '#ffe14d'; c.stroke();
  // floor
  shape(c, 'M-20 830H1020V1020H-20Z', '#b06a35', 12); for (let y = 874; y < 1000; y += 46) line(c, `M0 ${y}H1000`, '#8a5236', 6);
  // the rest of the edition
  for (let i = 0; i < 5; i++) proBoard(c, 722 + i * 58, 862, 54, 350, i + 1);
  rounded(c, 686, 798, 320, 30, 12, '#c5cbe0', 9); rounded(c, 686, 862, 320, 26, 12, '#8b92b5', 9);
  put(c, 838, 420, 1, 3, () => {
    line(c, 'M-90 -74L-76 -46M90 -74L76 -46', INK, 9);
    rounded(c, -138, -52, 276, 118, 22, '#ffe14d', 11); c.textAlign = 'center'; words(c, 'SOLD OUT', 0, 4, 58, '#ff3fa4', undefined, 250); words(c, 'TOMORROW', 0, 53, 44, '#ffffff', undefined, 250);
  });
  // the hero board on its stand
  c.globalAlpha = .2; flat(c, 'M490 0H640L760 930H370Z', '#fff29a'); c.globalAlpha = 1;
  oval(c, 535, 932, 170, 34, '#ff3fa4', 11); oval(c, 535, 920, 160, 28, '#ff8fc8', 8);
  proBoard(c, 540, 922, 220, 724, 0, 1);
  for (const [x, y, r] of [[402, 396, 20], [676, 300, 26], [668, 640, 16]]) star5(c, x, y, r, '#fff29a', 6);
  shadow(c, 245, 944, 150, 24);
  const pose = { gear: 0, poles: 0, heading: 16, hip: 108, hipX: 6, lean: -3, head: 7, look: 0, handLx: -34, handLy: -12, handRx: 76, handRy: -52, mouth: 'smile' };
  her(c, pose, 228, 940, 576);
}

export default [
  { id: 'boarders1', name: 'Dude', hint: 'One word says it all.', heads: ['Dude.', 'A full conversation, in one word'], draw(c) { greeting(c); } },
  { id: 'boarders2', name: 'The mural', hint: 'Someone brought spray cans.', heads: ['The council wants it kept', 'Three cans and a lot of feeling'], draw(c) { mural(c); } },
  { id: 'boarders3', name: 'Pro model', hint: 'Your face, on something fast.', heads: ['Out now. It turns left on its own.', 'The first board with better hair'], draw(c) { launch(c); } }
];
