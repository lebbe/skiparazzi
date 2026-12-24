import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, R, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope } from '../sets.js';
import { isHim } from '../who.js';

const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123526', 0);
// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)
function hand(pose, side, x, y, h) {
  const p = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = p.lean * R, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = p.hipX + (side < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (side < 0 ? p.handLy : p.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * q) * h / 237, y + (y0 + dy * q) * h / 237];
}
const firs = (c, list) => { for (const [x, y, k] of list) put(c, x, y, k, 0, () => {
  shape(c, 'M-11 4V-30H11V4Z', '#8a5236', 8); shape(c, 'M0 -230L42 -160H24L62 -96H40L76 -22Q0 0 -76 -22L-40 -96H-62L-24 -160H-42Z', '#2f8f5a', 11);
  flat(c, 'M0 -230L42 -160H24L62 -96H40L76 -22Q48 -15 22 -13Q30 -130 0 -230Z', '#1f6e47'); flat(c, 'M0 -230L24 -188Q10 -196 0 -186Q-10 -196 -24 -188Z', '#ffffff');
}); };
const drop = (c, x, y, k = 1, a = 0, f = '#7fd8ff') => put(c, x, y, k, a, () => shape(c, 'M0 -18C8 -4 13 3 9 10C4 17 -6 16 -9 9C-12 2 -7 -5 0 -18Z', f, 6));

