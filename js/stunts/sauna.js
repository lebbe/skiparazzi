import Skier from '../skier.js';
import * as cast from '../cast.js';
import { isHim } from '../who.js';
import { INK, R, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, slope } from '../sets.js';

const SKIN = ['#f6b9a0', '#c98a5e', '#f2b48c', '#8d5a3c'];
const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123526', 0);
const steamLine = (c, x, y, k = 1, w = 14) => { c.globalAlpha = .75; line(c, `M${x} ${y}q${22 * k} ${-24 * k} 0 ${-48 * k}t0 ${-48 * k}`, '#fff', w); c.globalAlpha = 1; };

// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)
function hand(pose, side, x, y, h) {
  const p = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = p.lean * R, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = p.hipX + (side < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (side < 0 ? p.handLy : p.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * q) * h / 237, y + (y0 + dy * q) * h / 237];
}
// a gloved fist closed round whatever was drawn after her
const grip = (c, [x, y], k, a = 0) => put(c, x, y, k, a, () => { oval(c, 0, 0, 10, 10, '#ee1c36', 4); line(c, 'M-4 -4q6 -3 10 1M-5 2q6 -2 11 1', INK, 2.2); });

const cheeks = (c, x, y, d = 17) => { for (const s of [-1, 1]) oval(c, x + s * d, y, 8, 5.5, '#ff5a6e', 0); };
// A sauna regular on his feet, towel well wrapped. About 200 tall, feet at 0,0.
function member(c, i, o = {}) {
  const skin = SKIN[i % 4];
  cast.person(c, { suit: skin, suit2: skin, pants: skin, skin, glove: skin, boot: skin, bare: 1, hair: ['#b4442a', '#1f1b2e', '#c5cbe0', '#6b3b22'][i % 4], tash: 1, hat: i % 4 === 2 ? 'bald' : '', mouth: 'flat', ...o });
  shape(c, 'M-35 -98Q0 -88 35 -98L42 -34Q0 -24 -42 -34Z', '#ffffff', 9); flat(c, 'M22 -92L34 -96L41 -36L26 -32Z', '#cfd8ee'); line(c, 'M-39 -49Q0 -39 39 -49', '#ee1c36', 6); line(c, 'M8 -93L18 -74', INK, 4);
}

