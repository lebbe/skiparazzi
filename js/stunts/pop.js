import * as cast from '../cast.js';
import { isHim } from '../who.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, troll } from '../sets.js';

const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123530', 0);
const spark = (c, x, y, r, f = '#fff29a', w = 6) => shape(c, `M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z`, f, w);
const burst = (c, x, y, r1, r2, n, f, w = 12) => { let d = ''; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = i * Math.PI / n; d += `${i ? 'L' : 'M'}${(x + r * Math.sin(a)).toFixed(1)} ${(y - r * .8 * Math.cos(a)).toFixed(1)}`; } shape(c, new Path2D(d + 'Z'), f, w); };

// ---- Pop! ----
function froth(c, blobs, f, w = 12) {
  for (const [x, y, r] of blobs) oval(c, x, y, r, r, f, w * 2);
  for (const [x, y, r] of blobs) oval(c, x, y, r, r, f, 0);
}
const bubble = (c, x, y, r) => { oval(c, x, y, r, r, '#ffe9a0', 7); oval(c, x - r * .3, y - r * .35, r * .3, r * .24, '#ffffff', 0); };
function bottle(c) {
  const body = 'M-48 14L-50 120C-52 180 -138 196 -140 290V640Q0 672 140 640V290C138 196 52 180 50 120L48 14Z';
  shape(c, body, '#1f8f55', 15);
  c.save(); c.clip(new Path2D(body));
  flat(c, 'M62 0V140C70 190 150 220 152 290V700H74V300C70 230 30 190 26 130V0Z', '#14693f');
  line(c, 'M-24 40V128C-30 190 -112 214 -114 296V600', '#8fe0a8', 20); line(c, 'M-84 290V330', '#d9ffe4', 12);
  c.restore();
  // foil, torn open at the top
  const foil = 'M-53 34L-36 58L-20 30L-2 56L17 28L33 54L53 32L55 132Q70 168 90 186Q46 172 30 204Q0 182 -30 204Q-46 172 -90 186Q-70 168 -55 132Z';
  shape(c, foil, '#ffc93c', 11); c.save(); c.clip(new Path2D(foil)); flat(c, 'M22 0H100V220H34Z', '#e09a18'); line(c, 'M-32 66L-34 140L-56 178', '#fff2a8', 12); line(c, 'M-60 112Q0 126 60 112', '#b97a12', 9); c.restore();
  shape(c, 'M-60 -6Q0 -18 60 -6V24Q0 34 -60 24Z', '#2aa866', 12); oval(c, 0, -7, 50, 11, '#0d3f27', 7);
  // label
  shape(c, 'M-138 232Q0 256 138 232V458Q0 484 -138 458Z', '#fff6e0', 12);
  flat(c, 'M108 242L132 238V454L108 459Z', '#e9dcc0');
  line(c, 'M-124 252Q0 274 124 252M-124 440Q0 464 124 440', '#e09a18', 7);
  put(c, 0, 345, .98, -24, () => {
    oval(c, 0, -30, 76, 50, '#8fd4ff', 8);
    shape(c, 'M-68 -8L-26 -66L-4 -36L18 -60L66 -10Q0 30 -68 -8Z', '#5a63e0', 7); flat(c, 'M-26 -63L-11 -43L-22 -46L-30 -38L-40 -45ZM18 -57L33 -42L22 -44L14 -36L6 -46Z', '#ffffff');
    oval(c, 42, -52, 10, 10, '#ffe14d', 4);
    words(c, '1995', 0, 62, 66, '#ee1c36');
  });
}
function popBang(c) {
  const sky = c.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#4f7dea'); sky.addColorStop(1, '#bfeaff'); c.fillStyle = sky; c.fillRect(0, 0, 1000, 1000);
  c.globalAlpha = .28; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; flat(c, `M520 420L${520 + Math.cos(a) * 900} ${420 + Math.sin(a) * 900}L${520 + Math.cos(a + .18) * 900} ${420 + Math.sin(a + .18) * 900}Z`, '#ffffff'); } c.globalAlpha = 1;
  shape(c, 'M-40 790L130 620L260 730L420 640L560 760L760 590L890 710L1040 640V1040H-40Z', '#b9d4f7', 11);
  flat(c, 'M760 590L832 662L792 656L760 678L732 648L700 648ZM130 620L190 678L144 668L122 686L100 650Z', '#ffffff');
  shape(c, 'M-40 850Q300 800 640 860T1040 830V1040H-40Z', '#f7fbff', 12);
  // the fountain
  froth(c, [[505, 705, 52], [462, 640, 62], [560, 632, 68], [392, 570, 66], [640, 560, 62], [500, 552, 92], [350, 480, 50], [690, 470, 48], [420, 460, 80], [590, 450, 86], [505, 380, 80], [365, 390, 40], [650, 370, 46]], '#ffd54a');
  for (const [x, y, r] of [[462, 640, 40], [392, 566, 42], [500, 545, 66], [424, 455, 54], [590, 446, 58], [505, 378, 52], [640, 558, 36]]) oval(c, x - 6, y - 8, r, r * .9, '#ffe680', 0);
  for (const [x, y, r] of [[480, 690, 24], [540, 600, 30], [350, 474, 24], [686, 466, 22], [650, 368, 22], [368, 388, 18]]) oval(c, x, y, r, r, '#fff6c8', 0);
  for (const [x, y, r] of [[262, 560, 24], [296, 470, 15], [228, 420, 12], [748, 540, 27], [806, 450, 16], [712, 630, 18], [900, 560, 22], [250, 330, 18], [738, 362, 14], [300, 660, 16], [668, 706, 24], [110, 520, 20], [860, 690, 12], [170, 380, 10]]) bubble(c, x, y, r);
  // POP!
  burst(c, 188, 168, 192, 130, 13, '#ff3fa4', 13); burst(c, 188, 168, 148, 108, 13, '#ffe14d', 0);
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; put(c, 188, 172, 1, -11, () => words(c, 'POP!', 0, 0, 142, '#ee1c36')); c.restore();
  // the cork, with company
  for (const [x, y, l] of [[738, 420, 120], [812, 476, 90], [880, 440, 130], [944, 392, 100]]) line(c, `M${x} ${y}l${-l * .42} ${l}`, '#ffffff', 13);
  put(c, 838, 176, 1, 22, () => {
    const stem = 'M-66 0C-52 40 -56 66 -82 128Q0 156 82 128C56 66 52 40 66 0Z', head = 'M-108 8C-134 -30 -106 -96 0 -98C106 -96 134 -30 108 8Q0 40 -108 8Z';
    shape(c, stem, '#d9975a', 14); flat(c, 'M34 20C34 62 48 96 62 132L78 126C56 76 50 40 60 16Z', '#b97a44');
    shape(c, head, '#e8b278', 14);
    flat(c, 'M70 -74C112 -52 118 -20 102 4Q80 16 52 20C82 -8 90 -44 70 -74Z', '#c98a4a');
    for (const [x, y] of [[-60, -20], [44, -40], [20, 2], [-28, 72], [30, 104], [-44, 108], [6, 46]]) oval(c, x, y, 7, 5, '#a8683a', 0);
    // the wire cage and its cap
    const wire = 'M-30 -90C-76 -54 -84 -6 -62 34M30 -90C76 -54 84 -6 62 34M0 -92V34M-64 34Q0 56 64 34';
    line(c, wire, INK, 15); line(c, wire, '#c5cbe0', 6);
    shape(c, 'M-52 -106Q0 -126 52 -106L48 -86Q0 -68 -48 -86Z', '#ffc93c', 11); line(c, 'M-34 -102Q-4 -112 24 -108', '#fff2a8', 7);
  });
  put(c, 816, 488, 1, -10, () => him(c, { mouth: 'open', hold: 0, hip: 46, handLx: -56, handLy: -128, handRx: 56, handRy: -128, footLx: -16, footLy: -4, footRx: 30, footRy: -22, camY: -36, camRot: 24, hatUp: 10, hatRot: -14, scarfX: -20, scarfY: 46 }, 0, 0, 1.25));
  // she is out of the bottle
  put(c, 596, 652, .88, 48, () => bottle(c));
  const s = 'M-40 1000Q90 960 200 1008Q330 962 420 975Q560 930 760 972T1040 950V1040H-40Z';
  shape(c, s, '#ffffff', 12); line(c, 'M40 985q70 -30 130 14M470 985q90 -22 190 6', '#cfdcf6', 11);
  her(c, { heading: 0, hip: 110, lean: 4, head: -4, footLx: -4, footLy: -14, footRx: 8, footRy: -4, skiL: -20, skiR: 20, pitchL: 6, pitchR: 6, handLx: -62, handLy: -130, handRx: 66, handRy: -128, poles: 0, mouth: 'open', hairUp: 14, hairX: -6, knee: 9 }, 508, isHim() ? 620 : 602, 530, 6);
  spark(c, 915, 370, 26); spark(c, 78, 372, 30); spark(c, 790, 790, 22); spark(c, 372, 90, 20);
}