// ---- duck face ----
// Head and shoulders, very close to the lens. 0,0 is the middle of the face.
function diva(c, i, x, y, k, a) {
  const s = cast.STARLETS[i], skin = ['#f2b48c', '#f7cba8'][i], hair = [s.hair, '#e2683a'][i], lip = ['#e4174f', '#ff3fa4'][i], fur = ['#ffffff', '#ffe14d'][i];
  put(c, x, y, k, a, () => {
    // long hair behind, then the puffy jacket
    shape(c, 'M-112 -40C-134 -168 134 -168 112 -40C128 40 168 90 138 190C100 210 60 180 62 120L-62 120C-60 180 -100 210 -138 190C-168 90 -128 40 -112 -40Z', hair, 13);
    shape(c, 'M-205 560C-215 300 -180 170 -90 138Q0 118 90 138C180 170 215 300 205 560Z', s.suit, 14);
    flat(c, 'M-192 290L-90 232L0 296L90 232L192 290L198 340L90 284L0 348L-90 284L-198 340Z', s.suit2);
    line(c, 'M0 190V540', INK, 8); for (const q of [-1, 1]) line(c, `M${q * 120} 190q${q * 26} 50 ${q * 24} 110`, '#1c123533', 16);
    shape(c, 'M-32 60H32V140Q0 164 -32 140Z', skin, 10);
    // fur collar
    shape(c, 'M-112 140C-120 100 -70 100 -54 128C-30 108 -8 150 0 156C8 150 30 108 54 128C70 100 120 100 112 140C140 160 100 200 70 182C54 212 14 206 0 186C-14 206 -54 212 -70 182C-100 200 -140 160 -112 140Z', fur, 11);
    shape(c, 'M-94 -28C-98 -130 98 -130 94 -28C94 40 56 108 0 108C-56 108 -94 40 -94 -28Z', skin, 12);
    // fringe
    shape(c, i ? 'M-98 -20C-112 -140 112 -140 98 -20C80 -76 40 -92 -6 -90C-20 -60 -70 -50 -98 -20Z' : 'M-98 -20C-112 -140 112 -140 98 -20C70 -50 20 -60 6 -90C-40 -92 -80 -76 -98 -20Z', hair, 11);
    // headband with fur earmuffs
    line(c, 'M-112 -30C-122 -166 122 -166 112 -30', INK, 34); line(c, 'M-112 -30C-122 -166 122 -166 112 -30', s.shades, 18);
    for (const q of [-1, 1]) { oval(c, q * 108, -6, 32, 42, fur, 12); oval(c, q * 114, -12, 12, 18, '#1c12351c', 0); }
    // lashes shut, brows high
    for (const q of [-1, 1]) {
      line(c, `M${q * 18} -52Q${q * 46} -72 ${q * 72} -54`, '#4a2536', 9);
      line(c, `M${q * 20} -20Q${q * 44} -4 ${q * 68} -22`, INK, 9);
      line(c, `M${q * 66} -20l${q * 17} -2M${q * 57} -13l${q * 13} 9M${q * 43} -10l${q * 4} 14`, INK, 7);
      oval(c, q * 62, 24, 20, 13, '#ff5a6e66', 0);
      line(c, `M${q * 82} 26Q${q * 60} 46 ${q * 56} 66`, '#1c123533', 7);
    }
    oval(c, 0, 8, 13, 11, '#e07a62', 0);
    // the pout
    shape(c, 'M-40 56C-40 34 -18 24 0 38C18 24 40 34 40 56C40 82 20 96 0 96C-20 96 -40 82 -40 56Z', lip, 11);
    line(c, 'M-18 58Q-8 66 0 58Q8 66 18 58', INK, 7); line(c, 'M-24 44q8 -8 16 -4M-10 82q10 5 20 0', '#ffffffaa', 6);
  });
}
function duck(c, x, y, k) {
  put(c, x, y, k, 8, () => {
    shape(c, 'M-62 10C-90 -10 -86 -44 -62 -34C-40 -52 40 -50 56 -10C70 30 40 62 -6 62C-44 62 -66 42 -62 10Z', '#ffd84a', 11);
    oval(c, 8, -62, 48, 46, '#ffe35c', 11);
    line(c, 'M-4 -106q4 -22 22 -18M2 -106q-10 -16 -22 -10', INK, 6);
    for (const s of [-1, 1]) { line(c, `M${8 + s * 8} -76q${s * 12} 10 ${s * 24} -1`, INK, 6); line(c, `M${8 + s * 30} -76l${s * 8} -3`, INK, 4); }
    shape(c, 'M-14 -54C-20 -74 0 -72 10 -62C20 -72 40 -74 34 -54C44 -34 22 -24 10 -34C-2 -24 -24 -34 -14 -54Z', '#ff8c2b', 8); line(c, 'M-6 -52Q10 -44 26 -52', INK, 5);
    // a wing making the V
    for (const [dx, dy] of [[-14, -48], [12, -52]]) limb(c, [[50, 14], [62 + dx, 6 + dy]], '#ffd84a', 16, 10); oval(c, 52, 16, 22, 20, '#ffd84a', 9);
  });
}
function duckface(c) {
  c.textAlign = 'center';
  slope(c, 0);
  firs(c, [[70, 800, 1], [930, 790, 1.1], [870, 760, .75]]);
  for (const [x, y, k] of [[300, 180, .8], [720, 210, .6]]) put(c, x, y, k, 0, () => shape(c, 'M-90 20C-130 20 -120 -30 -76 -24C-70 -70 10 -74 22 -34C60 -60 110 -20 84 0C124 2 110 30 84 26Q0 34 -90 20Z', '#ffffff', 9));
  diva(c, 0, 182, 442, 1.16, 9);
  diva(c, 1, 820, 420, 1.16, -9);
  // one of them holds the phone: an arm straight past the lens
  limb(c, [[905, 655], [975, 800], [1060, 900]], cast.STARLETS[1].suit, 82, 18);
  const pose = { gear: 0, heading: 0, lean: -3, hipX: 2, head: 9, look: -.2, mouth: 'oh', handLx: -52, handLy: -14, handRx: 58, handRy: -86, hairUp: 4, hairX: -6 };
  her(c, pose, 492, 1140, 820);
  const [hx, hy] = hand(pose, 1, 492, 1140, 820);
  for (const [dx, dy] of [[-30, -82], [30, -84]]) { limb(c, [[hx + dx * .25, hy - 14], [hx + dx, hy + dy]], '#ee1c36', 28, 13); line(c, `M${hx + dx * .8 - 6} ${hy + dy * .8}l3 -12`, '#ff8d92', 6); }
  oval(c, hx, hy, 32, 30, '#ee1c36', 10); limb(c, [[hx - 24, hy + 8], [hx + 6, hy - 4]], '#ee1c36', 17, 9); line(c, `M${hx + 4} ${hy + 14}q10 -2 16 -10`, '#ff8d92', 6);
  // the phone round it all
  c.beginPath(); c.rect(-20, -20, 1040, 1040); c.roundRect(34, 34, 932, 846, 58); c.fillStyle = '#231a44'; c.fill('evenodd');
  c.beginPath(); c.roundRect(34, 34, 932, 846, 58); c.lineWidth = 12; c.strokeStyle = INK; c.stroke();
  // counter and camera buttons
  shape(c, 'M392 16H608Q634 16 634 52Q634 90 608 90H392Q366 90 366 52Q366 16 392 16Z', '#ffffff', 10); cast.heart(c, 412, 52, 1.05); words(c, '999+', 522, 74, 60, '#ff3f6c');
  for (const x of [112, 888]) oval(c, x, 108, 40, 40, '#1c1235cc', 0);
  shape(c, 'M118 82L96 112H110L104 136L130 102H115Z', '#ffe14d', 6);
  line(c, 'M868 108a20 20 0 0 1 36 -12M908 108a20 20 0 0 1 -36 12', '#fff', 8); flat(c, 'M898 84l20 6l-12 16zM878 132l-20 -6l12 -16z', '#fff');
  oval(c, 492, 940, 50, 50, '#ffffff', 10); oval(c, 492, 940, 36, 36, '#ff3f6c', 7);
  shape(c, 'M300 912H360V968H300Z', '#8fd4ff', 8); flat(c, 'M304 964L322 936L336 952L346 942L356 964Z', '#fff');
  shape(c, 'M620 920h20l8 -12h28l8 12h20v48h-84z', '#c5cbe0', 8); oval(c, 662, 943, 15, 15, '#231a44', 5);
  for (const [x, y, k] of [[78, 250, 1.6], [140, 182, 1], [926, 300, 1.7], [890, 196, 1.1], [944, 210, .8], [270, 130, 1.1], [712, 140, 1.4]]) cast.heart(c, x, y, k, '#ff3f6c', 7);
  duck(c, 134, 884, 1.25);
}

