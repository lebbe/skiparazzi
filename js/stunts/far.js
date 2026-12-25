import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope } from '../sets.js';
import { isHim } from '../who.js';

const centred = (c, ...a) => { c.textAlign = 'center'; words(c, ...a); c.textAlign = 'left'; };
const sky = (c, top, bottom, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, 1000, 1000); };
const cloud = (c, x, y, k) => put(c, x, y, k, 0, () => shape(c, 'M-90 20C-124 18 -116 -24 -80 -18C-74 -54 -18 -60 -2 -30C18 -56 66 -44 66 -14C106 -22 122 20 84 20Z', '#fff', 7));
const spruce = (c, x, y, k, f = '#1f8a64', d = '#156a50', w = 9) => put(c, x, y, k, 0, () => {
  shape(c, 'M-10 0V-26H10V0Z', '#7a4a2c', w);
  shape(c, 'M0 -200L46 -130H26L62 -80H38L76 -22Q0 -6 -76 -22L-38 -80H-62L-26 -130H-46Z', f, w);
  flat(c, 'M0 -200L46 -130H26L62 -80H38L76 -22Q48 -16 20 -15Q36 -100 0 -200Z', d);
  flat(c, 'M0 -200L24 -162Q10 -154 2 -164Q-10 -152 -24 -162Z', '#fff');
});

