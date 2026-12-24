import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him } from '../sets.js';
import { isHim } from '../who.js';

const poly = pts => 'M' + pts.map(q => q.join(' ')).join('L') + 'Z';
const shadow = (c, x, y, rx, ry, a = .25) => { c.globalAlpha = a; oval(c, x, y, rx, ry, INK, 0); c.globalAlpha = 1; };
const centred = (c, fn) => { c.save(); c.textAlign = 'center'; c.lineJoin = 'round'; fn(); c.restore(); };

// ---- blur1: the forest ----
function fir(c, x, y, k, f) { put(c, x, y, k, 0, () => { flat(c, 'M-9 0V-40H9V0Z', '#4a4438'); flat(c, 'M0 -250L42 -178H22L62 -112H36L80 -36H-80L-36 -112H-62L-22 -178H-42Z', f); }); }
function trunk(c, x, w, lean, f, dark, light) {
  shape(c, `M${x - w / 2 + lean} -30L${x + w / 2 + lean} -30C${x + w * .42} 300 ${x + w * .46} 660 ${x + w * .56} 850Q${x + w * .72} 930 ${x + w} 975Q${x + w * .2} 950 ${x} 978Q${x - w * .3} 945 ${x - w} 975Q${x - w * .66} 920 ${x - w * .55} 840C${x - w * .45} 620 ${x - w * .42} 300 ${x - w / 2 + lean} -30Z`, f, 14);
  flat(c, `M${x + w * .12 + lean} -20H${x + w * .46 + lean}C${x + w * .36} 320 ${x + w * .4} 660 ${x + w * .52} 870L${x + w * .2} 935C${x + w * .1} 600 ${x + w * .06} 300 ${x + w * .12 + lean} -20Z`, dark);
  for (const [dx, y, h] of [[-.28, 80, 120], [-.1, 300, 90], [-.3, 470, 140], [0, 640, 110], [-.18, 790, 80], [.3, 200, 80], [.28, 560, 100]]) line(c, `M${x + dx * w} ${y}q10 ${h / 2} -2 ${h}`, dark, 10);
  line(c, `M${x - w * .34 + lean} 0Q${x - w * .3} 200 ${x - w * .32} 420`, light, 9);
}
// the sole of a ski boot, pressed deep into the snow, toe to the right
function print(c, x, y, k, a) {
  put(c, x, y, k, a, () => {
    c.scale(1, .68);
    const sole = 'M-72 -26Q-74 -48 -44 -48Q-20 -48 -8 -34Q4 -26 18 -40Q40 -58 66 -46Q94 -28 94 0Q94 28 66 46Q40 58 18 40Q4 26 -8 34Q-20 48 -44 48Q-74 48 -72 26Z';
    line(c, sole, '#ffffff', 26); shape(c, sole, '#7f8699', 9); flat(c, 'M-66 -30Q-66 -42 -44 -42Q-22 -42 -10 -28Q4 -18 22 -34Q42 -50 64 -40Q80 -28 84 -10Q56 -30 28 -18Q4 -2 -14 -18Q-34 -34 -66 -20Z', '#565d73');
    for (const [u, h] of [[-50, 22], [-30, 22], [30, 28], [52, 28], [72, 18]]) line(c, `M${u - 6} ${-h}l12 ${h}l-12 ${h}`, '#4a5066', 9);
  });
}
function streak(c, x, y, len, w, f, a) { c.globalAlpha = a; flat(c, `M${x} ${y - w}C${x - len * .3} ${y - w * 1.3} ${x - len * .7} ${y - w * .4} ${x - len} ${y}C${x - len * .65} ${y + w * .35} ${x - len * .3} ${y + w} ${x} ${y + w}Q${x + w} ${y} ${x} ${y - w}Z`, f); c.globalAlpha = 1; }
function forest(c) {
  c.fillStyle = '#b4b6a6'; c.fillRect(0, 0, 1000, 1000); oval(c, 520, 300, 420, 260, '#c3c4b4', 0);
  for (let i = 0; i < 17; i++) fir(c, 30 + i * 61, 560 + (i * 37) % 40, .95 + (i * 7 % 5) * .13, '#939a85');
  flat(c, 'M0 540Q250 505 500 545T1000 525V1000H0Z', '#a6aa98');
  for (let i = 0; i < 12; i++) if (i < 4 || i > 7) fir(c, 10 + i * 89, 640 + (i * 53) % 46, 1.25 + (i * 3 % 4) * .2, '#6d7560');
  fir(c, 405, 610, 1, '#7a826c'); fir(c, 640, 600, 1.15, '#7a826c');
  shape(c, 'M-20 660Q180 610 390 660Q560 690 720 640Q880 605 1020 650V1020H-20Z', '#dcded4', 10);
  flat(c, 'M-20 770Q200 720 420 800Q640 870 1020 760V1020H-20Z', '#eceee6');
  for (const [x, y] of [[250, 690], [770, 700], [850, 880], [640, 940]]) line(c, `M${x} ${y}q50 -14 100 0`, '#c2c6bf', 9);
}

