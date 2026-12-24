import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope, VEST } from '../sets.js';
import { isHim } from '../who.js';

// A child drawn with cast.kid; hands are given in the child's own units (feet 0,0, shoulders at -150)
const COATS = [['#3456d8', '#c6ff2e'], ['#ee1c36', '#ffffff'], ['#7a35e0', '#ff9ac4'], ['#12c4c9', '#ffffff'], ['#ff3fa4', '#ffffff'], ['#2f8f5a', '#c6ff2e']];
const kid = (c, x, y, k, i, o = {}, a = 0, coat = i) => put(c, x, y, k, a, () => cast.kid(c, i, 0, { suit: COATS[coat % 6][0], suit2: COATS[coat % 6][1], pants: '#3a3a6c', ...o }));
const at = (x, y, k, [hx, hy]) => [x + hx * .64 * k, y + hy * .64 * k];
const shade = (c, x, y, rx, ry = rx * .22) => oval(c, x, y, rx, ry, '#c3d6f5', 0);
const centred = (c, ...a) => { c.textAlign = 'center'; words(c, ...a); c.textAlign = 'left'; };
const fir = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-12 0V-30H12V0Z', '#7a4a2c', 8); shape(c, 'M0 -200L48 -124H26L64 -74H36L78 -22Q0 -4 -78 -22L-36 -74H-64L-26 -124H-48Z', '#2fae7e', 10); flat(c, 'M0 -200L26 -158Q10 -150 2 -160Q-10 -148 -26 -158Z', '#fff'); flat(c, 'M0 -190L48 -124H26L64 -74H36L78 -22Q50 -16 22 -14Q38 -90 0 -190Z', '#1f8a64'); });

// her red mitten, drawn again over what it holds: cuff towards the arm, thumb over the edge
const mitten = (c, x, y, a) => put(c, x, y, 1, a, () => { shape(c, 'M-34 -14H-14V16H-34Z', '#fff', 8); shape(c, 'M-18 -20C8 -28 30 -16 30 2C30 20 6 26 -18 18Z', '#ee1c36', 9); shape(c, 'M-6 -16C-8 -36 14 -40 16 -22C16 -12 6 -8 -2 -10Z', '#ee1c36', 8); line(c, 'M4 -6q12 -2 17 8', '#ff8d92', 6); });

// a child's skis seen from the front, tips towards us: meeting in a wedge, or side by side
function skis(c, x, y, k, i, wedge = [1, 1]) {
  [-1, 1].forEach((s, j) => { const d = `M${x + s * (wedge[j] ? 30 : 17) * k} ${y - 14 * k}L${x + s * (wedge[j] ? 7 : 19) * k} ${y + 22 * k}`; line(c, d, INK, 9 * k + 10); line(c, d, ['#ee1c36', '#c6ff2e', '#ff7a1a', '#ff3fa4', '#ffe14d'][i % 5], 9 * k); });
}