// ---- far1: where is the star? ----
function house(c, x, y, k, f) {
  put(c, x, y, k, 0, () => {
    shape(c, 'M-30 0V-34H30V0Z', f, 6); shape(c, 'M-40 -30L0 -64L40 -30Z', '#fff', 6);
    flat(c, 'M-18 -24h11v12h-11zM8 -24h11v12h-11z', '#ffe14d');
  });
}
function gondola(c, x, y) {
  line(c, `M${x} ${y}v26`, INK, 9);
  put(c, x, y + 26, 1, 0, () => { shape(c, 'M-30 0H30Q38 0 36 12L30 44Q28 50 20 50H-20Q-28 50 -30 44L-36 12Q-38 0 -30 0Z', '#ee1c36', 8); flat(c, 'M-27 8h23v18h-20zM4 8h23l-3 18H4z', '#bdf0ff'); });
}
function train(c) { // on a stone viaduct across the valley
  shape(c, 'M-40 712H1040V742H-40Z', '#c9a184', 8);
  let d = 'M-40 742H1040V830H-40Z';
  shape(c, d, '#b98a70', 8);
  for (let x = -10; x < 1040; x += 92) shape(c, `M${x} 832V784C${x} 744 ${x + 64} 744 ${x + 64} 784V832Z`, '#7fb7a6', 7);
  const car = (x, f) => { shape(c, `M${x} 706V668Q${x} 660 ${x + 8} 660H${x + 76}Q${x + 84} 660 ${x + 84} 668V706Z`, f, 7); for (const u of [10, 34, 58]) flat(c, `M${x + u} 670h16v15h-16z`, '#fff6b0'); for (const u of [18, 66]) oval(c, x + u, 709, 9, 9, '#3b3a55', 5); };
  car(330, '#ee1c36'); car(422, '#ffb52e'); car(514, '#ee1c36');
  shape(c, 'M606 706V658H646L668 678Q690 680 690 694V706Z', '#3456d8', 7); flat(c, 'M614 668h26v16h-26z', '#fff6b0');
  shape(c, 'M656 678V650H674V678Z', '#3b3a55', 5); for (const u of [622, 650, 676]) oval(c, u, 709, 10, 10, '#3b3a55', 5);
  for (const [x, y, r] of [[660, 632, 12], [634, 614, 17], [600, 604, 22]]) oval(c, x, y, r, r * .85, '#fff', 5);
}
function lens(c, x, y, r) { // the magnifying glass: nothing but big square pixels
  const cols = { s: '#8fd4ff', w: '#eef6ff', y: '#ffd84a', Y: '#f0a621', p: '#ffc793', P: '#ee9a6b', r: '#ee1c36', R: '#b20c35', b: '#3436a8', o: '#ff8a1f', g: '#b9d4f7' };
  const rows = ['sssssssss', 'ssyYyssps', 'syYyyyspw', 'syoroYsPs', 'sYyppyPss', 'syrPprsss', 'sPRrrRsss', 'wsrRrswss', 'wwpsPwwww', 'wgbgbgwww', 'ggwwwwggg'];
  put(c, x, y, 1, 0, () => {
    line(c, `M${r * .68} ${r * .73}L${r * 1.12} ${r * 1.22}`, INK, 58); line(c, `M${r * .68} ${r * .73}L${r * 1.12} ${r * 1.22}`, '#7a4a2c', 34);
    c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip();
    const q = 40;
    rows.forEach((row, j) => [...row].forEach((ch, i) => { c.fillStyle = cols[ch]; c.fillRect((i - 4.5) * q, (j - 5.5) * q + 10, q + 1, q + 1); }));
    c.restore();
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.lineWidth = 36; c.strokeStyle = INK; c.stroke(); c.lineWidth = 18; c.strokeStyle = '#ffd23c'; c.stroke();
    line(c, `M${-r * .78} ${-r * .3}Q${-r * .62} ${-r * .68} ${-r * .22} ${-r * .8}`, '#ffffffcc', 12);
  });
}
function far1(c) {
  sky(c, '#5cb8f5', '#dff6ff', 640);
  oval(c, 105, 110, 90, 90, '#fff2a866', 0); oval(c, 105, 110, 58, 58, '#ffe14d', 7);
  cloud(c, 330, 100, .9); cloud(c, 560, 190, .65); cloud(c, 935, 470, .7);
  // farthest range
  shape(c, 'M-40 500L90 290L190 390L300 210L430 400L530 290L650 420L780 300L900 430L1040 320V700H-40Z', '#a9c4f0', 8);
  flat(c, 'M300 210L364 302L326 292L302 318L276 286L244 294ZM90 290L134 334L106 328L90 346L64 332ZM530 290L576 336L548 330L530 350L500 326ZM780 300L830 350L800 344L780 364L748 332Z', '#fff');
  // the ridge
  shape(c, 'M-40 640L130 560L250 520L360 455Q425 428 490 450L600 530L720 500L860 560L1040 500V900H-40Z', '#eaf3ff', 11);
  flat(c, 'M490 455L600 535L560 600L540 540L505 575L500 505ZM720 505L860 565L800 640L780 580L750 600ZM250 525L200 620L250 590L262 640L300 540Z', '#b9cdf0');
  for (const [x, y] of [[290, 530], [318, 512], [560, 560], [590, 585], [620, 565]]) spruce(c, x, y, .24, '#2f9c78', '#22785c', 16);
  // cable car
  line(c, 'M-20 356Q150 500 300 632', INK, 7);
  line(c, 'M62 434V640', INK, 18); line(c, 'M62 434V640', '#c5cbe0', 7); line(c, 'M42 430H84', INK, 12);
  gondola(c, 170, 512);
  // green hills and villages
  shape(c, 'M-40 640Q120 570 280 640T620 650Q820 580 1040 640V900H-40Z', '#8fcdb4', 9);
  for (const [x, y, k] of [[40, 660, .5], [250, 640, .4], [335, 668, .55], [380, 645, .4], [690, 660, .4], [735, 650, .55], [860, 655, .45], [915, 668, .55]]) spruce(c, x, y, k, '#2f9c78', '#22785c', 12);
  house(c, 100, 668, .9, '#ff7a1a'); house(c, 165, 682, 1, '#ee1c36'); house(c, 225, 672, .75, '#7a35e0'); house(c, 790, 668, .9, '#ff3fa4'); house(c, 965, 660, .8, '#ffb52e');
  put(c, 828, 672, 1, 0, () => { shape(c, 'M-14 0V-70H14V0Z', '#fff6e0', 6); shape(c, 'M-20 -68L0 -130L20 -68Z', '#c0392f', 6); oval(c, 0, -48, 7, 7, '#ffe14d', 4); });
  train(c);
  // snowy meadow and lake
  shape(c, 'M-40 826Q240 800 500 832T1040 820V1040H-40Z', '#f7fbff', 11);
  shape(c, 'M400 892C390 852 520 846 640 858C760 840 930 856 950 892C970 930 840 934 760 928C660 946 420 940 400 892Z', '#57b4e8', 9);
  for (const d of ['M450 884h60', 'M600 912h90', 'M780 880h70', 'M560 872h30']) line(c, d, '#bdf0ff', 8);
  put(c, 710, 886, 1, -3, () => { line(c, 'M0 -4V-58', INK, 8); shape(c, 'M5 -56L42 -16H5Z', '#ff3fa4', 6); shape(c, 'M-42 -6H42L28 16H-28Z', '#c98a4e', 7); });
  for (const [x, y, k] of [[335, 905, .55], [372, 930, .72], [975, 900, .8], [40, 860, .7]]) spruce(c, x, y, k);
  // the paparazzo, doing what he can
  oval(c, 180, 968, 100, 15, '#b9c8ee', 0);
  him(c, { ...Paparazzo.POSES.lurk }, 175, 968, 1.65);
  // the star, a very long way off
  const x = 425, y = 447;
  oval(c, x, y + 1, 38, 7, '#b9c8ee', 0);
  her(c, { ...Skier.POSES.glide, stance: 20, hip: 104, handLx: -54, handLy: -14, handRx: 68, handRy: -112, poles: 0, mouth: 'smile' }, x, y, 126);
  for (const d of ['M478 328q14 8 18 24', 'M490 314q22 12 28 36']) line(c, d, INK, 6);
  // marked up in red pen by the editor
  c.lineCap = 'round';
  const ring = 'M352 312C396 268 494 270 524 330C552 396 510 474 432 478C352 482 310 434 320 372C328 318 372 286 446 284';
  line(c, ring, '#fff', 22); line(c, ring, '#ee1c36', 12);
  for (const d of ['M205 228Q290 230 322 312', 'M280 300L324 318L338 272']) { line(c, d, '#fff', 30); line(c, d, '#ee1c36', 17); }
  c.setLineDash([18, 16]); line(c, 'M455 282L770 75M500 455L760 378', INK, 6); c.setLineDash([]);
  lens(c, 790, 228, 160);
}

