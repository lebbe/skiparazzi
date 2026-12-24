import Skier from '../skier.js';
import { INK, shape, flat, line, oval, put, limb } from '../art.js';
import { her } from '../sets.js';
import { isHim } from '../who.js';

const n = v => Math.round(v * 10) / 10;
const sky = (c, top, bottom, h = 800) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, 1000, 1000); };
const puff = (c, x, y, k, f = '#fff') => put(c, x, y, k, 0, () => flat(c, 'M-90 20C-124 18 -116 -24 -80 -18C-74 -54 -18 -60 -2 -30C18 -56 66 -44 66 -14C106 -22 122 20 84 20Z', f));

// A spruce with its foot at x,y: tiers from the bottom up, the right half in shade
function spruce(c, x, y, w, h, f = '#1f8a64', d = '#156a50', o = 10, tiers = 5, snow = 1) {
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers, b = y - h * t * .86, top = i === tiers - 1 ? y - h : y - h * (t + 1.7 / tiers) * .86, r = w * (1 - t * .72);
    shape(c, `M${n(x)} ${n(top)}Q${n(x + r * .35)} ${n(b - (b - top) * .35)} ${n(x + r)} ${n(b)}Q${n(x + r * .55)} ${n(b - r * .06)} ${n(x + r * .4)} ${n(b + r * .1)}Q${n(x + r * .2)} ${n(b - r * .08)} ${n(x)} ${n(b + r * .08)}Q${n(x - r * .2)} ${n(b - r * .08)} ${n(x - r * .4)} ${n(b + r * .1)}Q${n(x - r * .55)} ${n(b - r * .06)} ${n(x - r)} ${n(b)}Q${n(x - r * .35)} ${n(b - (b - top) * .35)} ${n(x)} ${n(top)}Z`, f, o);
    flat(c, `M${n(x)} ${n(top)}Q${n(x + r * .35)} ${n(b - (b - top) * .35)} ${n(x + r)} ${n(b)}Q${n(x + r * .55)} ${n(b - r * .06)} ${n(x + r * .4)} ${n(b + r * .1)}Q${n(x + r * .2)} ${n(b - r * .08)} ${n(x)} ${n(b + r * .08)}Z`, d);
    if (snow && i % 2 === 0) line(c, `M${n(x - r * .82)} ${n(b - r * .08)}Q${n(x - r * .5)} ${n(b - r * .24)} ${n(x - r * .3)} ${n(b - r * .5)}`, '#eef8ff', Math.max(5, r * .1));
  }
}

