import Skier from '../skier.js';
import * as cast from '../cast.js';
import { isHim } from '../who.js';
import { INK, R, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her } from '../sets.js';

const RED = '#ee1c36', DARK = '#b20c35', STEEL = '#c5cbe0', TRACK = '#3b3a55', CLEAT = '#8b89ad', LAMP = '#fff6b0', ORANGE = '#ffb52e';
const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123530', 0);
const box = (x, y, w, h, r = 20) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
const poly = (...p) => 'M' + p.map(q => q.join(' ')).join('L') + 'Z';
const star = (x, y, r, n = 5, q = .45) => { let d = ''; for (let i = 0; i < n * 2; i++) { const l = i % 2 ? r * q : r, a = i * Math.PI / n; d += `${i ? 'L' : 'M'}${(x + l * Math.sin(a)).toFixed(1)} ${(y - l * Math.cos(a)).toFixed(1)}`; } return d + 'Z'; };

// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)
function hand(pose, side, x, y, h) {
  const p = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = p.lean * R, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = p.hipX + (side < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (side < 0 ? p.handLy : p.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * q) * h / 237, y + (y0 + dy * q) * h / 237];
}

// The driver: head and shoulders, about 130 wide. 0,0 is the chin.
function driver(c, { goggles = 0, brows = 0 } = {}) {
  shape(c, 'M-66 70C-62 14 -34 0 0 0C34 0 62 14 66 70Z', '#3f7a4c', 9);
  for (const s of [-1, 1]) oval(c, s * 45, -42, 10, 13, '#f0b48c', 7);
  shape(c, 'M-44 -52C-46 -102 46 -102 44 -52C46 -16 24 6 0 6C-24 6 -46 -16 -44 -52Z', '#f0b48c', 9);
  if (goggles) {
    line(c, 'M-46 -56H46', INK, 16);
    for (const s of [-1, 1]) { oval(c, s * 20, -52, 19, 17, '#ffe14d', 7); oval(c, s * 20, -52, 11, 10, '#bdf0ff', 4); oval(c, s * 19, -51, 4.5, 5, INK, 0); line(c, `M${s * 20 - 8} -56l6 -5`, '#fff', 4); }
  } else {
    for (const s of [-1, 1]) { oval(c, s * 17, -49, 11, 13, '#fff', 5); oval(c, s * 17 - 3, -47, 5, 6, INK, 0); line(c, `M${s * 5} ${-68 - brows}Q${s * 18} ${-82 - brows} ${s * 33} ${-68 - brows}`, '#4a2c2a', 8); }
  }
  oval(c, 0, -30, 11, 10, '#ea8d74', 5);
  shape(c, 'M0 -23C-10 -31 -28 -26 -40 -10C-22 -8 -8 -13 0 -17C8 -13 22 -8 40 -10C28 -26 10 -31 0 -23Z', '#6b3b22', 5);
  oval(c, 0, -5, brows ? 7 : 9, brows ? 6 : 4, '#7a1230', 4);
  c.save(); if (brows) c.translate(0, -15); // pushed back, so that the raised eyebrows show
  shape(c, 'M-47 -66C-54 -126 54 -126 47 -66Q0 -84 -47 -66Z', '#12c4c9', 9); line(c, 'M-43 -72Q0 -89 43 -72', '#fff', 8); oval(c, 0, -112, 13, 12, '#fff', 8);
  c.restore();
}