// ---- far2: a bigger lens ----
function tube(c, x0, x1, y, r, f, shadow) {
  shape(c, `M${x0} ${y - r}H${x1}Q${x1 + 12} ${y} ${x1} ${y + r}H${x0}Q${x0 + 12} ${y} ${x0} ${y - r}Z`, f, 11);
  flat(c, `M${x0 + 10} ${y + r * .4}H${x1 + 6}L${x1} ${y + r - 5}H${x0 + 4}Z`, shadow);
  line(c, `M${x0 + 22} ${y - r * .62}H${x1 - 22}`, '#fff', 9);
}
const collar = (c, x, y, r, f = '#3b3a55') => { shape(c, `M${x - 14} ${y - r - 7}H${x + 14}Q${x + 24} ${y} ${x + 14} ${y + r + 7}H${x - 14}Q${x - 4} ${y} ${x - 14} ${y - r - 7}Z`, f, 10); };
function bigLens(c, y) {
  tube(c, 248, 346, y, 46, '#f4efe2', '#cfc6ae'); tube(c, 346, 442, y, 60, '#f4efe2', '#cfc6ae'); collar(c, 346, y, 60);
  tube(c, 442, 538, y, 76, '#f4efe2', '#cfc6ae'); collar(c, 442, y, 76);
  tube(c, 538, 642, y, 98, '#3b3a55', '#27243f'); collar(c, 538, y, 98, '#ffd23c');
  for (const x of [290, 386, 484]) flat(c, `M${x} ${y - 30}h16v16h-16z`, '#ee1c36');
  for (let x = 572; x < 626; x += 14) line(c, `M${x} ${y - 70}V${y - 34}`, '#6b6a8c', 6);
  oval(c, 644, y, 34, 104, '#6b6a8c', 12); oval(c, 647, y, 24, 84, '#231a44', 6); oval(c, 649, y + 16, 15, 46, '#3f62c9', 0); oval(c, 640, y - 36, 7, 22, '#bdf0ff', 0, .25);
}
function helper(c, x, y, i) {
  const k = 1.3, kit = [cast.TOURISTS[0], cast.GANG[0], cast.TOURISTS[3]][i];
  oval(c, x, y + 2, 72, 13, '#b9c8ee', 0);
  put(c, x, y, k, 0, () => cast.person(c, { ...kit, shades: '', eyes: 0, mouth: ['open', 'flat', 'open'][i], hip: [[-3, -72], [4, -76], [-4, -70]][i], lean: [-5, 4, -3][i], head: [-8, 9, -6][i], feet: [[-34, 0], [34, 0]], arms: [[-48, -206], [48, -206]] }));
}
const drop = (c, x, y, k, a = 0) => put(c, x, y, k, a, () => shape(c, 'M0 -22C6 -8 15 0 15 9C15 18 8 23 0 23C-8 23 -15 18 -15 9C-15 0 -6 -8 0 -22Z', '#8fe0f0', 7));
function far2(c) {
  sky(c, '#6fc3f7', '#e4f7ff', 720);
  oval(c, 880, 105, 62, 62, '#ffe14d', 0); cloud(c, 190, 130, 1.1); cloud(c, 640, 100, .8); cloud(c, 450, 300, .55);
  shape(c, 'M-40 720L140 420L270 560L470 250L690 570L820 440L1040 660V900H-40Z', '#b9d4f7', 11);
  flat(c, 'M470 250L560 382L510 368L476 402L440 362L396 366ZM140 420L204 492L166 484L142 510L112 478L98 488ZM820 440L884 504L850 498L826 522L794 476Z', '#fff');
  for (const [x, y, k] of [[40, 760, 1.05], [125, 775, .7], [940, 750, 1.2], [870, 778, .75]]) spruce(c, x, y, k, '#4aa592', '#368a7a', 9);
  shape(c, 'M-40 790Q240 730 520 785T1040 760V1040H-40Z', '#f7fbff', 12);
  flat(c, 'M-40 960Q300 920 640 975T1040 950V1040H-40Z', '#dfe9ff');
  // the lens
  const ly = 610;
  // the camera at the back end
  shape(c, `M176 ${ly - 66}H252Q266 ${ly - 66} 266 ${ly - 52}V${ly + 52}Q266 ${ly + 66} 252 ${ly + 66}H176Q162 ${ly + 66} 162 ${ly + 52}V${ly - 52}Q162 ${ly - 66} 176 ${ly - 66}Z`, '#3b3a55', 11);
  shape(c, `M188 ${ly - 66}V${ly - 92}H238V${ly - 66}Z`, '#6b6a8c', 9); oval(c, 248, ly - 70, 13, 8, '#ee1c36', 6);
  bigLens(c, ly);
  oval(c, 92, 920, 115, 17, '#b9c8ee', 0);
  him(c, { ...Paparazzo.POSES.stand, camSize: .001, camY: -90, hipX: 4, head: 8, handLx: -44, handLy: -36, handRx: 56, handRy: -86, mouth: 'grin', hatRot: -12 }, 90, 920, 2.4);
  shape(c, `M150 ${ly - 36}Q192 ${ly - 48} 192 ${ly - 12}Q192 ${ly + 14} 154 ${ly + 8}Z`, '#27243f', 8);
  [300, 425, 550].forEach((x, i) => helper(c, x, 928 + (i === 1 ? 14 : 0), i));
  drop(c, 236, 712, .9, 40); drop(c, 362, 708, .8, -30); drop(c, 490, 715, .9, 25); drop(c, 634, 740, .9, 30);
  c.save(); c.translate(345, 450); c.rotate(-.12); centred(c, 'HNNG!', 0, 0, 62, '#ffe14d'); c.restore();
  c.save(); c.translate(510, 420); c.rotate(.1); centred(c, 'OOF!', 0, 0, 50, '#fff'); c.restore();
  // the star, leaning on the front end
  const x = 828, y = 958, h = 690, k = h / 237;
  oval(c, x, y + 3, 140, 22, '#b9c8ee', 0);
  const at = (px, py) => [(px - x) / k, (py - y) / k + 102];
  const [lx, lY] = at(625, 496);
  her(c, { ...Skier.POSES.glide, gear: 0, hip: 102, stance: 19, lean: -5, head: -4, handLx: lx, handLy: lY, handRx: 34, handRy: -10, mouth: 'smile', hairUp: 3, look: -.3 }, x, y, h);
}