// ---- tree1: the squirrel on the top of the tallest spruce ----
function squirrel(c, x, y, paw) { // its feet at x,y, facing left; paw = where her mitten is
  const F = '#e8782c', D = '#b8531a', W = '#ffe9c4';
  // the tail: a great question mark of fur
  shape(c, 'M30 -20C120 10 196 -50 188 -140C184 -190 148 -206 158 -250C166 -286 206 -284 214 -262C236 -330 150 -372 96 -330C46 -292 52 -232 82 -190C112 -148 110 -90 40 -84Z'.replace(/(-?\d+) (-?\d+)/g, (m, a, b) => `${x + +a * .95} ${y + +b}`), F, 13);
  put(c, x, y, 1, 0, () => {
    flat(c, 'M110 -20C176 -50 192 -110 176 -156C160 -110 130 -76 70 -62Z', D);
    line(c, 'M96 -68C150 -100 144 -150 122 -190C90 -240 92 -300 150 -318', '#ffb45e', 20);
    // body
    shape(c, 'M-62 -20C-80 -90 -52 -160 4 -160C62 -160 84 -80 62 -20C40 6 -36 6 -62 -20Z', F, 12);
    flat(c, 'M-44 -24C-60 -80 -40 -132 -4 -134C26 -120 34 -60 18 -18Q-14 -8 -44 -24Z', W);
    for (const s of [-44, 36]) { oval(c, s, -6, 36, 17, F, 11); line(c, `M${s - 20} -2v10M${s - 6} 0v11`, INK, 5); }
    // the free arm, waving with joy
    limb(c, [[40, -110], [86, -112], [96, -148]], F, 26, 11); oval(c, 98, -156, 17, 17, W, 8);
    // head
    for (const [dx, a] of [[-42, -.45], [34, .4]]) { shape(c, `M${dx - 24} -228Q${dx - 16 + a * 40} -292 ${dx + a * 50} -298Q${dx + 18 + a * 30} -272 ${dx + 24} -226Z`, F, 11); flat(c, `M${dx - 8} -236Q${dx + a * 30} -272 ${dx + a * 40} -276Q${dx + 10 + a * 20} -256 ${dx + 10} -234Z`, '#ff9ac4'); line(c, `M${dx + a * 50} -296q${a * 14} -12 ${a * 28} -10`, INK, 8); }
    shape(c, 'M-82 -168C-84 -222 -48 -250 -2 -250C50 -250 80 -218 76 -176C86 -166 74 -154 66 -152C44 -120 -40 -116 -66 -146C-80 -150 -90 -160 -82 -168Z', F, 12);
    flat(c, 'M-76 -164C-70 -184 -40 -180 -20 -166C0 -180 36 -180 40 -158C20 -126 -48 -126 -76 -164Z', W);
    for (const s of [-44, 14]) { oval(c, s, -200, 19, 23, '#fff', 8); oval(c, s - 6, -198, 11, 15, INK, 0); oval(c, s - 10, -205, 5, 5, '#fff', 0); }
    shape(c, 'M-52 -152Q-26 -144 2 -154Q-4 -118 -26 -118Q-46 -120 -52 -152Z', '#7a1230', 8);
    shape(c, 'M-40 -149h13v14h-13zM-27 -150h13v14h-13z', '#fff', 4); oval(c, -28, -131, 13, 6, '#ff6f86', 0);
    oval(c, -28, -164, 13, 10, '#5b2a18', 0); oval(c, -32, -167, 4, 3, '#fff', 0);
    oval(c, 40, -162, 13, 8, '#ff9a7a', 0); line(c, 'M46 -156l42 -4M46 -146l38 10', INK, 3.5);
  });
  // the high-five arm reaches all the way to the mitten
  const sx = x - 46, sy = y - 92, px = paw[0] + 40, py = paw[1] + 4;
  limb(c, [[sx, sy], [(sx + px) / 2 - 16, (sy + py) / 2 + 24], [px, py]], F, 38, 13);
  oval(c, px - 4, py, 24, 29, W, 10, .2); for (const [dx, dy] of [[-8, -27], [10, -28], [23, -18]]) oval(c, px + dx, py + dy, 9, 11, W, 7); oval(c, px - 2, py + 3, 9, 11, '#ff9ac4', 0);
}
function tree1(c) {
  sky(c, '#3f9fe8', '#d8f4ff', 720);
  oval(c, 105, 115, 92, 92, '#fff2a855', 0); oval(c, 105, 115, 62, 62, '#ffe14d', 0);
  puff(c, 830, 110, .8); puff(c, 140, 400, 1); puff(c, 920, 500, .7);
  // far peaks
  shape(c, 'M-40 700L90 545L170 610L300 480L430 640L540 570L660 660L800 500L910 610L1040 540V900H-40Z', '#9db8ee', 8);
  flat(c, 'M300 480L356 548L320 540L296 564L272 530L248 537ZM800 500L852 552L822 548L800 566L776 530ZM90 545L126 577L100 572L84 588L66 574Z', '#fff');
  // the valley, a long way down
  shape(c, 'M-40 690Q180 640 420 700T1040 660V1040H-40Z', '#cfe6ff', 8);
  flat(c, 'M-40 750Q200 700 470 765T1040 730V1040H-40Z', '#a9d6c4');
  line(c, 'M560 705C470 730 640 750 500 785S300 820 420 880', '#57b4e8', 24);
  for (const [x, y, f] of [[100, 742, '#ee1c36'], [138, 752, '#ffb52e'], [170, 738, '#ee1c36'], [640, 752, '#7a35e0']]) { shape(c, `M${x - 13} ${y}v-13l13 -12l13 12v13Z`, f, 5); }
  for (let i = 0; i < 26; i++) { const x = (i * 137 + 40) % 1000, y = 778 + (i * 53) % 60; flat(c, `M${x} ${y - 30}L${x + 11} ${y}H${x - 11}Z`, '#4c9c88'); }
  puff(c, 340, 690, 1.1, '#ffffffcc'); puff(c, 720, 640, .8, '#ffffffcc');
  // treetops seen from the side
  for (const [x, y, w, h] of [[40, 1100, 110, 300], [200, 1090, 90, 230], [520, 1100, 100, 240], [660, 1130, 120, 290], [960, 1100, 120, 330]]) spruce(c, x, y, w, h, '#2f9c78', '#22785c', 9);
  for (const [x, y, w, h] of [[120, 1180, 130, 290], [330, 1140, 120, 250], [450, 1190, 110, 260]]) spruce(c, x, y, w, h, '#1f8a64', '#156a50', 11);
  // the tallest of them all
  const sx = 752, top = 545;
  spruce(c, sx, 1180, 175, 1180 - top, '#1f8a64', '#146049', 12, 7);
  // speed lines behind the jump
  for (const [x, y, l] of [[40, 250, 110], [70, 320, 70], [50, 560, 100], [110, 620, 60]]) line(c, `M${x} ${y + l * .5}L${x + l} ${y}`, '#fff', 11);
  const h = 570, k = h / 237, fx = 360, fy = 745, hand = [80, -100];
  const paw = [fx + hand[0] * k, fy - (112 - hand[1]) * k];
  squirrel(c, sx + 4, top + 12, [paw[0] + (isHim() ? 6 : 12), paw[1] - 4]); // behind the star, who may leap past it
  her(c, { ...Skier.POSES.jump, poles: 0, handRx: hand[0], handRy: hand[1], handLx: -76, handLy: -74, skiL: -10, skiR: 10, stance: 22, hairUp: 48, look: .6, head: 4, mouth: 'open' }, fx, fy, h);
  // the slap
  const [px, py] = [paw[0] + 14, paw[1] - 2];
  for (const [a, r1, r2] of [[-118, 52, 100], [-90, 58, 120], [-62, 52, 100], [70, 56, 94], [104, 54, 98]]) { const t = a * Math.PI / 180, d = `M${n(px + Math.cos(t) * r1)} ${n(py + Math.sin(t) * r1)}L${n(px + Math.cos(t) * r2)} ${n(py + Math.sin(t) * r2)}`; line(c, d, INK, 24); line(c, d, '#ffe14d', 11); }
}