// ---- blur2: the office ----
function smear(c, v) {
  const S = [['#ee1c36', -12, 9], ['#ffd84a', 6, 6], ['#ffb58a', -2, 5], ['#ee1c36', 14, 4]];
  S.forEach(([f, y, w], i) => { const d = ((v * 7 + i * 13) % 17) - 8, t = ((v * 11 + i * 5) % 13) - 6; line(c, `M${-30 + d} ${y + t * .6}Q${d} ${y - t * 1.6} ${30 + d * .5} ${y - t * .5}`, f, w); });
}
function photo(c, x, y, a, v, k = 1) {
  put(c, x, y, k, a, () => {
    c.globalAlpha = .3; flat(c, 'M-42 -40H54V60H-42Z', INK); c.globalAlpha = 1;
    shape(c, 'M-48 -48H48V54H-48Z', '#f4efe2', 7); flat(c, 'M-40 -40H40V30H-40Z', ['#6f86a8', '#8a9bb0', '#59708f'][v % 3]);
    c.save(); c.beginPath(); c.rect(-40, -40, 80, 70); c.clip(); put(c, 0, -5, 1, (v % 5) * 9 - 18, () => smear(c, v)); c.restore(); line(c, 'M-24 42h34', '#9a93a8', 5);
  });
}
const pin = (c, x, y, f = '#ee1c36') => { oval(c, x, y, 12, 12, f, 6); oval(c, x - 3, y - 4, 3.5, 3.5, '#ffffff', 0); };
function note(c, x, y, a, t, f, w = 150, size = 40) { put(c, x, y, 1, a, () => { c.globalAlpha = .3; flat(c, `M${-w / 2 + 8} -26h${w}v68h${-w}Z`, INK); c.globalAlpha = 1; shape(c, `M${-w / 2} -34H${w / 2}V34H${-w / 2}Z`, f, 7); centred(c, () => { c.font = `${size}px "Permanent Marker",cursive`; c.fillStyle = INK; c.fillText(t, 0, size * .36, w - 14); }); }); }
const coffee = (c, x, y, k, a = 0) => put(c, x, y, k, a, () => { line(c, 'M14 -28q16 0 14 11q-2 10 -15 9', INK, 13); line(c, 'M14 -28q16 0 14 11q-2 10 -15 9', '#f4efe2', 5); shape(c, 'M-17 -36H17L14 -5Q13 0 7 0H-7Q-13 0 -14 -5Z', '#f4efe2', 7); oval(c, 0, -36, 17, 5, '#5b3522', 5); line(c, 'M-9 -26v17', '#ffffff', 5); flat(c, 'M-15 -22H15L14.4 -14H-14.4Z', '#12a9b0'); });
function ball(c, x, y, k, a) { put(c, x, y, k, a, () => { shape(c, 'M-30 -6L-20 -28L2 -34L26 -24L34 0L22 22L-4 28L-26 18Z', '#e9e4d8', 8); line(c, 'M-20 -28L-6 -8L-30 -6M2 -34L8 -10L34 0M-6 -8L8 -10L0 8L22 22M0 8L-26 18', '#a59fae', 4); }); }