// ---- towel snatcher ----
function shyMan(c) {
  const skin = '#f6b9a0';
  for (const s of [-1, 1]) { limb(c, [[s * 22, -52], [s * 17, -30], [s * 27, -10]], skin, 22, 11); oval(c, s * 33, -7, 20, 11, skin, 8); }
  oval(c, 0, -92, 60, 58, skin, 10);
  // head
  for (const s of [-1, 1]) oval(c, s * 37, -170, 8, 11, skin, 7);
  oval(c, 0, -172, 37, 38, skin, 10);
  for (const s of [-1, 1]) shape(c, `M${s * 34} -186C${s * 50} -184 ${s * 48} -158 ${s * 36} -158Z`, '#b4442a', 6);
  line(c, 'M-4 -208q2 -18 18 -16M-2 -208q-8 -12 -18 -8', INK, 4.5);
  for (const s of [-1, 1]) { oval(c, s * 13, -180, 8, 9, '#fff', 4); oval(c, s * 16, -179, 3.4, 4, INK, 0); line(c, `M${s * 5} -196L${s * 22} -191`, '#7a2e1c', 5); }
  cheeks(c, 0, -164, 25); oval(c, 0, -167, 8, 6.5, '#ea8d74', 4);
  shape(c, 'M0 -162C-8 -168 -22 -163 -32 -150C-18 -148 -6 -152 0 -157C6 -152 18 -148 32 -150C22 -163 8 -168 0 -162Z', '#b4442a', 5);
  line(c, 'M-8 -143q4 -5 8 0t8 0', INK, 4);
  // the bucket, chest to knees
  shape(c, 'M-66 -124L-55 -38Q0 -22 55 -38L66 -124Z', '#d9975a', 10);
  flat(c, 'M30 -118L62 -121L53 -41Q40 -36 24 -34Z', '#b06a35');
  for (const x of [-38, -13, 13, 38]) line(c, `M${x * 1.18} -118L${x} -36`, '#8a5236', 4);
  for (const [y, w] of [[-103, 63], [-55, 57]]) { line(c, `M${-w} ${y}Q0 ${y + 14} ${w} ${y}`, INK, 17); line(c, `M${-w} ${y}Q0 ${y + 14} ${w} ${y}`, '#8b92b5', 8); }
  oval(c, 0, -124, 66, 11, '#e8b278', 9); oval(c, 0, -123, 52, 6, '#7d4722', 0);
  for (const s of [-1, 1]) { limb(c, [[s * 46, -130], [s * 84, -100], [s * 66, -90]], skin, 20, 11); oval(c, s * 60, -90, 13, 14, skin, 8); line(c, `M${s * 56} -95h${-s * 8}M${s * 56} -87h${-s * 8}`, INK, 3); }
}
function snatcher(c) {
  slope(c, 0);
  shape(c, 'M-40 590Q200 520 470 600T1040 640V1040H-40Z', '#e3eeff', 12);
  shadow(c, 165, 610, 135);
  put(c, 165, 608, 1.3, 0, () => cast.hut(c, .15));
  steamLine(c, 62, 470, .9); steamLine(c, 272, 500, .8);
  flat(c, 'M-40 790Q430 700 1040 850V1040H-40Z', '#f7fbff');
  line(c, 'M230 1040Q330 960 420 935M330 1040Q410 975 500 955', '#cfdcf6', 14);
  for (const [x, y, k] of [[925, 700, 1], [846, 660, .7], [990, 790, 1.15]]) put(c, x, y, k, 0, () => {
    shadow(c, 0, 4, 60); shape(c, 'M-11 4V-30H11V4Z', '#8a5236', 8);
    shape(c, 'M0 -230L42 -160H24L62 -96H40L76 -22Q0 0 -76 -22L-40 -96H-62L-24 -160H-42Z', '#2f8f5a', 11); flat(c, 'M0 -230L42 -160H24L62 -96H40L76 -22Q48 -15 22 -13Q30 -130 0 -230Z', '#1f6e47');
    flat(c, 'M0 -230L24 -188Q10 -196 0 -186Q-10 -196 -24 -188Z', '#ffffff'); line(c, 'M-40 -96q14 10 28 0M14 -160q10 8 18 0', '#ffffff', 9);
  });
  // footprints from the sauna
  for (let i = 0; i < 4; i++) oval(c, 190 + (i % 2) * 34, 638 + i * 30, 13, 7, '#b9c8ee', 0);
  shadow(c, 214, 896, 140);
  put(c, 214, 890, 1.9, -2, () => shyMan(c));
  for (const [x, y, s] of [[62, 560, -1], [44, 690, -1], [66, 815, -1], [368, 560, 1], [390, 690, 1], [366, 815, 1]]) line(c, `M${x} ${y}l${s * 16} 13l${-s * 8} 15l${s * 16} 13`, '#2c7fb8', 8);
  shadow(c, 650, 954, 215, 34);
  const pose = { heading: 28, lean: 3, hip: 104, hipX: 0, head: 5, look: .3, handLx: -66, handLy: -48, handRx: 58, handRy: -135, poles: 0, mouth: 'open', hairX: -22, hairUp: 30 };
  her(c, pose, 640, 940, 650);
  // the captured flag
  const [x, y] = hand(pose, 1, 640, 940, 650);
  put(c, x, y, 1, isHim() ? 12 : 0, () => {
    const towel = 'M12 16C24 -44 30 -110 22 -182C-50 -230 -120 -146 -200 -176C-270 -204 -330 -216 -390 -174C-368 -138 -380 -96 -356 -54C-300 -92 -240 -102 -180 -80C-120 -60 -60 -100 -36 -52Q-22 -20 -14 16Z';
    shape(c, towel, '#ffffff', 12);
    c.save(); c.clip(new Path2D(towel));
    flat(c, 'M40 -112C-50 -156 -120 -84 -200 -116C-280 -146 -330 -146 -420 -106V-68C-330 -108 -280 -108 -200 -78C-120 -46 -50 -118 40 -74Z', '#ee1c36');
    flat(c, 'M-130 -200C-110 -140 -150 -100 -125 -30L-80 -34C-100 -100 -66 -140 -90 -200ZM-290 -200C-270 -130 -310 -100 -288 -40L-262 -48C-278 -110 -246 -140 -262 -200Z', '#8ea6d84d');
    c.restore(); line(c, towel, INK, 5);
    for (let i = 0; i < 7; i++) line(c, `M${-386 + i * 4} ${-166 + i * 17}l-26 ${4 + i % 2 * 5}`, INK, 6);
    line(c, isHim() ? 'M-440 -46q30 22 70 18' : 'M-420 -221q40 -30 90 -24M-440 -46q30 22 70 18', '#ffffff', 10);
  });
  grip(c, [x, y], 650 / 237 * 1.05, 10);
}