// ---- Popcorn ----
const kernel = (c, x, y, k = 1, a = 0) => put(c, x, y, k, a, () => { for (const [dx, dy, r] of [[-11, 3, 13], [9, 7, 12], [1, -10, 14]]) oval(c, dx, dy, r, r, '#fff3b0', 11); for (const [dx, dy, r] of [[-11, 3, 13], [9, 7, 12], [1, -10, 14]]) oval(c, dx, dy, r, r, '#fff3b0', 0); oval(c, 0, 1, 7, 6, '#ffc93c', 0); oval(c, -2, -14, 4, 4, '#ffffff', 0); });
const DARK = '#2a1b52';
function rim(c, d, col, w = 11) { const p = new Path2D(d); shape(c, p, col, 13); c.save(); c.clip(p); c.translate(0, w); c.fillStyle = DARK; c.fill(p); c.restore(); }
const ball = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
function viewer(c, x, y, k, col, hat, tilt = 0) {
  put(c, x, y, k, tilt, () => {
    rim(c, 'M-110 210C-112 80 -68 52 0 52C68 52 112 80 110 210Z', col);
    for (const s of [-1, 1]) rim(c, ball(s * 58, 4, 14), col, 7);
    rim(c, ball(0, 0, 60), col);
    if (hat === 1) { rim(c, 'M-66 -6C-72 -96 72 -96 66 -6Q0 -26 -66 -6Z', col); line(c, 'M-62 -18Q0 -40 62 -18', col, 9); rim(c, ball(0, -84, 22), col, 9); }
    else if (hat === 2) { rim(c, 'M-64 -4C-66 -70 -30 -94 18 -86C52 -110 92 -100 96 -66C76 -70 64 -60 58 -46C68 -30 66 -14 64 -4Q0 -26 -64 -4Z', col); rim(c, ball(98, -58, 18), col, 8); }
    else rim(c, 'M-62 4C-80 -60 -34 -76 -20 -70C-14 -96 30 -90 30 -70C66 -78 80 -30 62 4C40 -34 -34 -38 -62 4Z', col);
  });
}
function trollHead(c, x, y, k) {
  put(c, x, y, k, -4, () => {
    rim(c, 'M-170 260C-170 80 -100 40 0 40C100 40 170 80 170 260Z', '#c6ff2e');
    for (const s of [-1, 1]) rim(c, `M${s * 80} -20C${s * 150} -90 ${s * 190} -60 ${s * 160} -6C${s * 138} 30 ${s * 100} 30 ${s * 78} 20Z`, '#c6ff2e');
    rim(c, 'M-96 0C-100 -130 100 -130 96 0C106 80 60 100 0 100C-60 100 -106 80 -96 0Z', '#c6ff2e');
    rim(c, 'M-80 -74C-108 -140 -54 -124 -48 -168C-22 -130 -6 -190 14 -148C50 -186 58 -132 88 -144C78 -106 96 -96 80 -74Q0 -122 -80 -74Z', '#c6ff2e');
  });
}
function tub(c, x, y, k, a) {
  put(c, x, y, k, a, () => {
    for (const [dx, dy, s] of [[-56, -96, 1.3], [-18, -112, 1.5], [24, -100, 1.4], [58, -92, 1.2], [-38, -128, 1.2], [8, -140, 1.3], [44, -124, 1.1]]) kernel(c, dx, dy, s, dx);
    const d = 'M-84 -86H84L62 78Q0 92 -62 78Z'; shape(c, d, '#ffffff', 13); c.save(); c.clip(new Path2D(d));
    for (const q of [-62, -12, 38]) flat(c, `M${q} -90h28l${-q * .2 - 3} 186h-21Z`, '#ee1c36'); flat(c, 'M52 -90H90L66 90H42Z', '#1c123526'); c.restore(); line(c, d, INK, 6);
    shape(c, 'M-90 -92H90V-72H-90Z', '#ffc93c', 10);
  });
}
function curtain(c, s) {
  c.save(); if (s > 0) { c.translate(1000, 0); c.scale(-1, 1); }
  const d = 'M-20 -20H128C112 180 134 330 98 470C74 560 80 640 118 1040H-20Z';
  shape(c, d, '#d8232f', 14); c.save(); c.clip(new Path2D(d));
  for (const [x, w] of [[18, 22], [70, 26]]) line(c, `M${x} -20C${x - 8} 200 ${x + 14} 340 ${x - 8} 480S${x - 10} 800 ${x + 6} 1040`, '#a3122b', w);
  line(c, 'M44 -20C36 200 60 340 36 480S30 800 50 1040', '#ff5a5f', 10); c.restore();
  shape(c, 'M40 500Q78 486 108 500L104 532Q74 522 38 534Z', '#ffc93c', 10); oval(c, 62, 556, 12, 24, '#ffc93c', 8);
  c.restore();
}
function cinema(c) {
  c.fillStyle = '#1d1145'; c.fillRect(0, 0, 1000, 1000);
  // the screen
  shape(c, 'M106 112Q500 88 894 112V668Q500 646 106 668Z', '#3b3a55', 16);
  const d = 'M126 130Q500 108 874 130V646Q500 626 126 646Z';
  c.save(); c.clip(new Path2D(d));
  const sky = c.createLinearGradient(0, 110, 0, 650); sky.addColorStop(0, '#59b6ff'); sky.addColorStop(1, '#eaf8ff'); c.fillStyle = sky; c.fillRect(100, 90, 800, 580);
  oval(c, 760, 220, 52, 52, '#ffe14d', 0);
  shape(c, 'M90 540L230 360L330 470L470 300L620 500L750 380L910 540V700H90Z', '#8db4ee', 10);
  flat(c, 'M470 300L536 388L496 380L470 402L440 376L410 376ZM230 360L280 414L240 406L218 424L194 404ZM750 380L806 430L770 424L750 440L720 418Z', '#ffffff');
  shape(c, 'M90 600Q300 540 520 600T910 570V700H90Z', '#ffffff', 10);
  for (const [x, y, l] of [[150, 210, 150], [134, 300, 100], [170, 420, 130], [720, 320, 140], [776, 440, 110], [690, 540, 160], [160, 530, 90]]) line(c, `M${x} ${y}h${l}`, '#ffffff', 11);
  c.restore();
  // the projector beam
  c.globalAlpha = .16; flat(c, 'M920 -20L990 -20L874 646L126 130Z', '#fff6c8'); c.globalAlpha = .12; flat(c, 'M940 -20L970 -20L640 640L300 130Z', '#ffffff'); c.globalAlpha = 1;
  shape(c, 'M-20 -20H1020V60Q940 100 860 62Q770 104 680 62Q590 104 500 62Q410 104 320 62Q230 104 140 62Q60 100 -20 60Z', '#b3172c', 13);
  curtain(c, -1); curtain(c, 1);
  her(c, { heading: 0, hip: 116, lean: -7, head: 7, footLx: -30, footLy: -28, footRx: 30, footRy: -22, skiL: -46, skiR: 46, pitchL: 20, pitchR: 20, handLx: -76, handLy: -108, handRx: 78, handRy: -100, poleL: -100, poleR: 100, hairX: 12, hairUp: 58, mouth: 'open', knee: 7 }, 500, 690, 580);
  // the audience
  c.save(); c.translate(0, 26);
  viewer(c, 196, 762, .86, '#12c4c9', 1, -5); viewer(c, 368, 780, .8, '#ff3fa4', 0, 4); viewer(c, 528, 786, .76, '#ffe14d', 2); viewer(c, 668, 778, .8, '#7a9bff', 1, 6);
  trollHead(c, 838, 776, .95);
  tub(c, 396, 902, .9, -12);
  viewer(c, 92, 896, 1.15, '#ff7a1a', 2, 7); viewer(c, 272, 920, 1.1, '#c6ff2e', 1, -4); viewer(c, 528, 932, 1.08, '#12c4c9', 0, 3); viewer(c, 750, 924, 1.14, '#ff3fa4', 1, -6); viewer(c, 952, 940, 1.05, '#ffe14d', 0, 8);
  tub(c, 645, 906, 1, 13);
  c.restore();
  for (const [x, y, k, a] of [[170, 660, 1.1, 20], [182, 540, .8, -30], [112, 560, .9, 60], [316, 706, .8, 10], [606, 702, 1, -20], [700, 660, .8, 40], [850, 640, 1.1, -50], [890, 530, .85, 15], [452, 724, .9, 70], [800, 706, .7, 0], [70, 300, 1, 25], [930, 260, 1.1, -15], [952, 440, .8, 35], [56, 470, .7, -40]]) kernel(c, x, y, k * 1.2, a);
}