// ---- blur3: the gallery ----
function glass(c, x, y, k, a) {
  put(c, x, y, k, a, () => {
    line(c, 'M0 14V-24', INK, 11); line(c, 'M0 14V-24', '#e6f6ff', 4); shape(c, 'M-12 14Q0 8 12 14V18H-12Z', '#e6f6ff', 5);
    shape(c, 'M-17 -78H17Q19 -30 0 -24Q-19 -30 -17 -78Z', '#e6f6ff', 7); flat(c, 'M-14 -62H14Q14 -32 0 -28Q-14 -32 -14 -62Z', '#ffd54a');
    for (const [u, v, r] of [[-4, -54, 3], [5, -44, 2.4], [1, -67, 2.6]]) oval(c, u, v, r, r, '#fff6c8', 0); line(c, 'M-10 -72q-2 18 3 30', '#ffffff', 4);
  });
}
const sparkle = (c, x, y, r) => shape(c, `M${x} ${y - r}Q${x + r * .15} ${y - r * .15} ${x + r} ${y}Q${x + r * .15} ${y + r * .15} ${x} ${y + r}Q${x - r * .15} ${y + r * .15} ${x - r} ${y}Q${x - r * .15} ${y - r * .15} ${x} ${y - r}Z`, '#fff6b0', 5);
function canvasArt(c) {
  c.save(); c.beginPath(); c.rect(112, 134, 476, 326); c.clip();
  flat(c, 'M100 120H600V480H100Z', '#bfe3f7');
  const sweep = (d, f, w) => line(c, d, f, w);
  sweep('M80 210Q300 110 620 190', '#e8f7ff', 70); sweep('M90 440Q340 330 620 420', '#8cc8ef', 84);
  sweep('M120 420C230 250 380 420 590 250', '#ee1c36', 74); sweep('M150 340C270 220 390 330 560 200', '#ffd84a', 56);
  sweep('M130 300C280 240 360 420 520 330', '#ffc793', 40); sweep('M220 430C330 370 440 390 600 330', '#b20c35', 24);
  sweep('M170 265C260 180 380 250 470 170', '#fff0a0', 22); sweep('M140 388C260 290 360 380 470 300', '#ff5a6e', 14);
  sweep('M300 215C390 175 450 240 570 155', '#f0a621', 16); sweep('M110 180Q220 150 320 172M330 446Q430 414 540 430', '#ffffff', 8);
  oval(c, 402, 262, 19, 12, '#ff8a1f', 0, -.5); oval(c, 414, 257, 6, 3, '#ffffff', 0, -.5);
  for (const [x, y, r] of [[180, 200, 8], [520, 390, 10], [480, 230, 6], [250, 310, 5]]) oval(c, x, y, r, r, '#ffffff', 0);
  c.restore();
}

