import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope } from '../sets.js';
import { isHim } from '../who.js';

const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123526', 0);
const steam = (c, x, y, k = 1, w = 14) => { c.globalAlpha = .85; line(c, `M${x} ${y}q${22 * k} ${-18 * k} 0 ${-36 * k}t0 ${-36 * k}`, '#fff', w); c.globalAlpha = 1; };
const thick = (c, d, f, w) => { line(c, d, INK, w + 18); line(c, d, f, w); };
const drop = (c, x, y, k, a, f = '#ffb52e') => put(c, x, y, k, a, () => shape(c, 'M0 -18C9 -4 15 4 11 12C6 21 -8 20 -11 11C-14 3 -7 -4 0 -18Z', f, 6));
function peaks(c, y) {
  shape(c, `M-40 ${y}L130 ${y - 210}L260 ${y - 90}L440 ${y - 270}L620 ${y - 70}L790 ${y - 230}L1040 ${y - 30}V${y + 60}H-40Z`, '#b9d4f7', 11);
  flat(c, `M130 ${y - 210}L186 ${y - 158}L150 ${y - 140}L124 ${y - 162}L88 ${y - 158}ZM440 ${y - 270}L512 ${y - 194}L468 ${y - 182}L436 ${y - 208}L398 ${y - 178}L374 ${y - 202}ZM790 ${y - 230}L862 ${y - 172}L820 ${y - 156}L790 ${y - 178}L752 ${y - 160}L730 ${y - 170}Z`, '#ffffff');
}
function pine(c, x, y, k) {
  put(c, x, y, k, 0, () => { shape(c, 'M-9 4V-24H9V4Z', '#8a5236', 8); shape(c, 'M0 -190L38 -130H20L54 -78H34L66 -18Q0 2 -66 -18L-34 -78H-54L-20 -130H-38Z', '#2f8f5a', 10); flat(c, 'M0 -190L38 -130H20L54 -78H34L66 -18Q40 -12 18 -10Q26 -100 0 -190Z', '#1f6e47'); flat(c, 'M0 -190L20 -158Q8 -164 0 -154Q-8 -164 -20 -158Z', '#fff'); });
}