// ---- 1. hitchhiker ----
function fir(c, x, y, k, f = '#28566b') {
  put(c, x, y, k, 0, () => {
    shape(c, 'M-10 6V-30H10V6Z', '#6b3b32', 8);
    shape(c, 'M0 -230L42 -160H24L62 -96H40L76 -20Q0 2 -76 -20L-40 -96H-62L-24 -160H-42Z', f, 10);
    flat(c, 'M0 -230L24 -190Q10 -198 0 -188Q-10 -198 -24 -190Z', '#ffe9f2'); line(c, 'M-42 -96q14 10 28 0M16 -158q10 8 18 0', '#ffe9f2', 9);
  });
}
// The groomer in three-quarter view, coming down and to the left. Tracks stand on y = 0, about 640 wide.
function cat34(c) {
  // far track, seen from the front
  shape(c, box(-300, -150, 110, 140, 34), TRACK, 12); for (let y = -126; y < -20; y += 28) line(c, `M-292 ${y}H-198`, CLEAT, 9);
  // exhaust and its puffs, behind the body
  line(c, 'M205 -200V-390', INK, 34); line(c, 'M205 -200V-390', STEEL, 17); shape(c, box(186, -410, 38, 30, 8), TRACK, 9);
  for (const [x, y, r] of [[232, -450, 26], [276, -488, 36], [338, -520, 46]]) oval(c, x, y, r, r * .85, '#e6d9ee', 8);
  // hull: front and side
  shape(c, poly([-260, -215], [-80, -235], [-70, -70], [-250, -90]), RED, 12);
  shape(c, poly([-80, -235], [260, -250], [285, -90], [-70, -70]), DARK, 12);
  flat(c, poly([-76, -196], [263, -214], [266, -190], [-75, -170]), '#ffe14d');
  for (let i = 0; i < 5; i++) line(c, `M${132 + i * 24} -160l4 52`, INK, 9);
  for (let i = 0; i < 3; i++) line(c, `M-228 ${-160 + i * 24}L-112 ${-170 + i * 24}`, INK, 10);
  for (const [x, y] of [[-232, -190], [-106, -204]]) { oval(c, x, y, 24, 22, STEEL, 9); oval(c, x, y, 14, 13, LAMP, 0); }
  // cab
  shape(c, poly([-222, -218], [-198, -438], [-70, -458], [-64, -232]), RED, 12);
  shape(c, poly([-70, -458], [142, -448], [176, -244], [-64, -232]), DARK, 12);
  shape(c, poly([-200, -250], [-182, -418], [-90, -432], [-86, -262]), '#bdf0ff', 8); flat(c, poly([-184, -270], [-170, -408], [-144, -412], [-166, -270]), '#fff'); line(c, 'M-142 -262L-112 -340', INK, 7);
  shape(c, poly([-44, -270], [-48, -430], [124, -424], [146, -276]), '#2b2a78', 9);
  shape(c, poly([-218, -440], [-200, -478], [130, -484], [158, -448], [-72, -456]), '#ffe14d', 11);
  for (const x of [-170, -112, 66]) { oval(c, x, -498, 24, 21, TRACK, 9); oval(c, x - 3, -498, 15, 14, LAMP, 0); }
  shape(c, box(-44, -522, 46, 40, 14), '#ff9d1f', 9); line(c, 'M-32 -510v16', '#fff', 7);
  // door swung open a little: the driver leans out of it
  put(c, 30, -318, 1.14, -13, () => driver(c, { brows: 9 }));
  shape(c, poly([-52, -286], [148, -294], [152, -262], [-50, -254]), RED, 10);
  limb(c, [[84, -262], [38, -236], [-22, -274]], '#3f7a4c', 30, 12); oval(c, -28, -278, 21, 20, '#f0b48c', 9);
  // near track
  shape(c, 'M-72 -130H262C338 -130 338 4 262 4H-72C-142 4 -142 -130 -72 -130Z', TRACK, 14);
  for (let x = -60; x <= 250; x += 38) { line(c, `M${x} -130v18`, CLEAT, 13); line(c, `M${x} 4v-18`, CLEAT, 13); }
  for (const [x, r] of [[-70, 44], [28, 32], [110, 32], [192, 32], [266, 44]]) { oval(c, x, -63, r, r, STEEL, 10); oval(c, x, -63, r * .42, r * .42, '#6b6a8c', 7); }
  shape(c, 'M-96 -142Q-80 -172 -44 -172H258Q296 -166 304 -136L270 -146H-60Z', RED, 10);
  // blade
  shape(c, 'M-360 -96Q-250 -130 -122 -78Q-96 -34 -110 4Q-250 -46 -368 -22Q-376 -64 -360 -96Z', ORANGE, 13);
  line(c, 'M-354 -72Q-246 -100 -120 -52', '#ffe14d', 11); for (const [x, y] of [[-310, -54], [-240, -58], [-170, -40]]) line(c, `M${x} ${y - 12}l6 24`, '#d9860f', 9);
}
// A mitten with a thumb that nobody can miss. 0,0 is the hand.
const thumb = (c, x, y, k) => put(c, x, y, k, -6, () => {
  shape(c, 'M-13 -8C-17 -20 -15 -34 -7 -35C2 -36 3 -25 2 -13C12 -14 17 -9 15 -3C19 1 18 7 14 8C16 13 11 18 5 17H-8C-17 15 -18 0 -13 -8Z', RED, 4.6);
  line(c, 'M2 -12Q-4 -9 -5 -3M5 -3H15M5 7H14', INK, 2.6); line(c, 'M-8 -29q-2 5 -1 11', '#ff8d92', 3);
  shape(c, box(-15, 13, 24, 11, 4), '#fff', 4);
});