// ---- tree2: tenants ----
const neck = (x, y, h, hip) => [x, y - (hip + (isHim() ? 84 : 76)) * h / 237]; // where the head turns, for a straight back
const egg = (c, x, y, k, a) => put(c, x, y, k, a, () => { shape(c, 'M0 -44C22 -44 33 -12 33 6C33 30 18 40 0 40C-18 40 -33 30 -33 6C-33 -12 -22 -44 0 -44Z', '#c9f2ec', 9); flat(c, 'M20 -26C34 -4 36 30 4 38C22 22 26 0 20 -26Z', '#96d4d0'); for (const [dx, dy, r] of [[-12, -10, 5], [9, 4, 6], [-6, 20, 4], [8, -24, 3.5], [-20, 8, 3]]) oval(c, dx, dy, r, r * .8, '#7a5238', 0); line(c, 'M-20 -8Q-17 -26 -6 -34', '#fff', 6); });
const feather = (c, x, y, k, a, f) => put(c, x, y, k, a, () => { shape(c, 'M0 -62C20 -54 26 -30 21 -14L9 -12L22 -2C22 14 14 28 4 34C-8 28 -18 14 -20 0L-8 -4L-21 -14C-22 -36 -14 -54 0 -62Z', f, 7); flat(c, 'M0 -56C16 -48 20 -30 17 -18L6 -14L17 -1C16 12 10 24 3 29Z', '#ffffff55'); line(c, 'M-2 -48Q6 0 2 56', '#fff', 6); line(c, 'M2 34L0 56', INK, 5); });
const twig = (c, x, y, k, a) => put(c, x, y, k, a, () => { line(c, 'M-60 0H60', INK, 15); line(c, 'M-60 0H60', '#8a5236', 7); for (let i = -40; i <= 44; i += 17) for (const s of [-1, 1]) { line(c, `M${i} 0l18 ${s * 24}`, '#156a50', 9); } });
function mother(c, x, y) { // sits in the nest and looks at you
  const F = '#3f86d8', D = '#2b62ad';
  put(c, x, y, 1, 0, () => {
    shape(c, 'M56 -20C98 -34 124 -66 132 -86C140 -62 134 -46 120 -36C140 -36 148 -30 152 -24C124 4 90 18 56 16Z', D, 10);
    shape(c, 'M-76 -4C-92 -60 -66 -84 -62 -104C-60 -156 -30 -176 0 -176C34 -176 62 -154 62 -104C68 -82 92 -58 76 -4C50 34 -50 34 -76 -4Z', F, 12);
    flat(c, 'M-52 -6C-60 -52 -34 -74 0 -74C34 -74 60 -52 52 -6C26 16 -26 16 -52 -6Z', '#ff9a4a');
    for (const s of [-1, 1]) { shape(c, `M${s * 60} -70C${s * 98} -54 ${s * 96} -6 ${s * 56} 12C${s * 70} -16 ${s * 66} -46 ${s * 60} -70Z`, D, 9); }
    line(c, 'M-4 -174C-14 -200 -30 -202 -38 -196M2 -176C2 -200 14 -212 26 -208', INK, 9);
    for (const s of [-1, 1]) { oval(c, s * 27, -120, 23, 24, '#fff', 8); oval(c, s * 25, -116, 11, 13, INK, 0); oval(c, s * 25 - 4, -121, 4.5, 4.5, '#fff', 0); shape(c, `M${s * 27 - 23} -124C${s * 27 - 20} -150 ${s * 27 + 20} -150 ${s * 27 + 23} -124Q${s * 27} -130 ${s * 27 - 23} -124Z`, F, 6); oval(c, s * 44, -94, 11, 7, '#ff7a9c', 0); }
    shape(c, 'M-19 -98Q0 -108 19 -98Q10 -74 0 -70Q-10 -74 -19 -98Z', '#ffc21f', 8); line(c, 'M-12 -94Q0 -88 12 -94', INK, 4);
  });
}
function nest(c, x, y) { // bottom of the bowl at x,y
  put(c, x, y, 1, 0, () => {
    shape(c, 'M-150 -76C-150 -116 150 -116 150 -76C150 -28 90 4 0 2C-90 4 -150 -28 -150 -76Z', '#a8682f', 12);
    oval(c, 0, -80, 130, 27, '#5b3522', 0);
  });
  mother(c, x, y - 72);
  egg(c, x - 92, y - 84, .9, -18); egg(c, x + 90, y - 86, .92, 16); egg(c, x + 58, y - 70, .74, 4);
  put(c, x, y, 1, 0, () => { // the front of the nest, woven
    shape(c, 'M-152 -76C-120 -46 -60 -40 0 -42C60 -40 120 -46 152 -76C156 -28 92 6 0 4C-92 6 -156 -28 -152 -76Z', '#b9763a', 11);
    for (const [d, f] of [['M-140 -56Q-60 -6 50 -30', '#e2a75a'], ['M-112 -22Q10 -62 136 -52', '#8a5236'], ['M-70 -44Q30 4 120 -30', '#e2a75a'], ['M-130 -40Q-90 -40 -30 -8', '#8a5236'], ['M-20 -8Q50 -30 100 -10', '#8a5236']]) { line(c, d, INK, 13); line(c, d, f, 6); }
    for (const d of ['M-144 -68l-42 -18', 'M-128 -34l-36 12', 'M140 -64l46 -22', 'M132 -30l34 14', 'M-108 -66l-24 -34', 'M128 -72l14 -28']) { line(c, d, INK, 14); line(c, d, '#b9763a', 6); }
  });
  twig(c, x - 132, y - 46, .62, 206); twig(c, x + 130, y - 38, .58, -18);
}
function tree2(c) {
  sky(c, '#74c8ff', '#e8f8ff', 700); puff(c, 150, 170, 1); puff(c, 850, 330, .75);
  shape(c, 'M-40 640L150 420L290 560L470 380L660 600L850 430L1040 590V900H-40Z', '#b9d4f7', 10);
  flat(c, 'M150 420L212 492L174 484L150 508L122 480L98 480ZM470 380L540 460L502 452L476 478L446 450L408 444ZM850 430L910 481L876 478L856 498L830 470L802 480Z', '#fff');
  for (const [x, y, w, hh] of [[40, 750, 70, 210], [120, 770, 55, 150], [690, 760, 55, 160], [965, 740, 80, 240]]) spruce(c, x, y, w, hh, '#4aa592', '#368a7a', 8, 4);
  // the treetop that used to have a nest
  c.save(); c.translate(-32, 0);
  spruce(c, 825, 880, 130, 360, '#1f8a64', '#156a50', 11, 4);
  shape(c, 'M780 640C778 560 786 470 846 432C900 398 968 430 978 510L990 566L958 544L944 576L930 536L902 552C918 512 906 484 882 488C862 494 868 540 874 640Q850 622 828 644Q806 622 780 640Z', '#1f8a64', 11);
  flat(c, 'M852 438C916 410 962 450 970 514L982 554L958 534L946 560C948 488 918 444 852 438ZM874 640Q860 626 842 632C850 560 852 510 882 488C862 494 868 540 874 640Z', '#156a50');
  line(c, 'M796 610C796 528 806 470 846 446', '#eef8ff', 11); line(c, 'M864 433Q900 425 926 444', '#eef8ff', 11);
  line(c, 'M786 436q-16 -18 -4 -40M812 420q-6 -18 6 -34', INK, 8);
  c.restore();
  shape(c, 'M-40 800Q220 740 500 800T1040 790V1040H-40Z', '#f7fbff', 12);
  flat(c, 'M-40 910Q300 860 620 930T1040 900V1040H-40Z', '#dfe9ff');
  const h = 590, x = 470, y = 950, hip = 108;
  oval(c, x, y + 4, 150, 24, '#b9c8ee', 0);
  her(c, { ...Skier.POSES.glide, gear: 0, hat: 0, hip, stance: 22, handLx: -30, handLy: -10, handRx: 30, handRy: -10, mouth: 'smile', hairUp: 4 }, x, y, h);
  const [nx, ny] = neck(x, y, h, hip);
  nest(c, nx, ny - 53 * h / 237);
  feather(c, 195, 300, 1, -34, '#3f86d8'); feather(c, 755, 215, .8, 48, '#ff9a4a'); feather(c, 190, 590, .7, 68, '#3f86d8'); feather(c, 720, 900, .75, 100, '#3f86d8');
  twig(c, 165, 900, 1, -14); twig(c, 270, 955, .7, 20); twig(c, 690, 965, .65, -30);
}