// ---- mind the soup ----
function diner(c) {
  const skin = '#f2b48c', coat = '#2f8f83', hair = '#8a4a2c';
  // chair
  shape(c, 'M62 700Q62 672 92 672H236Q262 672 262 700V960H62Z', '#a8683a', 12); line(c, 'M96 690V900M162 690V900M228 690V900', '#7d4722', 9);
  // body
  shape(c, 'M82 900C70 780 100 708 176 706C250 708 284 776 276 900Z', coat, 12); flat(c, 'M230 730C268 766 280 830 274 896H236C244 830 244 780 230 730Z', '#1f6b64');
  // head, tilted a little away from the soup
  put(c, 182, 630, 1, -7, () => {
    // hair blown to the right
    shape(c, 'M-56 -18C-66 -84 6 -96 42 -68C74 -92 112 -82 150 -98C132 -72 132 -66 158 -60C126 -48 118 -40 132 -26C100 -36 74 -18 52 -8Z', hair, 10);
    oval(c, -62, 10, 13, 18, skin, 9);
    oval(c, 0, 6, 62, 68, skin, 11);
    shape(c, 'M-60 -8C-72 -70 -8 -92 34 -62C10 -58 -26 -50 -38 -30C-42 -12 -48 6 -54 16Z', hair, 9);
    for (const s of [-1, 1]) { line(c, `M${s * 24 - 15} -1q15 -12 30 0`, INK, 7); line(c, `M${s * 24 - 18} -24q18 -10 36 -2`, hair, 9); }
    oval(c, -34, 30, 12, 8, '#ff5a6e', 0);
    // moustache streaming
    shape(c, 'M2 36C-16 20 -44 30 -54 50C-32 56 -12 52 2 48C24 62 56 46 74 50C98 54 116 40 136 24C106 30 92 22 76 28C52 36 26 20 2 36Z', hair, 7);
    oval(c, 4, 24, 16, 13, '#ea8d74', 8);
    line(c, 'M-10 64q14 8 30 -2', INK, 6);
  });
  // napkin round the neck, its corner flapping
  shape(c, 'M128 700Q180 724 234 700L262 724C282 726 302 712 322 716C296 744 268 750 240 752L188 838Z', '#ffffff', 10); line(c, 'M152 732L188 810', '#cfd8ee', 7); line(c, 'M140 716Q180 736 222 718', '#ee1c36', 7);
  for (const s of [-1, 1]) shape(c, `M180 706L${180 + s * 40} ${690}L${180 + s * 36} ${724}Z`, '#ffffff', 7);
  // arm with the spoon
  thick(c, 'M108 760Q46 800 52 730', coat, 40);
  put(c, 52, 708, 1, -18, () => { thick(c, 'M0 6V-70', '#dfe5f2', 9); oval(c, 0, -94, 20, 30, '#dfe5f2', 9); oval(c, -5, -100, 6, 12, '#fff', 0); oval(c, 0, 0, 24, 22, skin, 9); line(c, 'M-16 -6h24M-16 7h22', INK, 4); });
}
function bowl(c, x, y) {
  put(c, x, y, 1, -4, () => {
    for (const s of [-1, 1]) oval(c, s * 100, 14, 24, 17, '#ffffff', 10);
    shape(c, 'M-98 0C-96 62 -56 84 0 84C56 84 96 62 98 0Z', '#ffffff', 12); flat(c, 'M52 8H92C86 50 62 70 26 78C48 60 56 36 52 8Z', '#cfd8ee'); line(c, 'M-90 30Q0 58 90 30', '#3456d8', 13);
    shape(c, 'M-28 82H28L34 96H-34Z', '#ffffff', 9);
    oval(c, 0, 0, 102, 24, '#ffffff', 11); oval(c, 0, 1, 84, 15, '#f0621f', 6);
    for (const [a, b, f] of [[-48, 0, '#ffd23c'], [-10, 6, '#59b35a'], [34, -2, '#ffd23c'], [56, 4, '#59b35a']]) oval(c, a, b, 11, 6, f, 3);
  });
}
function soup(c) {
  slope(c, 0);
  peaks(c, 600);
  for (const [x, y, k] of [[40, 690, 1.1], [130, 650, .75], [945, 640, .9]]) pine(c, x, y, k);
  // terrace deck
  shape(c, 'M-30 720H1030V1030H-30Z', '#d9975a', 13); for (let y = 778; y < 1000; y += 62) line(c, `M0 ${y}H1000`, '#b5713c', 7); for (let i = 0; i < 9; i++) line(c, `M${40 + i * 118 + (i % 2) * 40} ${724 + (i % 4) * 62}v54`, '#b5713c', 6);
  // the railing
  for (let x = 30; x < 1000; x += 120) shape(c, `M${x - 13} 640H${x + 13}V730H${x - 13}Z`, '#a8683a', 10);
  shape(c, 'M-20 636H1020V668H-20Z', '#c97b34', 10); line(c, 'M0 645H1000', '#ffffff', 10);
  // chalk board
  shadow(c, 862, 918, 110);
  line(c, 'M790 760L766 912M934 760L958 912', INK, 24); line(c, 'M790 760L766 912M934 760L958 912', '#a8683a', 11);
  put(c, 862, 800, 1, 3, () => { shape(c, 'M-98 -96H98V76H-98Z', '#a8683a', 12); shape(c, 'M-80 -80H80V60H-80Z', '#2b4a46', 7); c.textAlign = 'center'; words(c, 'SOUP', 0, -16, 56, '#ffffff'); words(c, 'OF THE DAY', 0, 22, 25, '#ffe14d'); c.textAlign = 'left'; line(c, 'M-44 42q22 8 44 0t44 0', '#8fe0f0', 5); });
  // the draught
  for (const d of ['M60 250Q180 214 330 236', 'M30 330Q150 300 276 322', 'M80 410Q190 390 300 404', 'M96 500Q200 486 326 492']) line(c, d, '#ffffff', 14);
  shadow(c, 170, 970, 150);
  diner(c);
  // the table
  shadow(c, 420, 975, 340, 34);
  for (const x of [190, 640]) thick(c, `M${x} 850L${x + (x < 400 ? -30 : 30)} 970`, '#8a5236', 34);
  shape(c, 'M100 822Q108 806 130 806H710Q732 806 740 822L770 862Q776 878 756 878H84Q64 878 70 862Z', '#e8b278', 13);
  shape(c, 'M70 878H770V904Q770 914 758 914H82Q70 914 70 904Z', '#b06a35', 11);
  line(c, 'M140 830H330M520 854H720M150 858H270', '#c98a50', 7);
  oval(c, 486, 842, 74, 16, null, 6); // where the bowl was
  // bread and a beer
  put(c, 704, 844, .95, 0, () => { shape(c, 'M-56 0C-62 -44 56 -50 58 0Q0 14 -56 0Z', '#e2a75a', 9); line(c, 'M-28 -22l12 18M2 -30l12 20M30 -24l10 16', '#a8683a', 7); });
  cast.mug(c, 610, 856, 1.9, 15); for (const [x, y, k, a] of [[656, 782, .9, 40], [682, 812, .65, 60]]) drop(c, x, y, k, a);
  // the arm that saves the soup
  thick(c, 'M246 752Q300 838 448 782', '#2f8f83', 42);
  bowl(c, 506, 678);
  // his hand under the bowl, fingers curled up round it
  put(c, 494, 776, 1, -4, () => { shape(c, 'M-52 -4C-44 -20 -16 -8 6 -8H36C54 -6 54 22 32 26C6 34 -34 28 -52 14Z', '#f2b48c', 9); for (const x of [-6, 13, 32]) shape(c, `M${x - 8} 6V-14Q${x} -26 ${x + 8} -14V6Q${x} 14 ${x - 8} 6Z`, '#f2b48c', 6); });
  steam(c, 386, 690, .8, 13); steam(c, 640, 678, 1, 14); steam(c, 676, 704, .6, 10);
  for (const [x, y, k, a] of [[652, 752, 1, 140], [676, 722, .7, 115]]) drop(c, x, y, k, a, '#f0621f');
  // the star, a hair above the soup
  her(c, { ...Skier.POSES.jump, heading: 68, hip: 98, footLy: -30, footRy: -22, kneeUp: 6, pitchL: 16, pitchR: 12, skiL: -6, skiR: 6, poles: 0 }, 548, 646, 520, -6);
  line(c, 'M398 640l-30 4M404 662l-24 16', INK, 8); // that close
}