// ---- pizza ----
const slice = (c, x, y, k, a) => put(c, x, y, k, a, () => { shape(c, 'M-34 -40Q0 -56 34 -40L4 34Q0 40 -4 34Z', '#ffd23c', 9); line(c, 'M-33 -41Q0 -57 33 -41', INK, 24); line(c, 'M-33 -41Q0 -57 33 -41', '#d98a3a', 14); for (const [u, v] of [[-10, -22], [13, -28], [1, 2]]) oval(c, u, v, 8, 7, '#d5333f', 4); });
function pizza(c, x, y) {
  put(c, x, y, 1, 4, () => {
    // wooden board, crust, cheese
    oval(c, 0, 8, 172, 62, '#b97a45', 13); oval(c, 0, -12, 166, 62, '#e39a45', 13); oval(c, 0, -20, 140, 46, '#d5453a', 0); oval(c, 0, -23, 132, 41, '#ffd23c', 7);
    flat(c, 'M-104 -40Q-50 -62 30 -60Q-44 -50 -92 -28Z', '#fff2a8');
    for (const [u, v] of [[-84, -24], [-38, -44], [-20, -8], [30, -34], [66, -6], [92, -32], [12, -54]]) { oval(c, u, v, 23, 13, '#d5333f', 6); oval(c, u - 6, v - 3, 6, 3.500, '#ff6f70', 0); }
    for (const [u, v] of [[-56, -6], [6, -26], [58, -42]]) oval(c, u, v, 7, 4, '#3f8a4c', 3);
    // cheese strings running over the edge
    for (const [u, v, l, w] of [[-122, -6, 70, 15], [70, 14, 118, 17], [124, -6, 74, 12]]) { const d = `M${u - w} ${v}C${u - w * .3} ${v + l * .5} ${u - w * .8} ${v + l} ${u} ${v + l}C${u + w * .8} ${v + l} ${u + w * .3} ${v + l * .5} ${u + w} ${v}Z`; shape(c, d, '#ffd23c', 9); flat(c, `M${u - w + 2} ${v - 6}H${u + w - 2}V${v + 5}H${u - w + 2}Z`, '#ffd23c'); oval(c, u - 2, v + l - 10, 3, 6, '#fff2a8', 0); }
  });
}
const steamAt = (c, pts) => { c.lineCap = 'round'; for (const [x, y, h] of pts) { const d = `M${x} ${y}q28 ${-h / 4} 0 ${-h / 2}t0 ${-h / 2}`; line(c, d, '#7d93c4', 26); line(c, d, '#fff', 15); } };
const fries = (c, x, y, k, a) => put(c, x, y, k, a, () => { for (const [u, v, r] of [[-20, -54, -16], [-8, -66, -5], [6, -60, 4], [19, -56, 17], [-1, -50, -10], [12, -70, 10]]) put(c, u, v, 1, r, () => shape(c, 'M-6 -24H6V30H-6Z', '#ffd23c', 7)); shape(c, 'M-34 -42Q0 -20 34 -42L24 36Q0 44 -24 36Z', '#ee1c36', 9); flat(c, 'M-22 -14Q0 -4 22 -14L20 4Q0 12 -20 4Z', '#fff'); });
const arrow = (c, x, y, t, f, dir, a) => put(c, x, y, 1, a, () => { shape(c, dir > 0 ? 'M-108 -36H76L122 0L76 36H-108Z' : 'M108 -36H-76L-122 0L-76 36H108Z', f, 11); centred(c, t, -dir * 8, 3, 58, '#fff'); });