// ---- unfollowed ----
// An influencer on the bench, wailing over the numbers. Feet at x,y.
function mourner(c, i, x, y, k) {
  const s = cast.STARLETS[i], side = i ? 1 : -1;
  put(c, x, y, k, 0, () => {
    cast.person(c, { ...s, shades: '', eyes: 0, mouth: 'flat', boot: '#7a35e0', hip: [0, -54], feet: [[-30, 0], [30, 0]], arms: [[-46, -76], [46, -76]] });
    put(c, 0, -158, 1, 0, () => {
      // shades pushed up, useless now
      shape(c, 'M-24 -31H24Q26 -17 12 -17Q3 -17 0 -23Q-3 -17 -12 -17Q-26 -17 -24 -31Z', s.shades, 5);
      flat(c, 'M-18 4H18V22H-18Z', s.skin || '#f2b48c');
      shape(c, 'M-13 20C-13 4 13 4 13 20Q7 16 0 19Q-7 16 -13 20Z', '#7a1230', 4);
    });
    // fountains
    for (const q of [-1, 1]) {
      const d = `M${q * 19} -159C${q * 36} -184 ${q * 56} -172 ${q * 58} -130`;
      line(c, d, INK, 13); line(c, d, '#7fd8ff', 7); drop(c, q * 59, -117, .5); drop(c, q * 68, -146, .36, q * 30);
    }
    for (const q of [-1, 1]) { line(c, `M${q * 3} -175L${q * 20} -168`, INK, 4); line(c, `M${q * 18} -167L${q * 7} -162L${q * 18} -158`, INK, 4.5); }
    // the phone, in both hands
    put(c, 0, -77, 1, side * 4, () => {
      c.beginPath(); c.roundRect(-37, -44, 74, 88, 10); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#2b2a44'; c.fill();
      flat(c, 'M-32 -39H32V39H-32Z', '#ffffff');
      words(c, '4', 0, -6, 40, '#ee1c36'); words(c, 'FOLLOWERS', 0, 8, 12, '#ffffff', undefined, 58);
      line(c, 'M-26 15L-12 21L-3 17L17 33', '#ee1c36', 5); flat(c, 'M25 37L10 36L22 24Z', '#ee1c36');
    });
    for (const q of [-1, 1]) oval(c, q * 45, -74, 9, 11, '#ffffff', 6);
  });
}
function bubble(c, x, y, k, kind) {
  put(c, x, y, k, kind ? 8 : -8, () => {
    shape(c, 'M-44 -38H44Q56 -38 56 -26V22Q56 34 44 34H8L-4 52L-10 34H-44Q-56 34 -56 22V-26Q-56 -38 -44 -38Z', kind ? '#7a35e0' : '#ffffff', 9);
    if (!kind) cast.heart(c, 0, -4, 1.25, '#ff3f6c', 5);
    else { shape(c, 'M-12 -2L2 -28Q14 -32 14 -20L10 -6H30Q38 0 30 6Q36 12 28 17Q32 23 22 26H-12Z', '#ffffff', 5); shape(c, 'M-30 -4H-16V26H-30Z', '#ffffff', 5); }
  });
}
function fan(c, i, x, y, k, side = 1) {
  const ph = [side * 50, -178];
  put(c, x, y, k, 0, () => {
    cast.person(c, { ...[...cast.TOURISTS, ...cast.GANG][i % 8], mouth: i % 3 ? 'grin' : 'open', shades: '', arms: side > 0 ? [[-50, -96], ph] : [ph, [50, -96]] });
    cast.phone(c, ph[0], ph[1] - 16, 1.2, side * 8); oval(c, ph[0], ph[1], 11, 11, '#4b2fa8', 7);
  });
}
function unfollowed(c) {
  c.textAlign = 'center';
  slope(c, 0);
  // the queue, all the way from the next valley
  shape(c, 'M-40 520Q300 470 640 500T1040 470V1040H-40Z', '#e3eeff', 11);
  [[36, 462, .42], [105, 470, .48], [182, 481, .54], [268, 494, .6], [364, 509, .67], [472, 527, .75]].forEach(([x, y, k], i) => fan(c, i + 2, x, y, k));
  flat(c, 'M-40 640Q420 560 1040 620V1040H-40Z', '#f7fbff');
  fan(c, 0, 592, 610, 1.12); fan(c, 6, 920, 640, 1.3, -1); fan(c, 3, 965, 790, 1.55, -1); fan(c, 1, 575, 750, 1.35);
  for (const [x, y, k, t] of [[585, 180, 1, 0], [905, 235, 1.1, 1], [925, 90, .8, 0], [540, 310, .75, 1]]) bubble(c, x, y, k, t);
  for (const [x, y, k] of [[500, 190, 1.2], [960, 340, 1.4], [515, 90, .9], [420, 290, .8]]) cast.heart(c, x, y, k);
  // the bench
  shadow(c, 270, 934, 290, 34);
  for (const x of [50, 488]) line(c, `M${x} 640V930`, INK, 34), line(c, `M${x} 640V930`, '#6b6a8c', 16);
  for (const y of [650, 716]) { shape(c, `M22 ${y}H516Q530 ${y + 22} 516 ${y + 44}H22Q8 ${y + 22} 22 ${y}Z`, '#d9975a', 11); line(c, `M40 ${y + 30}H496`, '#a8683a', 6); }
  shape(c, 'M14 794H524L540 846H-2Z', '#e8b278', 12); shape(c, 'M-2 846H540V870H-2Z', '#a8683a', 11);
  mourner(c, 0, 148, 938, 2.3); mourner(c, 1, 394, 938, 2.3);
  // a selfie stick that has given up
  line(c, 'M512 940L532 760Q540 684 588 694Q622 704 622 770', INK, 26); line(c, 'M512 940L532 760Q540 684 588 694Q622 704 622 770', '#ff3fa4', 13);
  line(c, 'M513 930L518 880', INK, 34); line(c, 'M513 930L518 880', '#3b3a55', 19);
  cast.phone(c, 624, 800, 1.9, 172);
  for (const [x, y, k, a] of [[40, 958, 1, 0], [262, 966, 1.2, 40], [300, 940, .8, -20], [500, 975, 1, 70], [580, 938, .85, 10]]) put(c, x, y, k, a, () => { shape(c, 'M-26 2L-16 -16L-4 -8L8 -22L18 -6L30 -2L20 14L4 10L-10 18Z', '#ffffff', 7); line(c, 'M-10 -4L2 4L14 -6', '#b9c8ee', 4); });
  shadow(c, 775, 958, 165, 28);
  her(c, { gear: 0, heading: 0, hip: 108, hipX: 0, lean: -4, head: 7, look: -.2, handLx: -46, handLy: -12, handRx: 66, handRy: -106, mouth: 'smile' }, 768, 955, 700);
}