// ---- ten tables ----
const ROW = [[524, 352, .5], [420, 353, .55], [316, 374, .61], [214, 408, .68], [125, 466, .76], [90, 548, .85], [94, 646, .95], [156, 744, 1.05], [272, 838, 1.16], [438, 916, 1.27]];
function clothTable(c, x, y, k, i) {
  shadow(c, x, y + 2, 84 * k, 14 * k);
  put(c, x, y, k, 0, () => {
    for (const s of [-1, 1]) thick(c, `M${s * 50} -30L${s * 56} -2`, '#a8683a', 9);
    const f = i % 2 ? '#ee1c36' : '#3456d8', d = `M-58 -66H58L76 -50L${i % 2 ? 92 : 84} ${i % 2 ? -34 : -12}Q62 -4 46 -18Q26 -2 4 -16Q-20 -2 -40 -18Q-58 -6 -76 -18L-76 -50Z`;
    shape(c, d, f, 9);
    c.save(); c.clip(new Path2D(d)); c.globalAlpha = .45; for (let q = -72; q < 100; q += 34) flat(c, `M${q} -70h15V0h-15Z`, '#ffffff'); flat(c, 'M-90 -38H100V-27H-90Z', '#ffffff'); c.restore();
    shape(c, 'M-58 -66H58L76 -50H-76Z', '#fff6e0', 7);
    cast.mug(c, -32, -55, .95, -14 + i % 3 * 6); cast.mug(c, 26, -57, .95, 20 - i % 2 * 8);
    if (i % 3 === 2) drop(c, 46, -108, .75, 38);
    line(c, 'M90 -62q18 8 12 26M-92 -54q-16 8 -8 28', INK, 6);
  });
}
function waiter(c) {
  const k = 1.55, x = 370, y = 712;
  shadow(c, x, y, 80);
  put(c, x, y, k, -3, () => {
    cast.person(c, { suit: '#ffffff', suit2: '#ffffff', pants: '#26264a', boot: '#1c1235', glove: '#f2b48c', hair: '#3a2a22', tash: 1, mouth: 'open', eyes: 0, arms: [[-62, -172], [62, -172]], feet: [[-22, 0], [22, 0]] });
    for (const s of [-1, 1]) shape(c, `M${s * 6} -160L${s * 30} -162L${s * 25} -92L${s * 8} -90Z`, '#2b2a44', 5);
    shape(c, 'M0 -163L-19 -173V-152ZM0 -163L19 -173V-152Z', '#ee1c36', 5); oval(c, 0, -163, 5, 6, '#ee1c36', 4);
    for (const yy of [-130, -112]) oval(c, 0, yy, 3, 3, INK, 0);
    for (const s of [-1, 1]) line(c, `M${s * 4} -204l${s * 14} -5`, INK, 4);
    drop(c, -40, -212, .7, -30, '#8fe0f0'); drop(c, 40, -206, .6, 35, '#8fe0f0');
  });
  // the tray, gone
  put(c, 262, 496, .85, -30, () => { oval(c, 0, 8, 74, 22, '#8b92b5', 10); oval(c, 0, 0, 74, 22, '#dfe5f2', 10); oval(c, 0, 0, 52, 13, '#c5cbe0', 0); });
  cast.mug(c, 250, 440, 1.25, -55); drop(c, 224, 392, .8, -40); drop(c, 272, 382, .6, 10);
  // the apron, gone too
  put(c, 484, 476, .9, 24, () => {
    line(c, 'M-44 -34C-90 -40 -80 -80 -110 -78M44 -34C80 -20 96 -56 90 -88', INK, 17); line(c, 'M-44 -34C-90 -40 -80 -80 -110 -78M44 -34C80 -20 96 -56 90 -88', '#ffffff', 7);
    shape(c, 'M-46 -42Q0 -28 46 -42L62 46Q34 34 12 54Q-22 34 -62 58Z', '#3b3a55', 11); shape(c, 'M-22 -6H26L28 22H-20Z', '#54527a', 7);
  });
  
}
function tables(c) {
  slope(c, 0);
  peaks(c, 330);
  shape(c, 'M-30 318Q260 286 520 320T1030 300V1030H-30Z', '#f7fbff', 12);
  flat(c, 'M-30 640Q200 600 430 680T1030 640V700Q700 640 430 730T-30 700Z', '#dfe9ff');
  for (const [x, y, k] of [[65, 350, .6], [126, 335, .42], [968, 440, .9], [884, 372, .55], [752, 340, .45]]) pine(c, x, y, k);
  ROW.slice(0, 3).forEach(([x, y, k], i) => clothTable(c, x, y, k, i));
  waiter(c);
  ROW.slice(3).forEach(([x, y, k], i) => clothTable(c, x, y, k, i + 3));
  // the hops: from the far end, table by table, to where the star stands
  const stops = [...ROW.map(([x, y, k]) => [x, y - 70 * k, k]), [650, 908, 1.4]];
  for (let i = 0; i < stops.length - 1; i++) {
    const [x1, y1] = stops[i], [x2, y2, k] = stops[i + 1], mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 86 * k - 18;
    for (let j = 1; j < 8; j++) { const u = j / 8, v = 1 - u; oval(c, v * v * x1 + 2 * u * v * mx + u * u * x2, v * v * y1 + 2 * u * v * my + u * u * y2, 3 + 2.3 * k, 3 + 2.3 * k, '#ff3fa4', 5); }
  }
  shadow(c, 744, 950, 190, 30);
  her(c, { ...Skier.POSES.pose, heading: 72, hip: 102, hipX: 0, lean: 0, head: 4, look: -.3, handLx: -60, handLy: -122, handRx: 60, handRy: -124, poles: 0, mouth: 'open', hairUp: 14 }, 738, 924, 610);
  for (const [x, y, d] of [[566, 968, -1], [930, 872, 1]]) put(c, x, y, 1, 0, () => shape(c, `M${-34} 8C${-52} -16 ${-20} -30 ${-6} -16C0 -40 34 -34 30 -12C52 -16 54 14 30 14Z`, '#ffffff', 7), d);
}