// ---- the outdoor classroom ----
const chalk = (c, d, f = '#fff', w = 9) => line(c, d, f, w);
function blackboard(c) {
  for (const x of [110, 500]) { line(c, `M${x} 430L${x < 300 ? x - 46 : x + 46} 790`, INK, 36); line(c, `M${x} 430L${x < 300 ? x - 46 : x + 46} 790`, '#a8683a', 18); }
  shape(c, 'M36 70Q36 46 62 46H566Q592 46 592 70V500Q592 524 566 524H62Q36 524 36 500Z', '#c98a4e', 14); shape(c, 'M66 76H562V494H66Z', '#2f6b52', 10);
  c.globalAlpha = .16; oval(c, 200, 190, 120, 60, '#fff', 0, -.3); oval(c, 440, 420, 100, 44, '#fff', 0, .2); c.globalAlpha = 1;
  centred(c, 'OUR HERO', 314, 130, 78, '#fff', undefined, 460);
  // a fir tree, as drawn at the age of six
  chalk(c, 'M314 462V428M314 270L260 344H290L236 428H392L338 344H368L314 270Z', '#8fe0a0', 10);
  // the skier in the air over it, yellow hair flying
  chalk(c, 'M186 232Q150 196 122 206M188 244Q146 226 116 250M192 222Q176 184 140 172M196 216Q200 180 182 160', '#ffe14d', 11);
  c.beginPath(); c.arc(222, 238, 34, 0, 7); c.lineWidth = 9; c.strokeStyle = '#fff'; c.stroke();
  for (const x of [210, 236]) oval(c, x, 232, 5, 6, '#fff', 0); chalk(c, 'M208 250Q222 266 240 248', '#ff8d92', 7);
  chalk(c, 'M250 256L322 262M270 258L268 208M292 260L322 214M322 262L352 232L394 252M322 262L364 284L398 270', '#fff', 10);
  chalk(c, 'M356 204L436 270M370 262L440 310', '#12c4c9', 13);
  chalk(c, 'M150 300q34 28 70 34M140 340q40 30 92 34', '#fff', 6);
  for (const [x, y] of [[470, 210], [508, 370], [130, 420]]) chalk(c, `M${x - 18} ${y}H${x + 18}M${x} ${y - 18}V${y + 18}M${x - 11} ${y - 11}L${x + 11} ${y + 11}M${x + 11} ${y - 11}L${x - 11} ${y + 11}`, '#ffe14d', 6);
  shape(c, 'M80 506H548V532H80Z', '#a8683a', 9); shape(c, 'M120 492H164V506H120Z', '#fff', 6); shape(c, 'M178 494H212V506H178Z', '#ff9ac4', 6);
}
// A child seen from behind: jacket, bobble hat, one hand straight up
function backKid(c, x, y, k, i, side) {
  const coat = ['#7a35e0', '#12c4c9', '#ee1c36', '#3456d8', '#ff3fa4', '#2f8f5a'][i % 6], hat = ['#c6ff2e', '#ff3fa4', '#ffe14d', '#ff7a1a', '#12c4c9', '#ee1c36'][i % 6], hair = ['#e8c04a', '#6b3b22', '#1f1b2e', '#b4442a'][i % 4];
  put(c, x, y, k, 0, () => {
    limb(c, [[side * 40, -46], [side * 72, -84], [side * 70, -150]], coat, 26, 14); oval(c, side * 70, -162, 16, 18, '#4b2fa8', 9);
    shape(c, 'M-66 60C-70 -40 -50 -74 0 -74C50 -74 70 -40 66 60Z', coat, 11); flat(c, 'M-62 -10Q0 6 62 -10L63 14Q0 30 -63 14Z', '#ffe14d');
    limb(c, [[-side * 48, -40], [-side * 70, 6], [-side * 60, 52]], coat, 24, 14);
    oval(c, 0, -102, 44, 40, hair, 10); if (i % 2) for (const s of [-1, 1]) shape(c, `M${s * 34} -96Q${s * 68} -82 ${s * 54} -50Q${s * 30} -62 ${s * 28} -82Z`, hair, 8);
    shape(c, 'M-48 -108C-52 -166 52 -166 48 -108Q0 -92 -48 -108Z', hat, 10); line(c, 'M-45 -114Q0 -99 45 -114', '#fff', 10); oval(c, 0, -160, 18, 17, '#fff', 9);
    shape(c, 'M-40 -70Q0 -52 40 -70L44 -54Q0 -34 -44 -54Z', hat, 8);
  });
}

// ---- diploma day ----
function podium(c) {
  shade(c, 500, 938, 250, 34);
  shape(c, 'M346 606Q500 572 654 606L690 920Q660 956 610 936Q560 962 500 944Q440 964 390 938Q330 956 310 920Z', '#f7fbff', 14);
  flat(c, 'M600 620L648 612L682 916Q660 940 628 934Q640 770 600 620Z', '#c3d6f5'); oval(c, 500, 606, 154, 30, '#fff', 11);
  for (const [x, y] of [[360, 700], [332, 846], [566, 884], [402, 902], [612, 720]]) line(c, `M${x} ${y}q18 -14 36 -2`, '#b9c8ee', 8);
  centred(c, '1', 500, 782, 190, '#ffd23c');
}
const beanie = (c, x, y, k, a, f) => put(c, x, y, k, a, () => { shape(c, 'M-40 14C-46 -50 46 -50 40 14Z', f, 10); shape(c, 'M-46 8H46V28H-46Z', '#fff', 9); oval(c, 0, -40, 15, 15, '#fff', 9); });
function bunting(c, x1, y1, x2, y2, sag, n) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag, pt = u => [(1 - u) ** 2 * x1 + 2 * u * (1 - u) * mx + u * u * x2, (1 - u) ** 2 * y1 + 2 * u * (1 - u) * my + u * u * y2];
  for (let i = 0; i < n; i++) { const [a, b] = pt((i + .15) / n), [d, e] = pt((i + .85) / n); shape(c, `M${a} ${b}L${d} ${e}L${(a + d) / 2} ${(b + e) / 2 + 62}Z`, ['#ff3fa4', '#ffe14d', '#12c4c9', '#c6ff2e', '#7a35e0'][i % 5], 9); }
  line(c, `M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`, INK, 10);
}
const box = (c, x, y, w, h) => { shape(c, `M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}Z`, '#d9975a', 12); line(c, `M${x - w / 2 + 14} ${y - h + 14}L${x + w / 2 - 14} ${y - 14}M${x - w / 2 + 14} ${y - 14}H${x + w / 2 - 14}M${x - w / 2 + 14} ${y - h + 14}H${x + w / 2 - 14}`, '#a8683a', 10); };