// ---- 2. race day ----
const puff = (c, x, y, r) => { oval(c, x, y, r, r * .85, '#e3e7f5', 8); line(c, `M${x - r * .4} ${y - r * .2}q${r * .3} ${-r * .4} ${r * .7} ${-r * .2}`, '#fff', 8); };
// The groomer from the front, stood on y = 0, about 460 wide
function catFront(c) {
  line(c, 'M172 -210V-430', INK, 38); line(c, 'M172 -210V-430', STEEL, 20); shape(c, box(150, -452, 44, 32, 9), TRACK, 9);
  for (const s of [-1, 1]) { shape(c, box(s < 0 ? -232 : 122, -168, 110, 168, 36), TRACK, 13); for (let y = -144; y < -10; y += 27) line(c, `M${s * 130} ${y}l${s * 47} 9l${s * 47} -9`, CLEAT, 9); }
  shape(c, 'M-138 -236L-124 -430Q0 -452 124 -430L138 -236Z', RED, 13);
  shape(c, 'M-112 -246L-102 -408Q0 -424 102 -408L112 -246Z', '#bdf0ff', 9); flat(c, 'M-98 -262L-90 -396H-66L-80 -262Z', '#fff');
  shape(c, 'M-132 -430Q0 -470 132 -430L126 -456Q0 -494 -126 -456Z', '#ffe14d', 11);
  for (const x of [-92, -40, 40, 92]) { oval(c, x, -486, 21, 18, TRACK, 8); oval(c, x, -486, 12, 11, LAMP, 0); }
  put(c, 0, -282, 1.1, 0, () => driver(c, { goggles: 1 }));
  // scarf, streaming although nothing has started
  shape(c, 'M-44 -282Q0 -262 44 -282L48 -254Q0 -236 -48 -254Z', '#ff3fa4', 8);
  shape(c, 'M-36 -270C-80 -268 -96 -318 -138 -312C-160 -310 -176 -326 -196 -320L-184 -284C-160 -290 -150 -272 -132 -276C-100 -282 -84 -232 -38 -244Z', '#ff3fa4', 9); line(c, 'M-172 -312l8 26M-142 -302l6 24', '#fff', 8);
  shape(c, 'M-166 -74L-156 -226Q0 -256 156 -226L166 -74Q0 -52 -166 -74Z', RED, 13);
  flat(c, 'M-154 -200Q0 -228 154 -200L155 -184Q0 -212 -155 -184Z', '#ffe14d');
  for (const s of [-1, 1]) { oval(c, s * 112, -130, 32, 30, STEEL, 10); oval(c, s * 112, -130, 20, 19, LAMP, 0); oval(c, s * 106, -136, 6, 6, '#fff', 0); }
  put(c, 0, -122, 1, -3, () => { shape(c, box(-76, -44, 152, 82, 14), '#fff', 10); c.textAlign = 'center'; c.fillStyle = RED; c.font = '37px "Lilita One",sans-serif'; c.fillText('11 KM/H', 0, 13); });
  shape(c, 'M-188 -62Q0 -34 188 -62L196 -22Q0 6 -196 -22Z', ORANGE, 12); for (let x = -140; x <= 140; x += 56) line(c, `M${x} -44l6 30`, INK, 9);
}
function lights(c, x, y) {
  shape(c, box(x - 16, y + 250, 32, 270, 8), STEEL, 10);
  shape(c, box(x - 66, y - 22, 132, 300, 34), TRACK, 13); line(c, `M${x - 48} ${y}v240`, '#6b6a8c', 8);
  c.globalAlpha = .4; oval(c, x, y + 214, 92, 92, '#c6ff2e', 0); c.globalAlpha = 1;
  [['#7d2b45', 0], ['#85682f', 0], ['#7dff3a', 1]].forEach(([f, on], i) => { const cy = y + 40 + i * 87; oval(c, x, cy, 38, 38, f, 10); oval(c, x - 12, cy - 13, 9, 7, on ? '#fff' : '#ffffff55', 0); });
  for (let i = 0; i < 9; i++) { const a = (i * 24 - 6) * R; if (i > 1 && i < 7) continue; line(c, `M${x + Math.cos(a) * 80} ${y + 214 + Math.sin(a) * 80}l${Math.cos(a) * 30} ${Math.sin(a) * 30}`, '#fff', 11); }
}
function crowd(c) {
  const who = [
    { suit: '#7a35e0', suit2: '#c6ff2e', hat: 'beanie', hatC: '#ffe14d', mouth: 'open', arms: [[-60, -168], [58, -172]] },
    { suit: '#ff7a1a', suit2: '#fff', hat: 'cap', hatC: '#12c4c9', tash: 1, mouth: 'grin' },
    { suit: '#12c4c9', suit2: '#ff3fa4', hat: 'band', hatC: '#ff3fa4', hair: '#b4442a', mouth: 'open', arms: [[-50, -88], [60, -180]] },
    { suit: '#ffe14d', suit2: '#ee1c36', hat: 'tyrol', tash: 1, mouth: 'flat' }];
  [35, 135, 240, 345, 438, 562, 655, 760, 872, 975].forEach((x, i) => put(c, x, 524 + (i % 2) * 14, .9, 0, () => cast.person(c, { skin: ['#f2b48c', '#8d5a3c', '#f6c9a4', '#c98a5e'][i % 4], ...who[(i + (i > 3)) % 4] })));
  for (const x of [20, 180, 340, 660, 820, 980]) { line(c, `M${x} 560V462`, INK, 18); line(c, `M${x} 560V462`, '#d9975a', 8); oval(c, x, 458, 11, 11, RED, 7); }
  const rope = 'M20 474Q100 506 180 474Q260 506 340 474M660 474Q740 506 820 474Q900 506 980 474';
  line(c, rope, INK, 17); line(c, rope, '#ffe14d', 8);
}