// ---- employee of the month ----
const gold = '#ffcf3f', goldDark = '#d99a1c';
function frame(c, x, y, w, h, a, f) { // a small crooked frame: f draws inside, centred on 0,0
  put(c, x, y, 1, a, () => {
    line(c, `M${-w * .3} ${-h / 2 - 10}L0 ${-h / 2 - 44}L${w * .3} ${-h / 2 - 10}`, INK, 6); oval(c, 0, -h / 2 - 44, 7, 7, '#c5cbe0', 5);
    shape(c, `M${-w / 2 - 14} ${-h / 2 - 14}h${w + 28}v${h + 28}h${-w - 28}Z`, '#4a2a1c', 12);
    const d = `M${-w / 2} ${-h / 2}h${w}v${h}h${-w}Z`; shape(c, d, '#9aa3bd', 9); c.save(); c.clip(new Path2D(d)); f(); c.restore(); line(c, d, INK, 8);
  });
}
const gloom = c => { for (const s of [-1, 1]) line(c, `M${s * 3} -206L${s * 19} -199`, INK, 5); line(c, 'M-12 -170q12 -10 24 0', INK, 4.5); };
function mates(c) {
  frame(c, 100, 250, 140, 180, -7, () => { put(c, 0, 224, 1.1, 0, () => { cast.person(c, { suit: '#ffffff', suit2: '#ffffff', pants: '#26264a', hair: '#1f1b2e', glove: '#f2b48c', mouth: 'flat', arms: [[-40, -80], [40, -80]] }); shape(c, 'M0 -163L-19 -173V-152ZM0 -163L19 -173V-152Z', '#ee1c36', 5); oval(c, 0, -175, 14, 7, '#f2b48c', 0); gloom(c); }); });
  frame(c, 104, 520, 144, 184, 6, () => { put(c, -12, 238, 1.12, 0, () => { cast.tuba(c, 0); oval(c, 0, -175, 14, 6, '#f2b48c', 0); for (const s of [-1, 1]) line(c, `M${s * 3} -207L${s * 19} -200`, INK, 5); oval(c, 0, -170, 6, 4, '#7a1230', 3); }); });
  frame(c, 898, 290, 148, 188, -6, () => {
    const k = 2.05, x = 0, y = 252;
    him(c, { mouth: 'shut', hatRot: -10, camY: -36, handLx: -26, handLy: -36, handRx: 26, handRy: -36 }, x, y, k);
    const ex = x + 8.5 * k, ey = y - 121 * k;
    oval(c, ex + 1, ey + 1, 19, 17, '#4a2a78', 0, -.3); oval(c, ex, ey + 2, 12, 10, '#8d5fb5', 0); line(c, `M${ex - 11} ${ey + 1}q11 8 22 -1`, INK, 6);
    for (const s of [-1, 1]) line(c, `M${x + s * 4} ${y - 103 * k + 8}q${s * 8} 2 ${s * 14} 10`, INK, 5);
  });
}
function portrait(c) {
  // planks
  c.fillStyle = '#9a5631'; c.fillRect(0, 0, 1000, 1000);
  for (let x = 0; x < 1000; x += 112) { if ((x / 112) % 2) { c.fillStyle = '#8c4c2a'; c.fillRect(x, 0, 112, 1000); } line(c, `M${x} 0V1000`, '#5f301a', 7); oval(c, x + 56, 180 + (x * 7) % 640, 11, 18, '#6b3720', 0); line(c, `M${x + 32} ${40 + (x * 3) % 500}v120`, '#b06a40', 6); }
  // string lights
  let d = 'M-10 18'; const lamp = x => 30 + Math.abs(Math.sin(x / 250 * Math.PI)) * 38;
  for (let x = 0; x <= 1010; x += 25) d += `L${x} ${lamp(x).toFixed(0)}`;
  line(c, d, INK, 6);
  for (let i = 0; i < 14; i++) { const x = 36 + i * 72, y = lamp(x) + 18, f = ['#ffe14d', '#ff3fa4', '#12c4c9', '#c6ff2e'][i % 4]; c.globalAlpha = .28; oval(c, x, y, 34, 34, f, 0); c.globalAlpha = 1; oval(c, x, y, 12, 16, f, 6); oval(c, x - 4, y - 5, 3, 4, '#fff', 0); }
  mates(c);
  // dartboard
  put(c, 898, 560, 1, 0, () => {
    oval(c, 0, 0, 84, 84, '#2b2a44', 12); oval(c, 0, 0, 62, 62, '#f4e9d6', 6);
    for (let i = 0; i < 12; i += 2) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 61, i * Math.PI / 6, (i + 1) * Math.PI / 6); c.fillStyle = '#c9303c'; c.fill(); }
    oval(c, 0, 0, 36, 36, null, 9); oval(c, 0, 0, 16, 16, '#2f8f5a', 6); oval(c, 0, 0, 6, 6, '#ee1c36', 3);
    for (const [x, y, a, f] of [[-10, -6, -50, '#12c4c9'], [64, 66, 130, '#ffe14d']]) put(c, x, y, 1, a, () => { line(c, 'M0 0V-46', INK, 11); line(c, 'M0 -2V-44', '#c5cbe0', 4); shape(c, 'M0 -36L-15 -52V-70L0 -58L15 -70V-52Z', f, 6); });
  });
  // shelf of mugs
  for (const x of [832, 952]) shape(c, `M${x} 776V826L${x + (x < 900 ? 34 : -34)} 776Z`, '#5f301a', 9);
  cast.mug(c, 838, 758, 1.7, 0); cast.mug(c, 896, 758, 1.45, 0); cast.mug(c, 952, 758, 1.7, 0);
  shape(c, 'M806 758H1020V782H806Z', '#e2a75a', 10);
  cast.barrel && put(c, 92, 962, 2.1, 0, () => cast.barrel(c)); cast.mug(c, 92, 832, 1.9, -5);
  // the big frame
  shadow(c, 510, 500, 330, 440);
  shape(c, 'M196 100Q196 82 214 82H786Q804 82 804 100V820Q804 838 786 838H214Q196 838 196 820Z', gold, 14);
  line(c, 'M222 108H778V812H222Z', goldDark, 16); line(c, 'M210 96H790V824H210Z', '#fff2a8', 6);
  const inside = 'M250 136H750V784H250Z';
  shape(c, inside, '#2b3f8f', 13);
  c.save(); c.clip(new Path2D(inside));
  for (let i = 0; i < 18; i++) put(c, 500, 400, 1, i * 20, () => flat(c, 'M0 0L-52 -620H52Z', '#3b57b5'));
  oval(c, 500, 390, 190, 220, '#5f7fe0', 0);
  flat(c, 'M250 700Q500 660 750 700V784H250Z', '#7a2e4a'); line(c, 'M250 700Q500 660 750 700', INK, 9);
  c.restore();
  // the portrait: all of her is in the picture, behind glass
  for (const [x, y, r] of [[300, 210, 26], [704, 300, 20], [306, 560, 16], [700, 610, 24]]) put(c, x, y, 1, 0, () => shape(c, `M0 ${-r}Q${r * .18} ${-r * .18} ${r} 0Q${r * .18} ${r * .18} 0 ${r}Q${-r * .18} ${r * .18} ${-r} 0Q${-r * .18} ${-r * .18} 0 ${-r}Z`, '#fff29a', 6));
  oval(c, 500, 750, 104, 15, '#1c123550', 0);
  her(c, { ...Skier.POSES.pose, gear: 0, heading: 0, hip: 108, hipX: 0, lean: -4, head: 5, look: .2, handLx: -30, handLy: -6, handRx: 62, handRy: -100, mouth: 'smile', hairX: 0, hairUp: 0 }, 500, 746, isHim() ? 505 : 530);
  c.save(); c.clip(new Path2D(inside)); flat(c, 'M250 136H750V160H276V784H250Z', '#1c123555'); // the frame throws a shadow on it
  for (const [x, w] of [[600, 74], [706, 26]]) flat(c, `M${x} 120H${x + w}L${x + w - 330} 800H${x - 330}Z`, '#ffffff2e'); c.restore();
  line(c, inside, INK, 11);
  // ornaments on the corners and the crown of the frame
  for (const [x, y] of [[223, 109], [777, 109], [223, 811], [777, 811]]) { for (let i = 0; i < 6; i++) put(c, x, y, 1, i * 60, () => oval(c, 0, -26, 16, 22, gold, 8)); oval(c, x, y, 21, 21, goldDark, 8); oval(c, x - 6, y - 7, 6, 6, '#fff2a8', 0); }
  shape(c, 'M424 98C398 52 448 50 462 78C466 32 534 32 538 78C552 50 602 52 576 98Z', gold, 10); oval(c, 500, 82, 16, 16, '#ee1c36', 7); oval(c, 495, 77, 5, 5, '#fff', 0);
  for (const s of [-1, 1]) for (const y of [300, 460, 620]) put(c, 500 + s * 277, y, 1, 0, () => { oval(c, 0, -24, 13, 24, gold, 7); oval(c, 0, 24, 13, 24, gold, 7); oval(c, 0, 0, 13, 13, goldDark, 7); });
  // brass plate
  c.save(); c.translate(44, 0);
  shape(c, 'M178 860Q178 850 190 850H722Q734 850 734 860V918Q734 928 722 928H190Q178 928 178 918Z', '#e8b64a', 12); line(c, 'M194 863H718', '#fff2a8', 6);
  for (const x of [198, 714]) oval(c, x, 892, 7, 7, '#b97a12', 4);
  c.textAlign = 'center'; c.fillStyle = INK; let size = 40; c.font = `${size}px "Lilita One",sans-serif`; c.fillText('EMPLOYEE OF THE MONTH', 456, 904, 470); c.textAlign = 'left'; c.restore();
}

export default [
  { id: 'table1', name: 'Mind the soup', hint: 'Something flew over lunch.', heads: ['Waiter! There is a skier over my soup', 'Table for one. No landing.'], draw: soup },
  { id: 'table2', name: 'Table for ten', hint: 'One table after another.', heads: ['So many tables. No reservation.', 'The waiter has handed in his apron'], draw: tables },
  { id: 'table3', name: 'Employee of the month', hint: 'Framed, on the wall of the bar.', heads: ['Never worked here. Best we have had.', 'Employee of the month. Again.'], draw: portrait }
];