// ---- far3: the postcard ----
function scallop(x0, y0, x1, y1, step = 46, deep = 12) {
  let d = `M${x0} ${y0}`;
  const side = (ax, ay, bx, by) => { const n = Math.round(Math.hypot(bx - ax, by - ay) / step), nx = (by - ay), ny = -(bx - ax), l = Math.hypot(nx, ny); for (let i = 1; i <= n; i++) { const u = (i - .5) / n, v = i / n; d += `Q${ax + (bx - ax) * u + nx / l * deep * 2} ${ay + (by - ay) * u + ny / l * deep * 2} ${ax + (bx - ax) * v} ${ay + (by - ay) * v}`; } };
  side(x0, y0, x1, y0); side(x1, y0, x1, y1); side(x1, y1, x0, y1); side(x0, y1, x0, y0);
  return d + 'Z';
}
function curly(c, text, x, y, size, f, arc = 18) { // letters that bounce along an arch, with a fat 90s shadow
  c.font = `${size}px "Lilita One",sans-serif`;
  const w = [...text].map(ch => c.measureText(ch).width + size * .045), all = w.reduce((a, b) => a + b, 0);
  const each = (dx, dy, col) => { let u = -all / 2; [...text].forEach((ch, i) => { const m = u + w[i] / 2, t = m / (all / 2 || 1); u += w[i]; c.save(); c.translate(x + m + dx, y + arc * t * t + (i % 2 ? 4 : -4) + dy); c.rotate(t * .11 + (i % 2 ? .05 : -.05)); centred(c, ch, 0, 0, size, col); c.restore(); }); };
  each(8, 10, '#7a35e0'); each(0, 0, f);
}
const curl = (c, x, y, k, flip = 1, a = 0, f = '#ff3fa4') => put(c, x, y, k, a, () => { const d = 'M-70 10C-40 34 20 30 36 0C50 -28 14 -46 0 -26C-10 -8 10 6 22 -6'; line(c, d, INK, 22); line(c, d, f, 10); }, flip);
function teardrop(c, x, y, rx) { oval(c, x, y, rx, rx * .5, '#3c2a4455', 0); oval(c, x, y, rx * .8, rx * .38, '#8fe0f0aa', 5); oval(c, x - rx * .3, y - rx * .12, rx * .18, rx * .1, '#fff', 0); }
function table(c) {
  c.fillStyle = '#a8683a'; c.fillRect(0, 0, 1000, 1000);
  for (let y = 0, i = 0; y < 1000; y += 170, i++) {
    if (i % 2) flat(c, `M0 ${y}H1000V${y + 170}H0Z`, '#9c5f34');
    line(c, `M0 ${y}H1000`, '#6d3e27', 9);
    line(c, `M${(i * 370 + 190) % 1000} ${y}v170`, '#6d3e27', 8);
    for (const [u, v, l] of [[60, 50, 170], [420, 120, 220], [760, 70, 150]]) line(c, `M${(u + i * 130) % 900} ${y + v}q${l / 2} -16 ${l} 0`, '#8a5236', 6);
  }
}
function postcard(c) {
  flat(c, scallop(78, 70, 968, 768), '#3c1f1466');
  shape(c, scallop(58, 48, 948, 746), '#fffdf5', 10);
  c.save(); c.beginPath(); c.rect(92, 82, 822, 630); c.clip();
  const g = c.createLinearGradient(0, 80, 0, 500); g.addColorStop(0, '#3fa9f5'); g.addColorStop(1, '#ffe9b0'); c.fillStyle = g; c.fillRect(92, 82, 822, 630);
  // sun
  c.globalAlpha = .4; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; flat(c, `M835 420L${835 + Math.cos(a) * 520} ${420 + Math.sin(a) * 520}L${835 + Math.cos(a + .2) * 520} ${420 + Math.sin(a + .2) * 520}Z`, '#fff6c8'); } c.globalAlpha = 1;
  oval(c, 835, 420, 66, 66, '#ffe14d', 9);
  cloud(c, 500, 130, .55);
  shape(c, 'M60 560L200 420L300 500L430 370L570 510L700 430L820 540L960 440V720H60Z', '#8fa9e8', 9);
  flat(c, 'M430 370L492 432L456 424L432 450L404 418L386 414ZM200 420L250 462L222 456L204 478L172 448ZM700 430L748 462L722 460L702 478L674 456Z', '#fff');
  shape(c, 'M60 548H960V720H60Z', '#2f9fd8', 9);
  for (const d of ['M330 580h90', 'M470 620h60', 'M760 575h80', 'M820 630h50', 'M300 650h70']) line(c, d, '#bdf0ff', 9);
  put(c, 420, 600, 1, 0, () => { line(c, 'M0 -4V-70', INK, 8); shape(c, 'M5 -68L46 -16H5Z', '#ff3fa4', 6); shape(c, 'M-6 -60L-34 -16H-6Z', '#fff', 6); shape(c, 'M-46 -8H46L30 16H-30Z', '#ee1c36', 7); });
  for (const [x, y, k] of [[910, 650, .9], [862, 668, .65], [120, 560, .5], [160, 566, .38]]) spruce(c, x, y, k);
  shape(c, 'M60 672Q280 626 520 668T960 650V740H60Z', '#f7fbff', 10);
  c.restore();
  c.lineWidth = 9; c.strokeStyle = INK; c.strokeRect(92, 82, 822, 630);
  curly(c, 'WISH', 283, 185, 112, '#ffe14d', 20);
  curly(c, 'YOU WERE', 283, 300, 78, '#fff', 14);
  curly(c, 'CLOSER', 283, 420, 108, '#ff3fa4', 22);
  curl(c, 190, 476, .9, -1, 8, '#ffe14d'); curl(c, 378, 478, .9, 1, -8, '#ffe14d');
  // stamp and postmark
  put(c, 185, 612, 1, -7, () => {
    shape(c, scallop(-64, -76, 64, 76, 18, -5), '#fff', 7);
    flat(c, 'M-50 -62H50V62H-50Z', '#12c4c9');
    shape(c, 'M-46 44L-8 -18L12 12L24 -4L46 44Z', '#fff', 6); oval(c, 24, -34, 14, 14, '#ffe14d', 5);
    centred(c, '5', -28, -38, 34, '#fff');
  });
  c.save(); c.globalAlpha = .85;
  for (const r of [56, 40]) { c.beginPath(); c.arc(268, 622, r, 0, 7); c.lineWidth = 6; c.strokeStyle = '#4a2c6a'; c.stroke(); }
  for (const dy of [-24, 0, 24]) line(c, `M322 ${622 + dy}q20 -14 40 0t40 0t40 0t40 0`, '#4a2c6a', 7);
  centred(c, 'FAR', 268, 624, 30, '#fff'); c.restore();
}
function deskThings(c) {
  // the ring a coffee cup left behind
  for (const [r, a, b] of [[72, .3, 5.6], [63, 2.4, 6.9]]) { c.beginPath(); c.ellipse(882, 846, r, r * .82, .1, a, b); c.lineWidth = r > 70 ? 13 : 6; c.strokeStyle = '#4a2414cc'; c.stroke(); }
  oval(c, 962, 796, 9, 7, '#5b2f1c99', 0);
  // pen
  put(c, 462, 902, 1, -13, () => {
    flat(c, 'M-130 8H130V28H-130Z', '#3c1f1455');
    shape(c, 'M-124 -18H92V18H-124Q-142 18 -142 0Q-142 -18 -124 -18Z', '#3456d8', 9); shape(c, 'M92 -16L134 -4V4L92 16Z', '#c5cbe0', 8); shape(c, 'M132 -4L148 0L132 4Z', INK, 4);
    shape(c, 'M-120 -30H-44V-18H-120Z', '#ffd23c', 6); line(c, 'M-108 -7H70', '#8fb0ff', 7); line(c, 'M40 -17V17', '#ffd23c', 12);
  });
  // sunglasses
  put(c, 668, 866, 1, 9, () => {
    oval(c, 4, 46, 130, 16, '#3c1f1444', 0);
    for (const s of [-1, 1]) { line(c, `M${s * 106} -16q${s * 22} -34 ${-s * 4} -62`, INK, 22); line(c, `M${s * 106} -16q${s * 22} -34 ${-s * 4} -62`, '#ff3fa4', 9); }
    line(c, 'M-18 -12Q0 -30 18 -12', INK, 22); line(c, 'M-18 -12Q0 -30 18 -12', '#ff3fa4', 9);
    for (const s of [-1, 1]) { shape(c, `M${s * 14} -22H${s * 108}Q${s * 114} 36 ${s * 64} 36Q${s * 20} 36 ${s * 14} -22Z`, '#ff3fa4', 10); flat(c, `M${s * 26} -12H${s * 96}Q${s * 98} 24 ${s * 64} 24Q${s * 30} 24 ${s * 26} -12Z`, '#2b2a78'); line(c, `M${s * 62 - 24} 8L${s * 62 - 4} -8`, '#bdf0ff', 8); }
  });
  // the paparazzo, taking it hard
  put(c, 150, 878, 1, -14, () => {
    oval(c, 10, 48, 150, 30, '#3c1f1444', 0);
    shape(c, 'M-260 -58L-56 -52V54L-260 82Z', '#cfae7c', 12); flat(c, 'M-260 40L-56 24V54L-260 82Z', '#a9875a'); oval(c, -96, 26, 11, 11, '#6b4a3a', 6);
    shape(c, 'M-70 -62H-30V62H-70Z', '#a9875a', 10);
    for (const [u, v, l, w] of [[50, -36, 82, 30], [58, -8, 94, 30], [56, 20, 86, 30], [46, 45, 62, 28]]) { const d = `M${u} ${v}q${l * .6} -6 ${l} 8`; line(c, d, INK, w + 18); line(c, d, '#736c8f', w); }
    shape(c, 'M-32 -50C0 -62 40 -58 72 -48Q86 0 66 54C30 64 0 54 -32 48Z', '#736c8f', 11);
    line(c, 'M2 -44Q20 -86 62 -82', INK, 46); line(c, 'M2 -44Q20 -86 62 -82', '#736c8f', 27);
    line(c, 'M-12 -30Q16 -44 46 -38', '#9a93b8', 9);
    oval(c, 26, 14, 30, 21, '#4d4866', 0, .3); oval(c, 18, 7, 8, 5, '#bdf0ff', 0, .3);
  });
  teardrop(c, 262, 950, 34); teardrop(c, 318, 968, 10);
  drop(c, 236, 778, 1.3, -8);
}
function far3(c) {
  table(c);
  postcard(c);
  deskThings(c);
  const x = 668, y = 752, h = 630;
  oval(c, x, y - 6, 140, 20, '#b9c8ee', 0);
  her(c, { ...Skier.POSES.glide, gear: 0, hip: 102, stance: 20, lean: 3, head: -5, handLx: -34, handLy: -10, handRx: 68, handRy: -112, mouth: 'open', hairUp: 6 }, x, y, h);
  for (const d of ['M868 150q24 14 30 42', 'M878 118q42 22 50 70']) { line(c, d, INK, 20); line(c, d, '#fff', 9); }
}

export default [
  { id: 'far1', name: 'Where is the star?', hint: 'Zoom in. More. More.', heads: ['Zoom in. No, more.', 'Front page, bottom left, third dot'], draw: far1 },
  { id: 'far2', name: 'Bigger lens', hint: 'It takes three men to lift.', heads: ['It takes three men and a permit', 'Size is not everything, Gerald'], draw: far2 },
  { id: 'far3', name: 'Postcard', hint: 'Greetings from very far away.', heads: ['Wish you were closer', 'Greetings from out of range'], draw: far3 }
];