// ---- 3. monster groomer ----
function fire(c, x, y, k, a) {
  put(c, x, y, k, a, () => {
    shape(c, 'M-24 0C-62 -40 -54 -84 -40 -112C-34 -84 -24 -76 -18 -78C-34 -130 -2 -160 8 -196C14 -148 46 -130 36 -86C46 -90 54 -104 54 -122C76 -82 62 -30 24 0Z', '#ff7a1a', 10);
    flat(c, 'M-18 -2C-40 -34 -24 -58 -16 -68C-14 -50 -4 -46 0 -48C-10 -84 8 -100 14 -118C18 -86 36 -70 24 -44C32 -46 38 -54 40 -60C46 -34 34 -12 18 -2Z', '#ffe14d');
  });
}
function sledge(c, x, y, a, k = 1) {
  put(c, x, y, k, a, () => {
    for (const d of ['M-86 4H60Q92 2 86 -26Q80 -40 66 -30', 'M-70 -22V2M10 -22V2']) { line(c, d, INK, 20); line(c, d, '#a8683a', 9); }
    shape(c, 'M-92 -40L-4 -40L-18 -24L-6 -18H-92Z', '#d9975a', 9); shape(c, 'M14 -40H62V-18H10L24 -30Z', '#d9975a', 9);
  });
}
function head(c, x, y, a) { // a snowman who has had a bad evening
  put(c, x, y, 1, a, () => {
    oval(c, 0, -36, 40, 38, '#fff', 9); for (const s of [-1, 1]) line(c, `M${s * 8} -52l${s * 14} 14M${s * 22} -52l${-s * 14} 14`, INK, 6);
    shape(c, 'M-2 -34L-44 -24L-2 -20Z', '#ff8c2b', 6); oval(c, 3, -10, 9, 7, INK, 0);
    shape(c, 'M-4 -72L40 -88L58 -52L18 -40Z', TRACK, 8);
  });
}
function monster(c) {
  // chrome exhausts behind the cab, blowing fire
  for (const s of [-1, 1]) for (const [dx, top, k] of [[232, 500, .95], [292, 570, .72]]) {
    const x = 500 + s * dx; line(c, `M${500 + s * 150} 720H${x}V${top}`, INK, 52); line(c, `M${500 + s * 150} 720H${x}V${top}`, STEEL, 32); line(c, `M${x - 7} 700V${top + 14}`, '#fff', 7);
    shape(c, box(x - 30, top - 14, 60, 28, 9), '#8b92b5', 9); fire(c, x, top - 14, k, s * 16);
  }
  // cab, roof at y 575
  shape(c, 'M262 728L290 586H710L738 728Z', '#26224a', 14);
  for (const s of [-1, 1]) { shape(c, poly([500 + s * 196, 606], [500 + s * 112, 606], [500 + s * 112, 640], [500 + s * 204, 640]), '#bdf0ff', 8); }
  shape(c, 'M396 690L408 602H592L604 690Z', '#bdf0ff', 8); flat(c, 'M418 682L428 612H452L442 682Z', '#fff');
  put(c, 500, 672, .66, 0, () => driver(c, { brows: 8 }));
  // horns
  for (const s of [-1, 1]) shape(c, `M${500 + s * 205} 590C${500 + s * 285} 600 ${500 + s * 320} 540 ${500 + s * 296} 484C${500 + s * 282} 532 ${500 + s * 250} 548 ${500 + s * 196} 550Z`, '#fff3df', 11);
  shape(c, box(258, 562, 484, 36, 17), RED, 12);
  // hull with flames
  const hull = 'M214 700Q500 672 786 700L760 856Q500 884 240 856Z';
  shape(c, hull, '#26224a', 14);
  c.save(); c.clip(new Path2D(hull));
  // hot-rod flames licking up from the bumper
  shape(c, 'M230 900V770C262 790 268 816 292 818C292 782 318 750 352 738C336 774 352 794 372 796C384 760 420 734 462 722C430 760 448 790 470 792C474 764 488 744 500 732C512 744 526 764 530 792C552 790 570 760 538 722C580 734 616 760 628 796C648 794 664 774 648 738C682 750 708 782 708 818C732 816 738 790 770 770V900Z', '#ff7a1a', 9);
  flat(c, 'M250 900V836C272 850 296 866 318 850C316 826 326 806 342 794C340 830 366 850 394 838C398 806 416 786 438 776C426 814 452 846 478 832C482 812 490 796 500 788C510 796 518 812 522 832C548 846 574 814 562 776C584 786 602 806 606 838C634 850 660 830 658 794C674 806 684 826 682 850C704 866 728 850 750 836V900Z', '#ffe14d');
  c.restore();
  // roof lamps along the brow of the hull, big headlights and a chrome bumper
  for (const x of [284, 362, 638, 716]) { oval(c, x, 714, 29, 26, STEEL, 9); oval(c, x, 714, 18, 16, LAMP, 0); oval(c, x - 5, 709, 5, 5, '#fff', 0); }
  shape(c, box(244, 850, 512, 34, 16), STEEL, 11); line(c, 'M270 860H640', '#fff', 7);
  // enormous tracks on long chrome legs
  for (const s of [-1, 1]) { line(c, `M${500 + s * 170} 836L${500 + s * 330} 800`, INK, 48); line(c, `M${500 + s * 170} 836L${500 + s * 330} 800`, STEEL, 28); }
  for (const s of [-1, 1]) { const x = 500 + s * 355; shadow(c, x, 958, 150, 22);
    shape(c, box(x - 118, 718, 236, 238, 66), TRACK, 16);
    for (let y = 752; y < 940; y += 38) { line(c, `M${x - 104} ${y}L${x} ${y + 18}L${x + 104} ${y}`, INK, 24); line(c, `M${x - 104} ${y}L${x} ${y + 18}L${x + 104} ${y}`, CLEAT, 12); }
    shape(c, `M${x - 130} 772Q${x - 118} 702 ${x - 48} 702H${x + 48}Q${x + 118} 702 ${x + 130} 772Q${x} 732 ${x - 130} 772Z`, RED, 12); line(c, `M${x - 70} 722Q${x - 30} 714 ${x + 10} 716`, '#ff8d92', 9);
  }
  // what used to be sledges and snowmen
  sledge(c, 372, 938, -14, 1.05); sledge(c, 556, 946, 17, .95); head(c, 468, 978, -18); sledge(c, 668, 976, -8, .8); sledge(c, 250, 984, 10, .75);
  for (const [x, y, r] of [[310, 960, 26], [420, 900, 17], [520, 978, 22], [608, 915, 19], [700, 930, 15]]) oval(c, x, y, r, r * .8, '#fff', 8);
  for (const [x, y, a] of [[330, 892, -40], [610, 882, 30], [455, 878, 8]]) put(c, x, y, 1, a, () => shape(c, 'M-30 -6L22 -8L34 2L20 8H-30Z', '#d9975a', 7));
}