// ---- tree3: the forest has chosen ----
function subject(c, x, y, k, flip, lift, f = '#1f8a64', d = '#156a50') { // a spruce bowing to the right; lift: takes its snow cap off
  put(c, x, y, k, 0, () => {
    oval(c, 0, 2, 100, 17, '#c99a4a55', 0);
    shape(c, 'M-18 6V-40H20V6Z', '#8a5236', 10);
    shape(c, 'M-104 -28Q-58 -66 -46 -122H62Q66 -66 108 -30Q76 -38 62 -18Q34 -40 4 -20Q-26 -42 -52 -18Q-72 -40 -104 -28Z', f, 11);
    // the top folds over towards the throne
    shape(c, 'M-72 -100Q-40 -130 -30 -186C-8 -262 70 -300 136 -262C164 -244 174 -212 168 -180C152 -200 136 -210 118 -208C92 -206 76 -184 70 -160Q62 -122 88 -98Q58 -108 44 -90Q22 -110 -2 -92Q-22 -112 -42 -90Q-52 -106 -72 -100Z', f, 11);
    flat(c, 'M36 -276C90 -292 160 -250 164 -190C148 -206 134 -214 118 -212C130 -240 96 -262 36 -276ZM70 -160Q62 -122 84 -102Q58 -110 46 -94Q56 -124 70 -160ZM62 -108Q70 -66 100 -36Q76 -40 62 -24Q44 -34 30 -32Q54 -62 62 -108Z', d);
    for (const s of [6, 54]) line(c, `M${s - 15} -160q15 15 30 0`, INK, 7);
    oval(c, -12, -134, 13, 8, '#ff9a7a', 0); oval(c, 70, -136, 10, 7, '#ff9a7a', 0); line(c, 'M14 -134q16 14 32 0', INK, 7);
    const cap = 'M-30 16C-34 -20 -14 -36 4 -36C24 -36 40 -18 38 16Q24 6 14 20Q0 6 -12 20Q-18 8 -30 16Z';
    if (lift) { limb(c, [[-36, -130], [-96, -172], [-80, -226]], f, 20, 11); put(c, -78, -252, 1.15, -24, () => shape(c, cap, '#fff', 10)); oval(c, -80, -228, 15, 15, d, 9); line(c, 'M-132 -240q-6 -18 4 -32M-122 -280q6 -12 18 -16', INK, 7); }
    else put(c, 68, -274, 1.25, 12, () => shape(c, cap, '#fff', 9));
  }, flip);
}
const cone = (c, x, y, k, a = 0) => put(c, x, y, k, a, () => { shape(c, 'M0 -46C16 -36 24 -10 22 8C20 28 10 34 0 34C-10 34 -20 28 -22 8C-24 -10 -16 -36 0 -46Z', '#a8682f', 9); for (const [u, v] of [[0, -26], [-10, -10], [10, -10], [0, 6], [-13, 14], [13, 14], [0, 24]]) line(c, `M${u - 8} ${v - 5}Q${u} ${v + 7} ${u + 8} ${v - 5}`, '#5b3522', 4.5); line(c, 'M-12 -12Q-10 -28 -2 -34', '#e2a75a', 5); });
const needle = (c, x, y, len, w, a, f) => put(c, x, y, 1, a, () => { let d = 'M0 0'; for (let i = 1; i <= 4; i++) d += `L${n(w * (1 - i * .16))} ${n(len * i / 4.6)}L${n(w * (.55 - i * .1))} ${n(len * i / 4.6 - 4)}`; d += `L0 ${len}`; for (let i = 4; i >= 1; i--) d += `L${n(-w * (.55 - i * .1))} ${n(len * i / 4.6 - 4)}L${n(-w * (1 - i * .16))} ${n(len * i / 4.6)}`; shape(c, d + 'Z', f, 9); line(c, `M0 8V${len * .8}`, '#0f4a38', 5); });
function tree3(c) {
  sky(c, '#ff9a5a', '#fff2b0', 760);
  oval(c, 500, 380, 400, 400, '#ffe37a88', 0); oval(c, 500, 380, 280, 280, '#fff2a8aa', 0);
  c.globalAlpha = .45; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, p = d => `${n(500 + Math.cos(a + d) * 900)} ${n(380 + Math.sin(a + d) * 900)}`; flat(c, `M500 380L${p(0)}L${p(.17)}Z`, '#fff8d0'); } c.globalAlpha = 1;
  for (let x = 20, i = 0; x < 1040; x += 66, i++) spruce(c, x, 735 + (i % 3) * 14, 46, 110 + (i * 37) % 70, '#c9963f', '#b07f30', 0, 3, 0);
  shape(c, 'M-40 710Q220 660 500 710T1040 700V1040H-40Z', '#fff3d6', 11);
  flat(c, 'M-40 860Q200 800 420 880T1040 850V1040H-40Z', '#f2ddc0');
  // the court, far to near: every face in view
  shape(c, 'M-40 590Q90 545 190 640T330 740L-40 760ZM1040 590Q910 545 810 640T670 740L1040 760Z', '#fff3d6', 10);
  subject(c, 76, 600, .76, 1, 1, '#3aa882', '#2a8a69'); subject(c, 924, 600, .76, -1, 0, '#3aa882', '#2a8a69');
  subject(c, 224, 778, .86, 1, 0, '#2f9c78', '#22785c'); subject(c, 776, 778, .86, -1, 1, '#2f9c78', '#22785c');
  subject(c, 122, 994, 1, 1, 1); subject(c, 878, 994, 1, -1, 0);
  const h = 590, x = 500, y = 852, hip = 104, k = h / 237, him = isHim();
  const [nx, ny] = neck(x, y, h, hip), sh = ny + (him ? 26 : 16) * k, wide = him ? 1.16 : 1;
  // the cape of spruce boughs, hanging from the shoulders
  put(c, x, sh, 1, 0, () => {
    const w = (him ? 118 : 88), hem = 'L186 262L142 250L130 292L88 268L58 304L22 274L-12 306L-46 274L-84 300L-108 264L-150 286L-154 248L-192 258';
    shape(c, `M${-w} -6Q${-w * .5} -46 0 -30Q${w * .5} -46 ${w} -6C${w + 50} 70 150 170 204 226${hem}L-204 226C-150 170 ${-w - 50} 70 ${-w} -6Z`, '#1f8a64', 13);
    for (const [v, half, f] of [[48, 116, '#2f9c78'], [126, 142, '#156a50'], [200, 170, '#2f9c78']]) for (let u = -half; u <= half; u += 46) { const s = u / half; put(c, u, v + Math.abs(s) * 6, 1, -s * 24, () => shape(c, 'M-25 -20Q0 -8 25 -20L18 6L10 2L0 34L-10 2L-18 6Z', f, 7)); }
    for (const s of [-1, 1]) { shape(c, `M${s * (w - 34)} -20Q${s * (w + 16)} -38 ${s * (w + 46)} 26L${s * (w + 18)} 18L${s * (w + 14)} 46L${s * (w - 8)} 20L${s * (w - 26)} 34Z`, '#2fae7e', 10); line(c, `M${s * (w - 14)} -18Q${s * (w + 14)} -18 ${s * (w + 30)} 10`, '#eef8ff', 9); }
  });
  // the stump throne, with snow on it
  shape(c, `M290 ${y}C300 900 296 940 236 990Q290 980 312 1004Q350 970 392 1000Q500 975 610 1002Q650 970 690 1004Q712 976 764 990C704 940 700 900 710 ${y}Z`, '#a8682f', 13);
  flat(c, `M640 ${y + 30}C644 920 660 960 736 986Q712 976 690 996Q660 966 630 982C650 950 640 900 640 ${y + 30}Z`, '#7d4722');
  for (const d of ['M340 885q10 50 -10 95', 'M420 895q-6 40 4 80', 'M560 898q10 40 -2 78', 'M640 890q-6 40 14 70']) line(c, d, '#5b3522', 9);
  oval(c, 500, y, 212, 46, '#e8b56a', 13); for (const r of [150, 96, 44]) { c.beginPath(); c.ellipse(500, y, r, r * .2, 0, 0, 7); c.lineWidth = 6; c.strokeStyle = '#b9763a'; c.stroke(); }
  shape(c, `M290 ${y - 4}Q300 ${y + 46} 334 ${y + 30}Q352 ${y + 70} 372 ${y + 40}Q400 ${y + 56} 416 ${y + 40}Q380 ${y + 20} 290 ${y - 4}Z`, '#fff', 9);
  oval(c, x, y, 120, 16, '#c99a6a88', 0);
  // the sceptre: a little spruce, its trunk in the mitten
  const hx = 66, hy = -46, mx = x + hx * k, my = y - (hip - hy) * k;
  line(c, `M${mx} ${my + 100}V${my - 70}`, INK, 34); line(c, `M${mx} ${my + 100}V${my - 70}`, '#a8682f', 17); oval(c, mx, my + 108, 17, 17, '#ffd23c', 9);
  spruce(c, mx, my - 48, 66, 190, '#2fae7e', '#1f8a64', 10, 4); oval(c, mx, my - 244, 15, 15, '#ffd23c', 8);
  her(c, { ...Skier.POSES.glide, gear: 0, hat: 0, hip, stance: 20, handLx: -34, handLy: -8, handRx: hx, handRy: hy, mouth: 'smile', hairUp: 2 }, x, y, h);
  // the cord from shoulder to shoulder, and its cone clasp
  const cy = ny + (him ? 10 : 12) * k;
  for (const s of [-1, 1]) { const d = `M${x + s * (him ? 90 : 55)} ${sh - (him ? 6 : 0)}Q${x + s * 26} ${cy + 6} ${x} ${cy}`; line(c, d, INK, 16); line(c, d, '#ffd23c', 7); }
  oval(c, x, cy, 19, 19, '#ffd23c', 8); cone(c, x, cy + 1, .33);
  // the crown
  put(c, x, ny - 55 * k, 1, 0, () => {
    for (const [u, v, s, a] of [[-88, -36, .9, -28], [88, -36, .9, 28], [-46, -62, 1.08, -12], [46, -62, 1.08, 12], [0, -80, 1.3, 0]]) cone(c, u, v, s, a);
    for (const [u, a] of [[-68, -20], [-24, -6], [24, 6], [68, 20]]) put(c, u, -20, 1, a, () => shape(c, 'M-12 4L-15 -22L-4 -16L0 -48L4 -16L15 -22L12 4Z', '#2fae7e', 8));
    shape(c, 'M-106 -30Q0 2 106 -30L100 4Q0 36 -100 4Z', '#8a5236', 11);
    for (const [d, f] of [['M-100 -20Q-30 24 40 2', '#e2a75a'], ['M-60 14Q20 -4 100 -20', '#5b3522']]) line(c, d, f, 8);
    for (const u of [-58, 0, 58]) oval(c, u, 12 - Math.abs(u) * .12, 11, 11, '#ee1c36', 6);
  });
}

export default [
  { id: 'tree1', name: "Bird's-eye view", hint: 'High five at eleven metres.', heads: ['High five at eleven metres', 'The squirrel saw everything'], draw: tree1 },
  { id: 'tree2', name: 'Nest egg', hint: 'New hat. Someone lives in it.', heads: ['New hat. Three eggs.', 'The tenants refuse to move out'], draw: tree2 },
  { id: 'tree3', name: 'Crown of cones', hint: 'The whole forest bowed.', heads: ['The forest has chosen', 'All trees, please rise'], draw: tree3 }
];