export default [
  { id: 'blur1', name: 'Bigfoot', hint: 'Blurry, blond and hard to prove.', heads: ['Proof at last? Experts say no', 'Red, blond and out of focus'], draw(c) {
    forest(c);
    trunk(c, 62, 150, 22, '#5b5041', '#453c32', '#776a57'); trunk(c, 950, 170, -26, '#574d3f', '#423a30', '#726552'); trunk(c, 190, 46, 8, '#706654', '#5a5143', '#887d69'); trunk(c, 838, 40, -6, '#706654', '#5a5143', '#887d69');
    for (const [x, y, k, a] of [[250, 940, 1.35, -14], [455, 915, 1, -22], [285, 815, .62, -6]]) print(c, x, y, k, a);
    // what the shutter could not catch
    streak(c, 530, 440, 300, 30, '#ffd84a', .8); streak(c, 500, 480, 260, 16, '#fff0a0', .9); streak(c, 535, 545, 350, 26, '#ffc793', .75); streak(c, 520, 604, 390, 44, '#ee1c36', .68); streak(c, 510, 672, 300, 24, '#ffc793', .7); streak(c, 505, 738, 340, 20, '#ffc793', .6); streak(c, 500, 788, 260, 24, '#3436a8', .45);
    for (const [x, y, l] of [[330, 420, 130], [240, 570, 100], [300, 705, 150]]) line(c, `M${x} ${y}h${-l}`, '#f7f7f0', 8);
    shadow(c, 540, 838, 120, 17);
    her(c, { ...Skier.POSES.glide, gear: 0, heading: 52, lean: 9, hip: 96, footLx: -40, footLy: -24, footRx: 44, footRy: 4, knee: 10, twist: .5, handLx: -66, handLy: -46, handRx: 50, handRy: 4, head: -8, look: -.9, hairX: -20, hairUp: 14 }, 545, 832, 490);
    // grain, in the same place every time
    for (let i = 0; i < 1500; i++) { const x = (i * 619 + (i * i) % 97 * 7) % 1000, y = (i * 383 + (i * i) % 89 * 11) % 1000; if (x > 440 && x < 640 && y > 340 && y < 560) continue; c.globalAlpha = .2; c.fillStyle = i % 3 ? '#2d2a20' : '#fffdf0'; c.fillRect(x, y, 3 + i % 2, 3 + i % 2); } c.globalAlpha = 1;
    // somebody has been at it with a marker
    c.save(); c.lineCap = c.lineJoin = 'round';
    line(c, 'M660 308C570 244 410 260 334 370C256 488 262 730 370 846C464 940 660 928 732 800C806 668 790 440 686 338C656 310 614 290 576 290', '#e0182d', 13);
    line(c, 'M830 250Q806 320 764 376', '#e0182d', 14); line(c, 'M762 332L758 382L806 372', '#e0182d', 14);
    centred(c, () => { c.translate(772, 190); c.rotate(.14); c.font = '124px "Permanent Marker",cursive'; c.lineWidth = 16; c.strokeStyle = '#fffdf0'; c.strokeText('???', 0, 0); c.fillStyle = '#e0182d'; c.fillText('???', 0, 0); });
    c.restore();
  } },
  { id: 'blur2', name: 'The evidence board', hint: 'Red string. So much red string.', heads: ['It all connects. Somehow.', 'He has not slept since Tuesday'], draw(c) {
    c.fillStyle = '#37305c'; c.fillRect(0, 0, 1000, 1000); for (let x = 30; x < 1000; x += 90) line(c, `M${x} 0V760`, '#322b54', 30);
    shape(c, 'M34 46H966V702H34Z', '#8a5a34', 14); shape(c, 'M62 74H938V674H62Z', '#cc9660', 8); flat(c, 'M62 74H938V100H92V674H62Z', '#a97746');
    for (let i = 0; i < 260; i++) oval(c, 100 + (i * 331) % 820, 108 + (i * 197 + i * i % 53) % 550, 3 + i % 3, 3, i % 2 ? '#b98150' : '#dcab76', 0);
    // the map
    put(c, 228, 228, .9, -4, () => { shape(c, 'M-142 -112L-48 -96L46 -114L142 -98V106L46 90L-48 110L-142 92Z', '#e8ddb8', 8); flat(c, 'M-48 -92L44 -108V86L-48 104Z', '#d8cc9f'); flat(c, 'M-132 40Q-90 -10 -60 30Q-20 -40 10 10L60 -60L130 30V80L46 76L-48 96L-132 80Z', '#9fbf8a'); line(c, 'M-110 -96C-70 -40 -130 0 -60 20S20 -30 50 10S90 70 134 60', '#5f9fd0', 8); c.setLineDash([12, 10]); line(c, 'M-100 70Q-20 40 0 -30T100 -70', '#b20c35', 6); c.setLineDash([]); line(c, 'M88 -84l26 26m0 -26l-26 26', '#ee1c36', 9); });
    const P = [[440, 175, -5, 1, 1.05], [875, 170, 6, 2, 1.05], [545, 360, 3, 5, 1.5], [430, 560, -8, 4, 1.05], [590, 580, 8, 7, .95], [880, 420, -6, 6, 1], [885, 575, 5, 8, .9], [350, 345, 7, 3, .9]];
    for (const [x, y, a, v, k] of P) photo(c, x, y, a, v, k);
    line(c, 'M545 265C625 252 660 328 640 390C618 455 488 462 458 400C436 345 478 276 566 266', '#d3123f', 9);
    const N = [[228, 228], [440, 122], [875, 118], [545, 285], [350, 303], [430, 512], [590, 536], [880, 374], [885, 533]];
    for (const [i, j] of [[0, 1], [1, 2], [0, 4], [4, 3], [1, 3], [3, 2], [3, 7], [3, 6], [6, 8], [7, 8], [5, 4], [5, 3]]) { const a = N[i], b = N[j]; line(c, `M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 16} ${b}`, '#e0182d', 6); }
    for (const [x, y] of N) pin(c, x, y);
    note(c, 672, 140, 5, 'WHO?', '#ffe14d', 180, 58); note(c, 190, 388, -5, 'TUESDAY', '#f4efe2', 200, 38); note(c, 285, 118, -4, 'RED = FAST', '#ff9ac4', 250, 40); pin(c, 672, 114, '#12c4c9'); pin(c, 190, 362, '#ffe14d'); pin(c, 285, 92, '#12c4c9');
    // floor
    shape(c, 'M-20 765H1020V1020H-20Z', '#6d432e', 11); for (let y = 820; y < 1000; y += 62) line(c, `M0 ${y}H1000`, '#573423', 6); for (let i = 0; i < 9; i++) line(c, `M${60 + i * 131 % 960} ${765 + (i % 4) * 62}v56`, '#573423', 6);
    // desk lamp on a stool
    c.globalAlpha = .2; flat(c, 'M50 560L-30 860H260L100 540Z', '#ffe9a0'); c.globalAlpha = 1;
    for (const x of [-14, 80]) line(c, `M${x} 760L${x + (x < 0 ? -10 : 10)} 935`, INK, 28), line(c, `M${x} 760L${x + (x < 0 ? -10 : 10)} 935`, '#7d4a2c', 13); shape(c, 'M-40 735H108V766H-40Z', '#a8683a', 11);
    oval(c, 26, 730, 42, 12, '#2f8f5a', 9); limb(c, [[26, 726], [2, 640], [48, 566]], '#2f8f5a', 13, 11); oval(c, 2, 640, 11, 11, '#c5cbe0', 7);
    put(c, 62, 566, 1, 14, () => { oval(c, 0, 30, 44, 13, '#fff3b0', 8); shape(c, 'M-20 -34Q0 -46 20 -34L50 30Q0 46 -50 30Z', '#2f8f5a', 11); line(c, 'M-16 -22L-32 18', '#7fd0a0', 7); });
    // the detective
    shadow(c, 262, 935, 150, 22);
    const k = 2.85, X = 258, Y = 930;
    him(c, { ...Paparazzo.POSES.stand, head: 0, handRx: 82, handRy: -96, handLx: -44, handLy: -30, mouth: 'open', hatRot: -17, hatUp: 7, scarfX: 30, camY: -34, camRot: 14, hold: 0 }, X, Y, k);
    const hx = X + 78 * k, hy = Y - 123 * k; limb(c, [[hx + 6, hy - 6], [hx + 42, hy - 35]], '#736c8f', 17, 11);
    for (const s of [-1, 1]) { const x = X + s * 9 * k, y = Y - 122 * k; oval(c, x, y, 23, 25, '#ffffff', 7); oval(c, x + 4, y - 2, 6, 7, INK, 0); oval(c, x + 6, y - 5, 2, 2, '#ffffff', 0); line(c, `M${x - 17} ${y + 29}q17 9 34 0`, '#9a5a78', 5); line(c, `M${x - s * 18} ${y - 27}L${x + s * 20} ${y - 40}`, '#4a2c2a', 11); }
    for (const [x, y] of [[X - 92, Y - 405], [X + 100, Y - 385]]) shape(c, `M${x} ${y - 22}Q${x + 16} ${y + 2} ${x} ${y + 10}Q${x - 16} ${y + 2} ${x} ${y - 22}Z`, '#8fe0f0', 6);
    // he has been busy
    coffee(c, 85, 945, 1.7); coffee(c, 420, 920, 1.5, -6); ball(c, 185, 962, 1.1, 10); ball(c, 368, 965, .95, 70); ball(c, 520, 930, .8, 140); ball(c, 62, 975, .9, 30);
    flat(c, 'M425 950q30 -16 62 -4q22 14 -10 18q-44 6 -52 -14Z', '#3d2417'); coffee(c, 455, 950, 1.5, 98); coffee(c, 80, 735, 1.25);
    // and behind him, the case
    shadow(c, 752, 920, 135, 20);
    const h = 640, q = h / 237, o = { ...Skier.POSES.glide, gear: 0, heading: 0, hipX: 4, lean: -3, head: 6, look: -.2, handLx: -23, handLy: -9, handRx: 47, handRy: -14, hairUp: 4, stance: 17 };
    her(c, o, 750, 912, h);
    coffee(c, 750 + 51 * q, 912 - 116 * q + 17 * q * .5, q * .8, 0);
    for (const s of [0, 1]) { c.globalAlpha = .8; line(c, `M${750 + (47 + s * 9) * q} ${912 - 128 * q}q-9 -13 0 -26t0 -26`, '#ffffff', 6); c.globalAlpha = 1; }
  } },
  { id: 'blur3', name: 'Modern art', hint: 'Out of focus, into the gallery.', heads: ['Sold for two trillion. As is.', 'The critics call it movement'], draw(c) {
    c.fillStyle = '#f3efe8'; c.fillRect(0, 0, 1000, 1000);
    c.globalAlpha = .55; flat(c, 'M300 -20H400L660 640H40Z', '#fff7d0'); c.globalAlpha = 1;
    for (const x of [724, 972]) { shape(c, `M${x - 24} 40H${x + 24}V770H${x - 24}Z`, '#fdfbf6', 7); shape(c, `M${x - 40} 14H${x + 40}V44H${x - 40}Z`, '#e2dbcd', 7); shape(c, `M${x - 36} 750H${x + 36}V792H${x - 36}Z`, '#e2dbcd', 7); line(c, `M${x - 8} 60V736M${x + 10} 60V736`, '#ded8cc', 6); }
    shape(c, 'M-20 780H1020V1020H-20Z', '#cdbfae', 11); for (let i = -2; i < 9; i++) line(c, `M${i * 140 + 60} 780L${i * 190 - 120} 1000`, '#b8a792', 6); line(c, 'M0 858H1000', '#b8a792', 6);
    // lamp over the picture
    line(c, 'M350 -10V36', INK, 14); shape(c, 'M262 64Q262 30 350 30Q438 30 438 64Z', '#d9a32c', 9);
    // the picture
    c.globalAlpha = .2; flat(c, 'M84 112H644V516H84Z', INK); c.globalAlpha = 1;
    shape(c, 'M62 84H638V510H62Z', '#f2bc36', 14); flat(c, 'M62 510L112 460H588V134L638 84V510Z', '#c98a1c'); shape(c, 'M94 116H606V478H94Z', '#ffd766', 7);
    for (const [x, y] of [[62, 84], [638, 84], [62, 510], [638, 510]]) { oval(c, x, y, 30, 30, '#f2bc36', 10); oval(c, x, y, 12, 12, '#ffe58a', 6); }
    for (const [x, y] of [[350, 92], [350, 500], [72, 297], [628, 297]]) oval(c, x, y, 24, 15, '#ffe58a', 8, x === 350 ? 0 : Math.PI / 2);
    canvasArt(c); c.lineWidth = 9; c.strokeStyle = INK; c.strokeRect(112, 134, 476, 326);
    line(c, 'M80 100H300', '#fff0a8', 8); sparkle(c, 90, 140, 26); sparkle(c, 608, 468, 20);
    put(c, 656, 100, 1, 12, () => { oval(c, 0, 0, 62, 62, '#e0182d', 11); centred(c, () => words(c, 'SOLD', 0, 15, 44)); });
    // the connoisseurs
    for (const [x, y, r] of [[112, 962, 88], [292, 940, 84], [508, 955, 130], [778, 930, 130]]) shadow(c, x, y, r, 17, .18);
    put(c, 108, 955, 1.75, -2, () => { cast.person(c, { suit: '#26264a', suit2: '#f7f4ee', pants: '#26264a', hat: 'bald', hair: '#c5cbe0', tash: 1, mouth: 'flat', glove: '#ffffff', arms: [[-34, -92], [8, -163]] });
      shape(c, 'M-28 -205C-34 -186 -26 -180 -20 -186L-22 -206ZM28 -205C34 -186 26 -180 20 -186L22 -206Z', '#c5cbe0', 5); oval(c, 10, -195, 12, 12, null, 8); oval(c, 10, -195, 12, 12, null, 0); c.lineWidth = 3.5; c.strokeStyle = '#ffd54a'; c.beginPath(); c.arc(10, -195, 12, 0, 7); c.stroke(); line(c, 'M20 -188Q34 -160 16 -124', INK, 3); shape(c, 'M-13 -174L0 -167L13 -174V-160L0 -167L-13 -160Z', '#e0182d', 5); });
    put(c, 288, 935, 1.62, 3, () => { cast.person(c, { suit: '#7a35e0', suit2: '#7a35e0', pants: '#2b2a44', skin: '#a86b48', hair: '#1f1b2e', mullet: 1, mouth: 'open', glove: '#2b2a44', arms: [[-30, -114], [44, -84]] });
      shape(c, 'M-34 -212C-44 -240 0 -252 30 -236C46 -226 40 -208 22 -212C4 -218 -16 -216 -34 -212Z', '#e0182d', 8); line(c, 'M2 -242l4 -12', INK, 7); line(c, 'M-20 -169Q0 -150 20 -169', '#ffd54a', 6); for (const x of [-12, 0, 12]) oval(c, x, -160 + (x ? -2 : 0), 5, 5, '#ffffff', 3); });
    // the artist, so to speak
    const X = 500, Y = 950, k = 2.3;
    him(c, { ...Paparazzo.POSES.stand, head: -5, handLx: -46, handLy: -50, handRx: 46, handRy: -50, mouth: 'grin', hatRot: -12, hold: 0, camY: -30 }, X, Y, k);
    for (const s of [-1, 1]) { const x = X + s * 9 * k, y = Y - 120 * k; line(c, `M${x - 13} ${y + 1}Q${x} ${y - 14} ${x + 13} ${y + 1}`, '#f0b48c', 19); line(c, `M${x - 12} ${y}Q${x} ${y - 11} ${x + 12} ${y}`, INK, 7); shape(c, `M${x + s * 10} ${y + 6}C${x + s * 34} ${y + 22} ${x + s * 28} ${y + 50} ${x + s * 46} ${y + 66}C${x + s * 20} ${y + 70} ${x + s * 4} ${y + 36} ${x + s * 10} ${y + 6}Z`, '#8fe0f0', 6); }
    put(c, X, Y - 150, 1, -4, () => {
      shape(c, 'M-132 -52H132V52H-132Z', '#dff4e4', 11); line(c, 'M-120 -40H120V40H-120Z', '#7fb894', 4); centred(c, () => { c.fillStyle = INK; c.font = '34px "Lilita One",sans-serif'; c.fillText('CHEQUE', -52, -13); c.font = '33px "Lilita One",sans-serif'; c.fillText('2,000,000,000,000', 0, 28, 212); }); line(c, 'M30 -22q10 -16 18 0t20 -4t18 2t24 -8', '#3456d8', 4);
      for (const s of [-1, 1]) { oval(c, s * 134, 14, 21, 21, '#736c8f', 8); line(c, `M${s * 134} 8h${-s * 16}`, '#9a93b8', 6); }
    });
    // the muse
    const h = 650, q = h / 237, o = { ...Skier.POSES.pose, gear: 0, heading: 0, hipX: 4, lean: -4, look: -.2, head: 7, handLx: -24, handLy: -10, handRx: 62, handRy: -106, mouth: 'smile', stance: 16 };
    her(c, o, 752, 920, h);
    const gx = 752 + 66 * q, gy = 920 - (108 + 106) * q; glass(c, gx + 2, gy - 6, q * .62, 12); oval(c, gx + 1, gy + 2, 8 * q * (isHim() ? 1.1 : 1), 6 * q, '#ee1c36', 7); line(c, `M${gx - 3 * q} ${gy}h${7 * q}`, '#ff8d92', 4);
    sparkle(c, gx + 38, gy - 70, 18);
  } }
];