// ---- laundry day ----
function towelOnLine(c, i, x, y, loose) {
  put(c, x, y, 1, [2, -2, 1.5, -1.5, 2, -3][i], () => {
    c.scale(.86, .94);
    const d = loose ? 'M-50 0Q0 8 50 12L56 190Q20 206 -6 196T-50 194Z' : 'M-50 0Q0 9 50 0L53 188Q27 200 0 190T-53 190Z';
    const base = ['#ffffff', '#12c4c9', '#ffe14d', '#ff9ac4', '#c6ff2e', '#ffffff'][i];
    shape(c, d, base, 11);
    c.save(); c.clip(new Path2D(d));
    if (i === 0) for (const yy of [34, 62, 150]) flat(c, `M-70 ${yy}H70V${yy + 16}H-70Z`, '#ee1c36');
    if (i === 1) for (let r = 0; r < 6; r++) for (let q = 0; q < 3; q++) oval(c, -34 + q * 34 + (r % 2) * 16 - 8, 24 + r * 32, 9, 9, '#ffffff', 0);
    if (i === 2) for (const [dx, dy] of [[-18, 50], [16, 104], [-14, 160]]) put(c, dx, dy, .8, 0, () => { shape(c, 'M-30 0C-34 24 26 28 30 -2L14 4Q6 -2 2 -6C12 -34 -30 -36 -28 -10Q-24 -2 -30 0Z', '#ffffff', 6); shape(c, 'M-26 -18L-44 -12L-27 -7Z', '#ff8c2b', 4); oval(c, -16, -20, 3.5, 3.5, INK, 0); });
    if (i === 3) for (let dx = -44; dx < 60; dx += 32) flat(c, `M${dx} -10h14V220h-14Z`, '#ffffff');
    if (i === 4) for (const [dx, dy] of [[-24, 40], [22, 74], [-18, 120], [20, 160]]) cast.heart(c, dx, dy, .7, '#7a35e0', 0);
    if (i === 5) for (let yy = 30; yy < 170; yy += 44) line(c, `M-60 ${yy}l30 22l30 -22l30 22l30 -22`, '#3456d8', 13);
    flat(c, 'M26 -10H70V220H36Z', '#1c123520');
    line(c, 'M-60 172Q0 182 60 172', '#1c123555', 5);
    c.restore();
    for (let dx = -40; dx <= 40; dx += 16) line(c, `M${dx} ${loose ? 201 : 195}v11`, INK, 5);
  });
}
const peg = (c, x, y, a = 0) => put(c, x, y, 1, a, () => { shape(c, 'M-9 -20H9L11 24H2L0 4L-2 24H-11Z', '#d9975a', 6); line(c, 'M-10 -4H10', '#6b6a8c', 5); });
function birch(c, x, top) {
  shadow(c, x, 905, 58);
  shape(c, `M${x - 22} 910L${x - 16} ${top}Q${x} ${top - 16} ${x + 16} ${top}L${x + 22} 910Z`, '#fffaf0', 11);
  flat(c, `M${x + 5} ${top}L${x + 15} ${top + 2}L${x + 21} 904H${x + 8}Z`, '#d9d5e6');
  for (let i = 0, y = top + 40; y < 880; y += 74, i++) line(c, `M${x + (i % 2 ? 16 : -16)} ${y}q${i % 2 ? -14 : 14} 5 ${i % 2 ? -22 : 22} 0`, INK, 7);
  oval(c, x, top - 8, 26, 12, '#ffffff', 7);
}
// head and bare shoulders; the bush takes care of the rest
function peeker(c, i, x, y, k, a, mood) {
  put(c, x, y, k, a, () => {
    const skin = SKIN[i % 4], hair = ['#b4442a', '#1f1b2e', '#c5cbe0', '#6b3b22'][i % 4];
    shape(c, 'M-64 130C-72 40 -40 28 0 28C40 28 72 40 64 130Z', skin, 10);
    for (const s of [-1, 1]) oval(c, s * 36, -8, 8, 11, skin, 7);
    oval(c, 0, -10, 36, 40, skin, 10);
    if (i !== 2) shape(c, 'M-37 -16C-46 -68 46 -68 37 -16C28 -36 14 -38 0 -36C-14 -38 -28 -36 -37 -16Z', hair, 8);
    else { for (const s of [-1, 1]) shape(c, `M${s * 33} -26C${s * 50} -24 ${s * 48} 2 ${s * 36} 2Z`, hair, 6); line(c, 'M-14 -40q10 -8 20 -4', '#ffffff', 6); }
    for (const s of [-1, 1]) { oval(c, s * 13, -16, 9, 10, '#fff', 4); oval(c, s * 13 + mood, -15, 3.6, 4.4, INK, 0); line(c, `M${s * 4} -36L${s * 22} -30`, INK, 5); }
    cheeks(c, 0, 0, 24); oval(c, 0, -3, 7.5, 6, '#ea8d74', 4);
    if (i === 1) oval(c, 0, 19, 9, 10, '#7a1230', 4); else line(c, 'M-9 19q4.5 -6 9 0t9 0', INK, 4);
    shape(c, 'M0 4C-7 -1 -18 3 -26 14C-15 16 -5 13 0 9C5 13 15 16 26 14C18 3 7 -1 0 4Z', hair, 4);
  });
}
function bush(c) {
  shadow(c, 285, 948, 290, 30);
  const blob = 'M20 940C-30 900 -10 820 50 812C40 750 110 720 160 752C185 700 270 700 295 746C330 702 420 708 432 764C490 736 560 780 540 840C600 860 600 930 540 946Q290 972 20 940Z';
  shape(c, blob, '#2f8f5a', 14);
  c.save(); c.clip(new Path2D(blob));
  flat(c, 'M0 900Q150 860 260 905T600 880V1000H0Z', '#1f6e47');
  for (const [x, y] of [[90, 858], [190, 812], [300, 872], [420, 822], [500, 890], [150, 910], [360, 920]]) line(c, `M${x - 26} ${y}q13 22 28 0q13 22 28 0`, '#1f6e47', 9);
  c.restore();
  for (const [x, y, w] of [[92, 800, 52], [222, 740, 56], [368, 746, 56], [490, 788, 40]]) shape(c, `M${x - w} ${y + 12}C${x - w} ${y - 26} ${x + w} ${y - 30} ${x + w} ${y + 8}Q${x + w * .6} ${y + 26} ${x + w * .3} ${y + 12}Q${x} ${y + 30} ${x - w * .4} ${y + 13}Q${x - w * .7} ${y + 28} ${x - w} ${y + 12}Z`, '#ffffff', 8);
}
function laundry(c) {
  slope(c, 0);
  for (const [x, y, k] of [[470, 130, 1], [830, 200, .75]]) put(c, x, y, k, 0, () => shape(c, 'M-90 20C-130 20 -120 -30 -76 -24C-70 -70 10 -74 22 -34C60 -60 110 -20 84 0C124 2 110 30 84 26Q0 34 -90 20Z', '#ffffff', 9));
  shape(c, 'M-40 800Q420 720 1040 820V1040H-40Z', '#f7fbff', 12);
  birch(c, 45, 222); birch(c, 958, 250);
  const rope = x => 290 + (x - 45) / 913 * 30 + Math.sin((x - 45) / 913 * Math.PI) * 28;
  let d = 'M45 290'; for (let x = 75; x <= 958; x += 30) d += `L${x} ${rope(x).toFixed(1)}`; d += 'L958 320';
  line(c, d, INK, 13); line(c, d, '#c97b34', 5);
  const xs = [118, 219, 320, 421, 522, 623];
  xs.forEach((x, i) => { towelOnLine(c, i, x, rope(x) + 2, i === 5); peg(c, x - 32, rope(x - 32) + 3, -6); if (i < 5) peg(c, x + 32, rope(x + 32) + 3, 6); });
  // the owners
  peeker(c, 0, 128, 668, 1.12, -9, 2.5);
  peeker(c, 2, 438, 680, 1.1, 8, 3);
  // one of them waves for help
  limb(c, [[318, 750], [240, 660], [246, 590]], SKIN[1], 30, 12); put(c, 246, 574, 1, -14, () => { for (const [x, y] of [[-17, -15], [-6, -23], [7, -23], [18, -15]]) limb(c, [[x * .5, 0], [x, y]], SKIN[1], 10, 9); oval(c, 0, 4, 18, 18, SKIN[1], 8); flat(c, 'M-12 -4h24v10h-24z', SKIN[1]); });
  line(c, 'M206 554q-14 14 -10 34M284 544q18 8 22 28', INK, 7);
  peeker(c, 1, 310, 650, 1.18, 0, 2);
  steamLine(c, 424, 622, .7); steamLine(c, 458, 630, .6, 11);
  put(c, 66, 604, 1, 0, () => shape(c, 'M0 -26C14 -6 20 6 10 16C0 24 -14 16 -10 2Z', '#8fe0f0', 6));
  bush(c);
  // the laundry basket, one towel still to go
  shadow(c, 655, 940, 84);
  shape(c, 'M598 868C594 836 634 838 648 856C668 830 718 840 712 870Z', '#ff9ac4', 9); line(c, 'M622 852q10 8 12 18M682 850q-8 10 -8 20', '#ffffff', 7);
  shape(c, 'M584 866H726L710 932Q655 946 600 932Z', '#d9975a', 11); line(c, 'M594 892Q655 904 716 892M599 915Q655 927 711 915', '#a8683a', 6); for (let x = 612; x < 710; x += 29) line(c, `M${x} 874V936`, '#a8683a', 5);
  shape(c, 'M578 860Q655 874 732 860V878Q655 892 578 878Z', '#e8b278', 9);
  // the star, pegging up number six
  shadow(c, 836, 956, 150, 28);
  const pose = { gear: 0, heading: 0, hip: 106, hipX: 4, lean: -5, head: 6, look: -.3, handLx: -84, handLy: -108, handRx: 34, handRy: 2, mouth: 'smile', hairX: 6, stance: 19 };
  her(c, pose, 836, 950, 640);
  const h = hand(pose, -1, 836, 950, 640);
  peg(c, h[0] - 22, h[1] - 16, -34); grip(c, h, 640 / 237, -30);
  // a basket at the feet, one spare peg in the other hand
  const r = hand(pose, 1, 836, 950, 640); peg(c, r[0] + 4, r[1] + 18, 14); grip(c, r, 640 / 237, 20);
}