export default [
  { id: 'groomer1', name: 'Hitchhiker', hint: 'Going up?', heads: ['Going up?', 'No bags. No trousers. No worries.'], draw(c) {
    const sky = c.createLinearGradient(0, 0, 0, 560); sky.addColorStop(0, '#3d2a7d'); sky.addColorStop(.55, '#c2549c'); sky.addColorStop(1, '#ffb066'); c.fillStyle = sky; c.fillRect(0, 0, 1000, 1000);
    for (const [x, y, r] of [[90, 90, 13], [520, 60, 9], [900, 110, 14], [330, 40, 8], [690, 170, 8]]) flat(c, star(x, y, r, 4, .35), '#fff6d0');
    shape(c, 'M400 90A52 52 0 1 0 452 166A44 44 0 0 1 400 90Z', '#fff6d0', 0);
    shape(c, 'M-40 520L150 300L290 440L480 260L660 450L820 330L1040 500V640H-40Z', '#8a67b8', 11);
    flat(c, 'M480 260L556 340L508 332L476 358L450 318L424 320ZM150 300L206 358L164 348L138 370L112 344ZM820 330L880 374L836 372L810 392L776 372Z', '#ffd5e2');
    for (const [x, y, k] of [[40, 560, .85], [125, 540, .65], [200, 548, .5], [900, 500, .9], [975, 535, 1.1], [820, 490, .55]]) fir(c, x, y, k);
    shape(c, 'M-40 540Q200 500 430 560T1040 520V1040H-40Z', '#e9ddf7', 12);
    // the freshly groomed piste, coming round the bend
    const piste = 'M720 530C880 560 1010 640 1040 740V1040H-40V800C150 700 420 700 590 645C700 610 740 570 720 530Z';
    shape(c, piste, '#f8f1ff', 9);
    c.save(); c.clip(new Path2D(piste)); for (let i = 0; i < 24; i++) line(c, `M720 ${520 + i * 3}Q${860 - i * 20} ${590 + i * 24} ${1100 - i * 74} 1060`, '#cbbdea', 8); c.restore();
    // headlights
    c.globalAlpha = .3; flat(c, 'M470 600L-40 700V900L520 640ZM610 590L60 1040H420L660 620Z', '#fff29a'); c.globalAlpha = 1;
    shadow(c, 690, 770, 320, 40);
    put(c, 728, 765, .93, -2, () => cat34(c));
    for (const [x, y] of [[503, 582], [620, 569]]) { c.globalAlpha = .75; flat(c, star(x, y, 52, 8, .3), '#fff29a'); c.globalAlpha = 1; flat(c, star(x, y, 20, 4, .4), '#fff'); }
    // suitcase
    shadow(c, 612, 956, 125, 20);
    put(c, 612, 950, 1, 4, () => {
      line(c, 'M-34 -146Q-34 -180 0 -180Q34 -180 34 -146', INK, 25); line(c, 'M-34 -146Q-34 -180 0 -180Q34 -180 34 -146', '#7d4722', 11);
      shape(c, box(-104, -148, 208, 148, 26), '#2f9f8f', 12); flat(c, box(50, -142, 48, 136, 18), '#237a70');
      for (const x of [-58, 48]) { flat(c, box(x, -146, 24, 144, 3), '#b06a35'); line(c, `M${x} -142V-4M${x + 24} -142V-4`, INK, 5); oval(c, x + 12, -116, 6, 6, '#ffe14d', 4); }
      put(c, -10, -88, 1, -12, () => { oval(c, 0, 0, 27, 27, '#ffe14d', 6); flat(c, 'M-18 12L-3 -14L6 0L11 -7L20 12Z', '#4b57c4'); });
      put(c, 8, -36, 1, 9, () => { shape(c, box(-30, -17, 60, 34, 7), '#ff3fa4', 6); flat(c, star(0, 0, 13), '#fff'); });
    });
    shadow(c, 300, 945, 150, 26);
    const pose = { heading: 0, hip: 106, hipX: 6, lean: -4, head: 6, look: .5, handLx: -56, handLy: -22, handRx: 85, handRy: -84, gear: 0, mouth: 'smile', hairX: -8, hairUp: 8, footLx: -3, footRx: 8 };
    her(c, pose, 284, 940, 690);
    const k = 690 / 237, [lx, ly] = hand(pose, -1, 284, 940, 690), [rx, ry] = hand(pose, 1, 284, 940, 690);
    put(c, lx, ly, 1, 5, () => {
      shape(c, 'M-122 -8L84 -18L90 152L44 148L36 160L-116 154Z', '#d9a866', 12); line(c, 'M-106 132L-40 136M44 124L76 122', '#b98a4a', 6);
      c.textAlign = 'center'; c.fillStyle = INK; c.font = '98px "Permanent Marker",cursive'; c.fillText('UP', -48, 108);
      line(c, 'M62 104V38M46 62L62 36L78 62', INK, 13);
    });
    put(c, lx, ly, k, 0, () => { oval(c, 0, 0, 10, 10, RED, 4); line(c, 'M-5 -2q6 -3 11 0M-6 4q6 -2 11 1', INK, 2.2); });
    thumb(c, rx, ry, k * 1.3);
  } },
  { id: 'groomer2', name: 'Race day', hint: 'Top speed: eleven kilometres an hour.', heads: ['The favourite does 11 km/h', 'He had the lead until it started'], draw(c) {
    c.fillStyle = '#7fd0ff'; c.fillRect(0, 0, 1000, 1000);
    oval(c, 100, 110, 62, 62, '#ffe14d', 0);
    for (const [x, y, k] of [[300, 120, 1], [770, 90, 1.2]]) put(c, x, y, k, 0, () => shape(c, 'M-80 20Q-100 -14 -56 -18Q-44 -56 0 -42Q40 -70 60 -24Q100 -24 84 20Z', '#fff', 8));
    shape(c, 'M-40 420L150 200L290 360L500 180L690 380L850 230L1040 400V560H-40Z', '#b9d4f7', 11);
    flat(c, 'M850 230L910 290L872 282L846 306L800 278ZM150 200L204 262L166 254L140 278L104 254Z', '#fff');
    // bunting
    line(c, 'M-20 250Q220 340 440 160M560 160Q780 340 1020 250', INK, 7);
    for (const [x, y] of [[40, 271], [130, 285], [220, 272], [310, 246], [690, 246], [780, 272], [870, 285], [960, 271]]) shape(c, `M${x - 24} ${y}H${x + 24}L${x} ${y + 48}Z`, ['#ff3fa4', '#ffe14d', '#12c4c9', RED][Math.abs(x - 500) / 90 & 3], 7);
    crowd(c);
    shape(c, 'M-40 548Q500 520 1040 548V1040H-40Z', '#f7fbff', 13);
    line(c, 'M470 560L440 1040M545 560L600 1040', '#cfdcf6', 12);
    lights(c, 500, 130);
    // start line
    for (let r = 0; r < 2; r++) for (let i = -1; i < 17; i++) flat(c, poly([i * 64, 832 + r * 36], [i * 64 + 64, 832 + r * 36], [i * 64 + 64, 868 + r * 36], [i * 64, 868 + r * 36]), (i + r) % 2 ? INK : '#fff');
    line(c, 'M-10 832H1010M-10 904H1010', INK, 9);
    shadow(c, 745, 862, 250, 30);
    for (const [x, y, r] of [[908, 376, 32], [952, 324, 42], [924, 250, 52]]) puff(c, x, y, r);
    put(c, 742, 856, .99, 0, () => catFront(c));
    shadow(c, 262, 872, 225, 30);
    const pose = { heading: 0, hip: 72, hipX: 0, lean: 3, head: -3, look: .9, stance: 30, knee: 22, handLx: -62, handLy: -20, handRx: 62, handRy: -20, poleL: -30, poleR: 30, pitchL: 7, pitchR: 7, mouth: 'grit', hairX: -14, hairUp: 16 };
    her(c, pose, 262, 852, 690);
  } },
  { id: 'groomer3', name: 'Monster groomer', hint: 'Flames on the side.', heads: ['Four tonnes of good taste', 'The piste has never been so flat'], draw(c) {
    c.fillStyle = '#1d1650'; c.fillRect(0, 0, 1000, 1000);
    // floodlights
    for (const [x, s] of [[105, 1], [895, -1]]) {
      c.globalAlpha = .2; flat(c, `M${x} 110L${x + s * 130} 820H${x + s * 560}Z`, '#fff6b0'); c.globalAlpha = 1;
      line(c, `M${x} 480V120`, INK, 26); line(c, `M${x} 480V120`, '#6b6a8c', 11);
      put(c, x, 100, 1, s * 18, () => { shape(c, box(-72, -46, 144, 92, 16), TRACK, 11); for (const dx of [-42, 0, 42]) for (const dy of [-19, 19]) oval(c, dx, dy, 15, 15, LAMP, 5); });
    }
    for (const [x, y, r, f] of [[250, 90, 30, '#ff3fa4'], [770, 120, 36, '#12c4c9'], [230, 260, 18, '#ffe14d'], [790, 300, 20, '#c6ff2e']]) { flat(c, star(x, y, r, 8, .3), f); flat(c, star(x, y, r * .4, 4, .5), '#fff'); }
    // the stands
    for (let row = 0; row < 4; row++) {
      const y = 420 + row * 74; flat(c, `M0 ${y}H1000V${y + 90}H0Z`, ['#2b2266', '#342a75', '#3d3284', '#473b92'][row]);
      for (let i = 0; i < 15; i++) {
        const x = i * 72 + (row % 2) * 36, n = i * 7 + row * 3, f = ['#ff3fa4', '#12c4c9', '#c6ff2e', '#ff7a1a', '#7a5cff', '#ffe14d'][n % 6], skin = ['#f2b48c', '#8d5a3c', '#f6c9a4', '#c98a5e'][n % 4];
        if (n % 3 === 0) for (const s of [-1, 1]) { limb(c, [[x + s * 18, y + 40], [x + s * 36, y - 4]], f, 11, 7); oval(c, x + s * 36, y - 8, 7, 7, skin, 5); }
        shape(c, `M${x - 28} ${y + 78}Q${x - 28} ${y + 22} ${x} ${y + 22}Q${x + 28} ${y + 22} ${x + 28} ${y + 78}Z`, f, 6); oval(c, x, y + 12, 18, 18, skin, 6);
        shape(c, `M${x - 19} ${y + 6}Q${x} ${y - 26} ${x + 19} ${y + 6}Z`, ['#ee1c36', '#fff', '#4b2fa8'][n % 3], 5); oval(c, x, y + 20, 5, 6, '#7a1230', 0);
      }
    }
    c.globalAlpha = .25; flat(c, 'M0 420H1000V720H0Z', '#1d1650'); c.globalAlpha = 1;
    shape(c, 'M-40 866Q500 830 1040 866V1040H-40Z', '#dfe6ff', 13);
    // the banner, strung up between the floodlights
    for (const [x, t] of [[190, 'MONSTER'], [810, 'GROOMER']]) {
      line(c, `M${x < 500 ? 105 : 895} 190L${x - 150} 222M${x < 500 ? 105 : 895} 190L${x + 150} 222`, INK, 7);
      put(c, x, 265, 1, x < 500 ? -5 : 5, () => { shape(c, 'M-166 -52Q0 -36 166 -52L148 0L166 52Q0 68 -166 52L-148 0Z', '#ffe14d', 12); c.textAlign = 'center'; words(c, t, 0, 28, 76, RED, undefined, 268); c.textAlign = 'left'; });
    }
    monster(c);
    shadow(c, 500, 575, 150, 14);
    const pose = { heading: 0, hip: 106, hipX: 0, lean: -3, head: 5, look: 0, stance: 27, handLx: -30, handLy: -14, handRx: 58, handRy: -133, gear: 0, mouth: 'open', hairX: -3, hairUp: 14, knee: 8 };
    her(c, pose, 500, 578, isHim() ? 505 : 525);
  } }
];