// ---- ring light ----
function helper(c, i, x, y, k, o) {
  put(c, x, y, k, 0, () => cast.person(c, { ...cast.STARLETS[i], shades: '', mouth: 'open', boot: '#3b3a55', ...o }));
}
const sweat = (c, x, y, s) => { drop(c, x + s * 76, y - 14, 1.3, -s * 25); drop(c, x + s * 92, y + 32, .95, -s * 40); drop(c, x - s * 70, y - 24, .8, s * 30); };
const earmuffs = (c, x, y, k, f) => put(c, x, y, k, 0, () => { line(c, 'M-30 -4C-36 -46 36 -46 30 -4', INK, 12); line(c, 'M-30 -4C-36 -46 36 -46 30 -4', '#ffffff', 5); for (const q of [-1, 1]) oval(c, q * 29, 0, 10, 13, f, 6); });
function ringlight(c) {
  slope(c, 0);
  firs(c, [[40, 700, .9], [965, 690, 1], [905, 650, .65]]);
  flat(c, 'M-40 735Q450 660 1040 735V1040H-40Z', '#f7fbff');
  // title board
  for (const x of [400, 740]) line(c, `M${x} 120V770`, INK, 24), line(c, `M${x} 120V770`, '#c5cbe0', 10);
  c.beginPath(); c.roundRect(322, 28, 528, 130, 22); c.lineWidth = 14; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#ff3fa4'; c.fill();
  c.textAlign = 'center'; words(c, 'HOW TO SKI', 586, 126, 88, '#ffffff', undefined, 480);
  // director's chair
  shadow(c, 278, 846, 92);
  for (const [a, b] of [[222, 336], [336, 222]]) line(c, `M${a} 752L${b} 842`, INK, 22), line(c, `M${a} 752L${b} 842`, '#d9975a', 10);
  for (const x of [220, 338]) line(c, `M${x} 612V754`, INK, 22), line(c, `M${x} 612V754`, '#d9975a', 10);
  shape(c, 'M214 622H344V692H214Z', '#3456d8', 10); shape(c, 'M206 736H352V766H206Z', '#3456d8', 10);
  let d = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 13 : 30, a = i * Math.PI / 5; d += `${i ? 'L' : 'M'}${(279 + r * Math.sin(a)).toFixed(1)} ${(658 - r * Math.cos(a)).toFixed(1)}`; } shape(c, d + 'Z', '#ffe14d', 6);
  // cables
  for (const [p, f] of [['M150 850C230 930 360 800 450 880S640 990 760 930S940 900 1040 960', '#4a4a68'], ['M160 870C190 970 80 940 -30 990', '#ff7a1a']]) line(c, p, INK, 18), line(c, p, f, 7);
  // the paparazzo, promoted to coffee
  shadow(c, 690, 806, 70);
  const pap = { ...Paparazzo.POSES.stand, handLx: -34, handLy: -52, handRx: 34, handRy: -52, camY: -14, camSize: .7, mouth: 'open', hatUp: 3 };
  c.save(); c.translate(-4, -76); him(c, pap, 708, 878, 1.9);
  shape(c, 'M626 776H790Q796 790 782 794H634Q620 790 626 776Z', '#c5cbe0', 9);
  for (const x of [660, 708, 756]) { cast.mug(c, x, 776, 1.25); line(c, `M${x - 4} 718q10 -12 0 -24t0 -22`, '#ffffff', 6); }
  for (const x of [640, 776]) oval(c, x, 796, 15, 13, '#736c8f', 8);
  c.restore();
  // the lamp holder
  shadow(c, 112, 916, 105);
  helper(c, 0, 112, 912, 2.3, { arms: [[18, -112], [34, -146]], head: 6 });
  earmuffs(c, 116, 912 - 2.3 * 192, 2.3, '#ff3fa4');
  line(c, 'M184 690L164 320', INK, 26); line(c, 'M184 690L164 320', '#c5cbe0', 11);
  for (const [r, a] of [[158, .2], [138, .32]]) { c.beginPath(); c.arc(160, 210, r, 0, 7); c.arc(160, 210, 40, 0, 7, true); c.globalAlpha = a; c.fillStyle = '#fff7a8'; c.fill(); c.globalAlpha = 1; }
  c.beginPath(); c.arc(160, 210, 110, 0, 7); c.lineWidth = 62; c.strokeStyle = INK; c.stroke(); c.lineWidth = 40; c.strokeStyle = '#fffbe0'; c.stroke(); c.lineWidth = 12; c.strokeStyle = '#ffe14d'; c.stroke();
  for (const [x, y] of [[184, 684], [178, 578]]) oval(c, x, y, 26, 25, '#ffffff', 9);
  sweat(c, 112, 912 - 2.3 * 190, -1);
  // the clapper
  shadow(c, 898, 916, 105);
  helper(c, 1, 900, 912, 2.3, { arms: [[-52, -106], [30, -100]], head: -7 });
  earmuffs(c, 895, 912 - 2.3 * 192, 2.3, '#ffe14d');
  put(c, 864, 704, 1, -6, () => {
    shape(c, 'M-90 -44H90V72H-90Z', '#2b2a44', 11); words(c, 'TAKE', 0, 2, 44); words(c, '43', 0, 60, 62, '#ffe14d');
    for (const [y, a] of [[-44, 0], [-70, -15]]) put(c, -90, y, 1, a, () => { shape(c, 'M0 -24H180V0H0Z', '#ffffff', 9); for (let x = 16; x < 170; x += 50) flat(c, `M${x} -24h24l-14 24h-24z`, INK); });
    for (const x of [-92, 92]) oval(c, x, 24, 22, 24, '#ffffff', 8);
  });
  sweat(c, 896, 912 - 2.3 * 190, 1);
  // the performance
  shadow(c, 486, 896, 150, 30);
  const pose = { heading: -22, hip: 104, hipX: -6, lean: 6, head: -6, look: .3, footRx: 16, footRy: -40, skiR: 58, pitchR: 20, kneeUp: 0, handLx: -70, handLy: -62, handRx: 76, handRy: -86, poleL: -8, poleR: -10, hairX: 8, hairUp: 16, mouth: 'smile' };
  her(c, pose, 490, 884, 640);
  // phone on a tripod, recording
  shadow(c, 292, 970, 90);
  for (const x of [232, 292, 356]) line(c, `M292 856L${x} ${x === 292 ? 978 : 964}`, INK, 22), line(c, `M292 856L${x} ${x === 292 ? 978 : 964}`, '#6b6a8c', 9);
  line(c, 'M292 866V816', INK, 26); line(c, 'M292 866V816', '#c5cbe0', 11);
  c.beginPath(); c.roundRect(246, 728, 92, 104, 16); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#3b3a55'; c.fill();
  oval(c, 280, 762, 19, 19, '#6b6a8c', 6); oval(c, 280, 762, 9, 9, '#231a44', 3); oval(c, 317, 749, 9, 9, '#ee1c36', 5);
  // make-up box
  shadow(c, 620, 978, 90);
  shape(c, 'M552 904L560 866H684L692 904Z', '#ff9ac4', 9); flat(c, 'M570 874H674L677 892H567Z', '#bdf0ff');
  shape(c, 'M546 904H698L690 972H554Z', '#ff3fa4', 11); line(c, 'M550 926H694', INK, 6); shape(c, 'M608 916h28v22h-28z', '#ffe14d', 6);
  line(c, 'M714 972L752 922', INK, 17); line(c, 'M714 972L752 922', '#d9975a', 7); oval(c, 757, 914, 14, 22, '#f0a9b8', 7, .65);
}

export default [
  { id: 'influencer1', name: 'Duck face', hint: 'One of these is a natural.', heads: ['Three pouts. One winner.', 'No filter. No need.'], draw(c) { duckface(c); c.textAlign = 'left'; } },
  { id: 'influencer2', name: 'Unfollowed', hint: 'A sad day for selfie sticks.', heads: ['Down to four followers. Hi, Mum.', 'All their fans took the next lift'], draw(c) { unfollowed(c); c.textAlign = 'left'; } },
  { id: 'influencer3', name: 'Ring light', hint: 'Now they hold the lamp.', heads: ['Lesson one: do not stop', 'Take 43. Still perfect.'], draw(c) { ringlight(c); c.textAlign = 'left'; } }
];