// ---- honorary member ----
function ladle(c, hx, hy, a) {
  put(c, hx, hy, 1, a, () => { line(c, 'M0 14V-58', INK, 17); line(c, 'M0 14V-58', '#d9975a', 8); shape(c, 'M-22 -82C-22 -52 22 -52 22 -82Z', '#b06a35', 8); oval(c, 0, -82, 22, 7, '#e8b278', 6); });
}
function saluter(c, x, y, k, i, s) { // s: which side of him faces the star
  shadow(c, x, y, 34 * k);
  put(c, x, y, k, 0, () => {
    const up = [s * 42, -188], rest = [-s * 46, -90];
    member(c, i, { arms: s > 0 ? [rest, up] : [up, rest], mouth: i % 2 ? 'smile' : 'flat', eyes: i === 3 ? 0 : 1 });
    ladle(c, up[0], up[1], s * 10); oval(c, up[0], up[1], 12, 12, SKIN[i % 4], 8);
    cheeks(c, 0, -183, 18);
  });
}
function herald(c, x, y, k) {
  shadow(c, x, y, 34 * k);
  put(c, x, y, k, 0, () => {
    member(c, 1, { arms: [[-20, -160], [-52, -166]], mouth: 'flat', eyes: 0, tash: 0 });
    // the horn, raised to the sky
    put(c, -6, -176, 1, 58, () => { line(c, 'M0 0H-52', INK, 19); line(c, 'M0 0H-52', '#ffcf3f', 9); shape(c, 'M-46 -7Q-70 -9 -88 -28V28Q-70 9 -46 7Z', '#ffcf3f', 8); oval(c, -88, 0, 9, 28, '#b97a12', 7); oval(c, 0, 0, 5, 9, '#ffcf3f', 6); shape(c, 'M-42 8H-16V34L-29 26L-42 34Z', '#ee1c36', 6); });
    oval(c, -20, -162, 11, 11, SKIN[1], 7); oval(c, -48, -172, 11, 11, SKIN[1], 7); cheeks(c, 0, -185, 17);
  });
  for (const [nx, ny, s] of [[x - 70, y - 500, 1], [x + 28, y - 455, .85]]) put(c, nx, ny, s, -8, () => { oval(c, -10, 16, 15, 11, '#ffe14d', 7, -.4); line(c, 'M4 14V-30Q16 -20 24 -8', INK, 16); line(c, 'M4 14V-30Q16 -20 24 -8', '#ffe14d', 6); });
}
function honorary(c) {
  const sky = c.createLinearGradient(0, 0, 0, 700); sky.addColorStop(0, '#5b2a86'); sky.addColorStop(.6, '#ff6f61'); sky.addColorStop(1, '#ffc75f'); c.fillStyle = sky; c.fillRect(0, 0, 1000, 1000);
  // the hut wall
  shape(c, 'M70 780V300L500 80L930 300V780Z', '#b06a35', 14);
  for (let y = 300; y < 780; y += 46) line(c, `M76 ${y}H924`, '#7d4722', 7);
  for (let y = 116; y < 300; y += 46) { const w = (y - 80) * 1.95; line(c, `M${500 - w} ${y + 8}H${500 + w}`, '#7d4722', 7); }
  shape(c, 'M20 310L500 40L980 310L950 350L500 100L50 350Z', '#ffffff', 13);
  shape(c, 'M376 780V440Q500 390 624 440V780Z', '#5b3522', 13); line(c, 'M438 424V776M500 415V776M562 424V776', '#3f2418', 7);
  for (const x of [190, 810]) { c.globalAlpha = .3; oval(c, x, 450, 110, 110, '#ffe14d', 0); c.globalAlpha = 1; shape(c, `M${x - 56} 400H${x + 56}V496H${x - 56}Z`, '#ffd23c', 13); line(c, `M${x} 404V492M${x - 52} 448H${x + 52}`, INK, 8); shape(c, `M${x - 70} 496H${x + 70}V516H${x - 70}Z`, '#ffffff', 9); }
  // porch floor and step
  shape(c, 'M-20 760H1020V1020H-20Z', '#d9975a', 13); for (let y = 812; y < 1000; y += 52) line(c, `M0 ${y}H1000`, '#a8683a', 7);
  for (let i = 0; i < 9; i++) line(c, `M${60 + i * 120 + (i % 2) * 40} ${764 + (i % 4) * 52}v46`, '#a8683a', 6);
  for (const x of [28, 972]) { shape(c, `M${x - 22} 180H${x + 22}V800H${x - 22}Z`, '#8a5236', 12); line(c, `M${x - 6} 200V780`, '#b06a35', 8); }
  for (const [x, y, k] of [[110, 700, 1], [330, 390, .9], [665, 380, 1], [900, 690, .9]]) steamLine(c, x, y, k, 18);
  // banner
  c.save(); c.translate(0, -94);
  line(c, 'M28 190L120 214M972 190L880 214', INK, 9);
  shape(c, 'M100 176Q500 236 900 176L886 222L912 286Q500 350 88 286L114 222Z', '#ffffff', 13);
  line(c, 'M128 200Q500 256 872 200M118 270Q500 328 882 270', '#ee1c36', 9);
  c.textAlign = 'center';
  { const t = 'MEMBER FOR LIFE'; c.font = '78px "Lilita One",sans-serif'; const wide = c.measureText(t).width; let at = 500 - wide / 2;
    for (const ch of t) { const w = c.measureText(ch).width, x = at + w / 2, u = (x - 100) / 800; at += w; c.save(); c.translate(x, 262 + 120 * u * (1 - u) - 4); c.rotate(Math.atan(120 * (1 - 2 * u) / 800)); words(c, ch, 0, 0, 78, '#ffcf3f'); c.restore(); } }
  c.textAlign = 'left'; c.restore();
  saluter(c, 262, 836, 1.6, 2, 1);
  saluter(c, 738, 836, 1.6, 3, -1);
  saluter(c, 100, 946, 1.7, 0, 1);
  herald(c, 902, 946, 1.7);
  shadow(c, 500, 962, 180, 28);
  const H = 640, Y = 950, he = isHim(), k = H / 237;
  const pose = { gear: 0, heading: 0, hip: 108, hipX: 0, lean: 0, head: 3, look: 0, handLx: -50, handLy: -28, handRx: 72, handRy: -84, mouth: 'smile', hairX: 0, stance: 19 };
  const sy = Y - (108 + (he ? 56 : 60.5)) * k, sw = (he ? 36 : 23) * k;
  // the golden towel, hanging as a cape
  put(c, 500, sy, 1, 0, () => {
    const cape = `M${-sw} -26Q0 -48 ${sw} -26C${sw + 50} 90 ${sw + 36} 240 ${sw + 92} 372Q${sw + 20} 400 40 372Q-10 404 -80 378Q${-sw - 40} 402 ${-sw - 92} 372C${-sw - 36} 240 ${-sw - 50} 90 ${-sw} -26Z`;
    shape(c, cape, '#ffcf3f', 13);
    c.save(); c.clip(new Path2D(cape)); line(c, 'M-240 326Q0 370 240 326', '#fff2a8', 22); line(c, 'M-240 352Q0 396 240 352', '#b97a12', 10);
    for (const s of [-1, 1]) flat(c, `M${s * (sw - 6)} 40C${s * (sw + 30)} 160 ${s * (sw + 6)} 260 ${s * (sw + 40)} 390L${s * (sw + 6)} 390C${s * (sw - 12)} 260 ${s * (sw + 4)} 160 ${s * (sw - 6)} 40Z`, '#e8a822'); c.restore();
  });
  her(c, pose, 500, Y, H);
  // the two ends of the towel over the shoulders, with a clasp chain
  for (const s of [-1, 1]) put(c, 500 + s * sw * .86, sy - 6, 1, -s * 5, () => {
    shape(c, 'M-21 -8Q0 -22 21 -8L27 118Q0 130 -27 118Z', '#ffcf3f', 10); line(c, 'M-22 90Q0 100 22 90', '#fff2a8', 11); line(c, 'M-24 108Q0 118 24 108', '#b97a12', 6); line(c, 'M-8 0L-12 74', '#fff2a8', 7);
    for (let x = -20; x <= 20; x += 13) line(c, `M${x} 126v13`, INK, 5);
  });
  // the birch whisk, held like a sceptre
  const h = hand(pose, 1, 500, Y, H);
  put(c, h[0], h[1], 1, 16, () => {
    line(c, 'M0 44V-58', INK, 25); line(c, 'M0 44V-58', '#d9975a', 13);
    for (const [dx, dy] of [[-46, -118], [-24, -150], [2, -164], [28, -148], [48, -116]]) line(c, `M0 -52Q${dx * .3} ${dy * .6} ${dx} ${dy}`, '#7d4722', 8);
    for (const [x, y, a] of [[-48, -108, -50], [-30, -100, -30], [-54, -136, -40], [-30, -156, -20], [-6, -176, -6], [16, -170, 14], [38, -148, 30], [56, -120, 50], [34, -102, 40], [-14, -134, -10], [14, -130, 12], [0, -100, 0], [-2, -156, 0]]) put(c, x, y, 1, a, () => { shape(c, 'M0 -24C20 -12 17 14 0 24C-17 14 -20 -12 0 -24Z', '#59b35a', 7); line(c, 'M0 -14V18', '#2f8f5a', 4); });
    shape(c, 'M-15 -58H15V-40H-15Z', '#ee1c36', 7);
  });
  grip(c, h, k, 16);
  for (const [x, y, r] of [[322, 500, 24], [668, 610, 18], [312, 720, 15], [800, 380, 20]]) put(c, x, y, 1, 0, () => shape(c, `M0 ${-r}Q${r * .18} ${-r * .18} ${r} 0Q${r * .18} ${r * .18} 0 ${r}Q${-r * .18} ${r * .18} ${-r} 0Q${-r * .18} ${-r * .18} 0 ${-r}Z`, '#fff29a', 6));
}

export default [
  { id: 'sauna1', name: 'Towel snatcher', hint: 'He would like it back.', heads: ['He would like it back, please', 'A cold front is moving in'], draw: snatcher },
  { id: 'sauna2', name: 'Laundry day', hint: 'Six towels on a line.', heads: ['Six towels up. Six men short.', 'Nobody look behind that bush'], draw: laundry },
  { id: 'sauna3', name: 'Honorary member', hint: 'The golden towel.', heads: ['And the golden towel goes to...', 'Lifetime pass. Dress code: steam.'], draw: honorary }
];