export default [
  { id: 'school1', name: 'Pizza delivery', hint: 'Something they all agree on.', heads: ['Finally, a pizza they understand', 'Fries sold separately'], draw(c) {
    slope(c, 0); fir(c, 930, 640, 1.25); fir(c, 830, 610, .85); fir(c, 330, 560, .7);
    line(c, 'M140 720V290', INK, 34); line(c, 'M140 720V290', '#a8683a', 18); shade(c, 140, 724, 60);
    arrow(c, 136, 318, 'PIZZA', '#ee1c36', 1, -4); arrow(c, 146, 408, 'FRIES', '#e58a1a', -1, 4);
    // the two at the back
    shade(c, 300, 796, 80); skis(c, 300, 792, 1.6, 1); kid(c, 300, 792, 1.6, 1, { skis: 0, arms: [[-66, -214], [62, -206]], mouth: 'open' }, -4);
    shade(c, 728, 790, 80); skis(c, 728, 786, 1.65, 2); kid(c, 728, 786, 1.65, 2, { skis: 0, arms: [[-62, -206], [68, -216]], mouth: 'grin' }, 4);
    shade(c, 480, 905, 190, 36);
    her(c, { ...Skier.POSES.pose, poles: 0, heading: 62, hip: 102, hipX: 0, lean: -3, head: 6, look: .3, handLx: -58, handLy: -40, handRx: 78, handRy: -108, mouth: 'open', vest: VEST }, 505, 890, 640);
    steamAt(c, [[695, 250, 110], [765, 232, 140], [840, 252, 105]]); pizza(c, 753, 316);
    mitten(c, 716, 380, -28);
    // front row: a slice already taken, and one very hard choice
    const l = at(120, 940, 2.15, [58, -196]); shade(c, 120, 938, 100); skis(c, 120, 940, 2.15, 0); kid(c, 120, 940, 2.15, 0, { skis: 0, arms: [[-66, -206], [58, -196]], mouth: 'open' }, 0); slice(c, l[0] + 6, l[1] - 24, 1.3, 14); oval(c, l[0], l[1], 15, 14, '#4b2fa8', 8);
    shade(c, 325, 953, 90); skis(c, 325, 955, 1.75, 3); kid(c, 325, 955, 1.75, 3, { skis: 0, arms: [[-56, -190], [56, -190]], mouth: 'grin' });
    const fx = 835, fy = 938, fk = 2.15; shade(c, fx, fy - 2, 100);
    skis(c, fx, fy, fk, 4, [1, 0]); kid(c, fx, fy, fk, 1, { skis: 0, arms: [[-30, -92], [30, -92]], mouth: 'flat', head: -10 }, 0, 4);
    const h = at(fx, fy, fk, [0, -100]); fries(c, h[0], h[1], 1.15, -6); for (const p of [[-30, -92], [30, -92]]) { const q = at(fx, fy, fk, p); oval(c, q[0], q[1], 17, 16, '#4b2fa8', 9); }
    put(c, ...at(fx, fy, fk, [0, -190]), .64 * fk, -10, () => { line(c, 'M-20 -12L-5 -18M20 -12L5 -18', INK, 4.5); shape(c, 'M34 -24Q44 -8 34 -4Q24 -8 34 -24Z', '#8fe0f0', 3); });
    centred(c, '?', 930, 645, 120, '#ffe14d');
  } },
  { id: 'school2', name: 'Show and tell', hint: "Today's topic is on the board.", heads: ['Today we learn about a ski legend', 'Any questions? Every hand up.'], draw(c) {
    slope(c, 0); fir(c, 950, 700, 1.3); fir(c, 640, 650, .7);
    shade(c, 300, 790, 290, 30); blackboard(c);
    // the teacher, off duty on a very small chair
    shade(c, 150, 820, 130);
    const chair = 'M70 812V600M70 724H212M204 724V812M70 812';
    shape(c, 'M62 712H232V738H62Z', '#ffb52e', 10); line(c, chair, INK, 30); line(c, chair, '#ffb52e', 16); for (const y of [622, 664]) { line(c, `M70 ${y}H120`, INK, 26); line(c, `M70 ${y}H120`, '#ffb52e', 12); }
    put(c, 140, 804, 1.55, 0, () => cast.teacher(c, { hat: 'beanie', hatC: '#ee1c36', shades: '', eyes: 0, mouth: 'open', head: 18, lean: -6, hip: [0, -52], feet: [[36, -2], [78, 0]], arms: [[-20, -62], [26, -66]] }));
    centred(c, 'z', 262, 618, 52); centred(c, 'Z', 306, 576, 68); centred(c, 'Z', 362, 528, 86);
    shade(c, 765, 932, 150, 30);
    const k = 670 / 237, pose = { ...Skier.POSES.pose, gear: 0, heading: 0, hip: 106, hipX: 0, lean: -3, head: -6, look: -.6, handLx: -82, handLy: -54, handRx: 40, handRy: -6, mouth: 'open', stance: 19, vest: VEST };
    her(c, pose, 765, 930, 670);
    // the pointer, from the hand to the hero
    const hx = 765 - 82 * k, hy = 930 - (106 + 54) * k, d = `M${hx + 36} ${hy + 14}L402 278`;
    line(c, d, INK, 24); line(c, d, '#d9975a', 11); oval(c, 402, 278, 13, 13, '#ee1c36', 8); oval(c, hx, hy, 21, 21, '#ee1c36', 9); line(c, `M${hx - 8} ${hy - 8}q8 -5 14 0`, '#ff8d92', 6);
    // the class
    backKid(c, 385, 985, 1, 1, -1); backKid(c, 590, 1010, 1.05, 2, 1); backKid(c, 810, 1000, 1, 3, -1); backKid(c, 940, 1035, .95, 4, 1); backKid(c, 180, 1015, 1.08, 0, 1); backKid(c, 40, 1040, .95, 5, -1);
  } },
  { id: 'school3', name: 'Diploma day', hint: 'A very small medal.', heads: ['Best in class. Also the tallest.', 'The medal was made for someone smaller'], draw(c) {
    slope(c, 0); fir(c, 70, 640, 1.3); fir(c, 935, 620, 1.5); fir(c, 800, 590, .8);
    bunting(c, -20, 20, 420, 40, 190, 6); bunting(c, 420, 40, 1020, 10, 230, 8);
    // the teacher, moved to tears
    shade(c, 180, 768, 110);
    put(c, 180, 765, 1.7, 0, () => { cast.teacher(c, { shades: '', eyes: 0, mouth: 'flat', head: 8, arms: [[-48, -92], [24, -176]] }); shape(c, 'M10 -196Q28 -204 44 -190Q40 -176 46 -160Q30 -166 20 -154Q18 -170 6 -178Z', '#fff', 6); oval(c, 24, -176, 10, 10, '#4b2fa8', 6); shape(c, 'M-14 -184Q-4 -168 -14 -162Q-24 -168 -14 -184Z', '#8fe0f0', 5); });
    podium(c);
    const X = 490, Y = 610, k = 540 / 237, lean = 7, hip = 100, py = Y - hip * k;
    her(c, { ...Skier.POSES.pose, gear: 0, heading: 0, hip, hipX: 0, lean, head: 6, look: .2, twist: 0, handLx: -72, handLy: -84, handRx: 82, handRy: -58, mouth: 'open', stance: 17, vest: VEST }, X, Y, 540);
    // a medal made for a six-year-old: the ribbon barely goes round
    const L = isHim() ? 72 : 66, s = Math.sin(lean * Math.PI / 180), q = Math.cos(lean * Math.PI / 180), mx = X + L * s * k, my = py - L * q * k;
    const rib = `M${mx - 22} ${my - 26}L${mx} ${my}L${mx + 24} ${my - 24}`; line(c, rib, INK, 17); line(c, rib, '#3456d8', 8);
    oval(c, mx, my + 9, 13, 13, '#ffd23c', 7); oval(c, mx - 3, my + 6, 4, 4, '#fff2a8', 0);
    // the diploma
    const hx = X + 82 * k, hy = py - 58 * k;
    put(c, hx + 98, hy - 52, 1, 8, () => { shape(c, 'M-108 -82Q0 -94 108 -82Q100 0 108 82Q0 70 -108 82Q-100 0 -108 -82Z', '#fff6dc', 12); line(c, 'M-88 -64Q0 -74 88 -64M-88 62Q0 52 88 62', '#e0a93a', 6); centred(c, 'DIPLOMA', 0, -28, 46, '#7a35e0', undefined, 180); line(c, 'M-70 10H40M-70 34H10', '#8b92b5', 7); shape(c, 'M54 40L44 92L62 80L74 96L78 44Z', '#ee1c36', 7); oval(c, 66, 36, 28, 28, '#ee1c36', 8); oval(c, 66, 36, 14, 14, '#ff6f70', 0); });
    mitten(c, hx + 4, hy, -24);
    // hats in the air
    beanie(c, 115, 270, 1, -28, '#ff3fa4'); beanie(c, 905, 420, .95, 30, '#12c4c9'); beanie(c, 275, 150, .8, 16, '#7a35e0'); for (const [x, y] of [[104, 330], [140, 336], [890, 478], [926, 470]]) line(c, `M${x} ${y}v34`, '#fff', 9);
    // clapping in front
    const clap = (x, y, kk) => { const [a, b] = at(x, y, kk, [0, -150]); for (const [u, v] of [[-34, -14], [-42, 10], [34, -14], [42, 10]]) line(c, `M${a + u} ${b + v}l${Math.sign(u) * 18} ${v < 0 ? -10 : 4}`, INK, 7); };
    shade(c, 130, 972, 90); kid(c, 130, 975, 2, 0, { skis: 0, arms: [[-52, -214], [60, -222]], mouth: 'open' });
    shade(c, 300, 988, 90); kid(c, 300, 990, 1.85, 2, { skis: 0, arms: [[-10, -150], [10, -150]], mouth: 'grin', head: 12 }); clap(300, 990, 1.85);
    // one on a box, one on another's shoulders
    shade(c, 700, 982, 96); box(c, 700, 978, 140, 100); kid(c, 700, 878, 1.6, 3, { skis: 0, arms: [[-60, -214], [52, -220]], mouth: 'open', head: -8 });
    shade(c, 870, 978, 110);
    kid(c, 872, 975, 1.8, 1, { skis: 0, arms: [[-34, -168], [34, -168]], mouth: 'grin' });
    kid(c, 872, 838, 1.6, 0, { skis: 0, hip: [0, -66], feet: [[-42, -12], [42, -12]], arms: [[-64, -200], [56, -208]], mouth: 'open' }, 0, 4);
    for (const p of [[-34, -168], [34, -168]]) { const [a, b] = at(872, 975, 1.8, p); oval(c, a, b, 14, 14, '#4b2fa8', 8); }
    for (let i = 0; i < 46; i++) { const x = (i * 211 + 37) % 990, y = (i * i * 31 + i * 53) % 560; if (x > 300 && (x < 920 && y < 320 || x < 700 && y > 60)) continue; put(c, x, y, 1, i * 37, () => { c.fillStyle = ['#ff3fa4', '#12c4c9', '#c6ff2e', '#ffe14d', '#7a35e0'][i % 5]; c.fillRect(-11, -6, 22, 12); }); }
  } }
];