// ---- Pop star ----
function sign(c) {
  shape(c, 'M262 34Q500 6 738 34L752 210Q500 184 248 210Z', '#7a1fa8', 14);
  line(c, 'M286 54Q500 30 714 54L726 186Q500 164 274 186Z', '#ff3fa4', 9);
  const P = [[0, 4], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [2.8, .5], [2.8, 1.5], [2, 2], [1, 2]], O = [[1, 0], [2, 0], [2.8, .8], [3, 2], [2.8, 3.2], [2, 4], [1, 4], [.2, 3.2], [0, 2], [.2, .8]];
  [[P, 330], [O, 450], [P, 596]].forEach(([dots, x0]) => {
    const at = ([u, v]) => [x0 + u * 26, 62 + v * 27 - Math.sin((x0 + 36 - 250) / 500 * Math.PI) * 14];
    const d = 'M' + dots.map(q => at(q).join(' ')).join('L') + (dots === O ? 'Z' : '');
    line(c, d, INK, 30); line(c, d, '#ff3fa4', 16);
    for (const q of dots) { const [x, y] = at(q); oval(c, x, y, 9.5, 9.5, '#fff6b0', 5); }
  });
}
function speakers(c, x, y) {
  for (const [dy, h] of [[0, 210], [-215, 180], [-400, 150]]) {
    shape(c, `M${x - 86} ${y + dy - h}H${x + 86}V${y + dy}H${x - 86}Z`, '#3b3a55', 13); line(c, `M${x - 70} ${y + dy - h + 16}H${x + 70}`, '#6b6a8c', 8);
    const r = h * .3; oval(c, x, y + dy - h * .43, r, r, '#1c1235', 0); oval(c, x, y + dy - h * .43, r * .74, r * .74, '#6b6a8c', 0); oval(c, x, y + dy - h * .43, r * .34, r * .34, '#c5cbe0', 6);
  }
}
function drummer(c, x, y) {
  shape(c, `M${x - 190} ${y + 64}H${x + 190}V${y + 250}H${x - 190}Z`, '#4b2fa8', 13); line(c, `M${x - 178} ${y + 90}H${x + 178}`, '#ff3fa4', 12);
  put(c, x, y - 70, .43, 0, () => troll(c));
  const stick = (ax, ay, bx, by) => { line(c, `M${ax} ${ay}L${bx} ${by}`, INK, 17); line(c, `M${ax} ${ay}L${bx} ${by}`, '#e8b278', 8); oval(c, bx, by, 9, 9, '#e8b278', 6); };
  stick(x - 163, y - 40, x - 205, y - 118); stick(x + 163, y - 40, x + 118, y - 128);
  for (const s of [-1, 1]) oval(c, x + s * 163, y - 40, 17, 17, '#7fa05b', 9);
  for (const s of [-1, 1]) { line(c, `M${x + s * 172} ${y + 40}V${y + 100}`, INK, 13); oval(c, x + s * 172, y + 36, 54, 13, '#ffc93c', 9, s * .16); }
  shape(c, `M${x - 78} ${y + 10}V${y + 92}Q${x} ${y + 118} ${x + 78} ${y + 92}V${y + 10}Z`, '#ee1c36', 12); oval(c, x, y + 10, 78, 20, '#fff6e0', 10);
  oval(c, x, y + 66, 31, 31, '#ffffff', 8); spark(c, x, y + 66, 22, '#ffe14d', 4);
}
function dancer(c, x, y, i, flip) {
  shadow(c, x, y, 78);
  put(c, x, y, 1.38, 0, () => cast.person(c, { ...cast.GANG[i], mouth: 'open', hip: [6, -82], lean: -9, head: 10, feet: [[-34, 0], [28, -16]], arms: [[-72, -150], [56, -76]] }), flip);
}
const mitt = (c, x, y, a, col, k = 1) => put(c, x, y, k, a, () => { limb(c, [[0, 190], [0, 20]], DARK, 36, 12); shape(c, 'M-27 24C-38 -36 -18 -54 2 -54C24 -54 34 -34 28 -10C46 -30 62 -12 44 8L26 26Z', col, 11); shape(c, 'M-29 18H29V42H-29Z', '#ffffff', 9); });
function popStar(c) {
  const bg = c.createLinearGradient(0, 0, 0, 800); bg.addColorStop(0, '#150b38'); bg.addColorStop(1, '#4b1f7a'); c.fillStyle = bg; c.fillRect(0, 0, 1000, 1000);
  c.globalAlpha = .3; for (const [x, tx, col] of [[60, 420, '#ff3fa4'], [270, 120, '#12c4c9'], [730, 880, '#ffe14d'], [940, 580, '#c6ff2e'], [500, 500, '#ffffff']]) flat(c, `M${x - 18} -10H${x + 18}L${tx + 140} 790H${tx - 140}Z`, col); c.globalAlpha = 1;
  for (const [x1, y1, x2, y2, col] of [[0, 260, 420, 700, '#c6ff2e'], [0, 120, 600, 720, '#12c4c9'], [1000, 250, 560, 700, '#ff3fa4'], [1000, 110, 390, 720, '#c6ff2e']]) { line(c, `M${x1} ${y1}L${x2} ${y2}`, col, 9); line(c, `M${x1} ${y1}L${x2} ${y2}`, '#ffffff', 3); }
  for (const x of [60, 270, 730, 940]) put(c, x, 14, 1, x < 500 ? -22 : 22, () => { shape(c, 'M-26 -20H26L38 36H-38Z', '#3b3a55', 11); oval(c, 0, 36, 38, 11, '#fff6b0', 7); });
  sign(c);
  // smoke
  c.globalAlpha = .34; for (const [x, y, r] of [[60, 700, 110], [210, 740, 90], [350, 706, 100], [520, 740, 120], [690, 710, 96], [820, 744, 100], [960, 700, 120]]) oval(c, x, y, r, r * .72, '#d9c8ff', 0); c.globalAlpha = 1;
  shape(c, 'M-30 760H1030V1030H-30Z', '#2b1b5e', 13); line(c, 'M0 786H1000', '#ff3fa4', 10);
  speakers(c, 40, 770); speakers(c, 962, 770);
  drummer(c, 766, 520);
  dancer(c, 200, 752, 0, 1); dancer(c, 862, 802, 2, -1);
  c.globalAlpha = .45; for (const [x, y, r] of [[120, 800, 80], [330, 790, 66], [680, 796, 70], [900, 808, 84]]) oval(c, x, y, r, r * .5, '#e6d8ff', 0); c.globalAlpha = 1;
  // the star
  const he = isHim(), H = 600, X = 500, Y = 884, k = H / 237;
  shadow(c, X, Y + 4, 150, 26);
  const pose = { gear: 0, heading: 0, hip: 106, hipX: 3, lean: -4, head: -7, look: -.3, stance: 22, footLx: -6, footRx: 8, handLx: he ? -50 : -40, handLy: -47, handRx: 56, handRy: -138, mouth: 'open', hairX: 12, hairUp: 30 };
  her(c, pose, X, Y, H);
  // where the hands ended up
  const hand = s => { const a = pose.lean * Math.PI / 180, sx = s * (he ? 32.5 : 20), sy = he ? -56 : -60.5, x0 = pose.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -pose.hip + sx * Math.sin(a) + sy * Math.cos(a), dx = pose.hipX + (s < 0 ? pose.handLx : pose.handRx) - x0, dy = -pose.hip + (s < 0 ? pose.handLy : pose.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy)); return [X + (x0 + dx * q) * k, Y + (y0 + dy * q) * k]; };
  const [mx, my] = hand(-1), tx = X + (he ? -23 : -18) * k, ty = Y - (pose.hip + (he ? 80 : 72)) * k;
  const ang = Math.atan2(ty - my, tx - mx) * 180 / Math.PI + 90, len = Math.hypot(tx - mx, ty - my);
  put(c, mx, my, 1, ang, () => { line(c, `M0 46V${-len}`, INK, 32); line(c, `M0 46V${-len}`, '#4a4a68', 17); line(c, `M-4 34V${-len + 16}`, '#8b89ad', 5); shape(c, `M-18 ${-len + 6}H18V${-len + 24}H-18Z`, '#ff3fa4', 7); oval(c, 0, -len - 8, 24, 25, '#c5cbe0', 10); line(c, `M-20 ${-len - 8}H20M-15 ${-len - 22}H15M0 ${-len - 30}V${-len + 12}`, '#6b6a8c', 4); oval(c, -8, -len - 17, 6, 6, '#ffffff', 0); });
  put(c, mx, my, 1, ang, () => { oval(c, 0, 6, 25, 23, '#ee1c36', 10); line(c, 'M-10 -2q12 -6 26 2M-12 12q14 -5 28 2', INK, 5); });
  const [px, py] = hand(1);
  put(c, px, py, 1, 16, () => { line(c, 'M-4 -6V-54', INK, 38); line(c, 'M-4 -6V-54', '#ee1c36', 18); oval(c, 0, 4, 26, 25, '#ee1c36', 10); line(c, 'M-13 6q14 -8 28 0M-12 17q13 -6 24 0', INK, 5); });
  spark(c, px - 12, py - 92, 24); spark(c, px + 44, py - 56, 15);
  // the crowd
  for (const [x, y] of [[258, 890], [372, 936], [628, 930], [736, 884], [915, 866], [504, 962]]) { c.globalAlpha = .35; oval(c, x, y - 34, 30, 34, '#ffe14d', 0); c.globalAlpha = 1; shape(c, `M${x - 9} ${y - 20}H${x + 9}V${y + 40}H${x - 9}Z`, '#fff6e0', 8); shape(c, `M${x} ${y - 66}C${x + 18} ${y - 42} ${x + 14} ${y - 26} ${x} ${y - 26}C${x - 14} ${y - 26} ${x - 18} ${y - 42} ${x} ${y - 66}Z`, '#ffb52e', 7); }
  [[316, 940, -14, '#ff3fa4'], [432, 978, 8, '#12c4c9'], [574, 972, -10, '#c6ff2e'], [690, 946, 16, '#ffe14d'], [808, 912, -12, '#ff7a1a'], [968, 930, -20, '#12c4c9'], [888, 972, 6, '#ff3fa4'], [262, 990, 14, '#ffe14d']].forEach(([x, y, a, col]) => mitt(c, x, y, a, col));
  flat(c, 'M-20 1000Q60 950 130 982Q220 940 300 986Q390 954 470 992Q560 956 640 990Q730 946 810 986Q900 954 1020 980V1020H-20Z', DARK);
  // the biggest fan
  put(c, 122, 1052, 1, -4, () => {
    him(c, { mouth: 'grin', hip: 30, hold: 0, camY: -38, handLx: -55, handLy: -128, handRx: 55, handRy: -128, hatRot: -10 }, 0, 0, 1.45);
    const y = -231;
    put(c, 0, y - 72, 1, 3, () => { shape(c, 'M-118 -64H118V62H-118Z', '#ffffff', 12); cast.heart(c, 0, 8, 2.9, '#ff3f6c', 4); oval(c, -26, -26, 14, 9, '#ff9ab4', 0, -.6); });
    for (const s of [-1, 1]) oval(c, s * 80, y + 2, 14, 14, '#736c8f', 8);
  });
}

export default [
  { id: 'pop1', name: 'Pop!', hint: 'Stand clear of the cork.', heads: ['Best before: right now', 'Vintage 1995. Very fizzy.'], draw: popBang },
  { id: 'pop2', name: 'Popcorn', hint: 'Sold out. Every seat.', heads: ['The jump lasts three hours', 'Two thumbs up, says row seven'], draw: cinema },
  { id: 'pop3', name: 'Pop star', hint: 'One night only.', heads: ['One night only. Bring earplugs.', 'The solo was mostly wind'], draw: popStar }
];
