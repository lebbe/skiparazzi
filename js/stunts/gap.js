import Skier from '../skier.js';
import * as cast from '../cast.js';
import { INK, R, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, skeleton, nisse, bat } from '../sets.js';
import { isHim } from '../who.js';

const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123533', 0);
const icicle = (c, x, y, w, h) => { shape(c, `M${x - w} ${y}Q${x - w * .2} ${y + h * .45} ${x} ${y + h}Q${x + w * .3} ${y + h * .45} ${x + w} ${y}Z`, '#8fd8f5', 9); flat(c, `M${x - w * .55} ${y + 6}Q${x - w * .1} ${y + h * .4} ${x - 2} ${y + h * .72}L${x - 4} ${y + 6}Z`, '#e8faff'); };
const sparkle = (c, x, y, r) => flat(c, `M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z`, '#ffffff');

// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)
function hand(pose, side, x, y, h) {
  const p = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = p.lean * R, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = p.hipX + (side < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (side < 0 ? p.handLy : p.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * q) * h / 237, y + (y0 + dy * q) * h / 237];
}

// ---- look down ----
const GREEN = '#93b56b', DARK = '#7fa05b';
// a troll hand: three fat fingers and a thumb, palm towards us
function paw(c, x, y, a, thumb) {
  put(c, x, y, 1, a, () => {
    for (const [dx, dy] of [[-48, -74], [0, -92], [48, -74]]) limb(c, [[dx * .5, -10], [dx, dy]], GREEN, 42, 22);
    limb(c, [[thumb * 30, 10], [thumb * 86, -20]], GREEN, 38, 22);
    oval(c, 0, 4, 58, 54, GREEN, 13); line(c, 'M-28 18Q0 36 28 14', DARK, 10);
  });
}
function neighbour(c) {
  shape(c, 'M-230 330C-262 80 -200 -40 0 -50C200 -40 262 80 230 330Z', DARK, 14);
  for (const s of [-1, 1]) shape(c, `M${s * 170} -150C${s * 260} -200 ${s * 290} -150 ${s * 248} -92C${s * 220} -62 ${s * 180} -80 ${s * 165} -100Z`, DARK, 13);
  shape(c, 'M-180 -130C-190 -300 190 -300 180 -130C190 0 110 40 0 40C-110 40 -190 0 -180 -130Z', GREEN, 14);
  shape(c, 'M-120 -240C-150 -330 -90 -300 -80 -350C-50 -300 -20 -370 0 -330C30 -390 50 -300 90 -340C90 -290 150 -310 120 -240Q0 -290 -120 -240Z', '#4a6b2f', 12);
  for (const s of [-1, 1]) { oval(c, s * 62, -146, 34, 33, '#fff', 10); oval(c, s * 58, -160, 13, 15, INK, 0); oval(c, s * 54, -166, 4.5, 4.5, '#fff', 0); line(c, `M${s * 28} -198Q${s * 68} -224 ${s * 104} -196`, '#4a6b2f', 18); }
  oval(c, 0, -78, 56, 46, DARK, 13); oval(c, -16, -94, 14, 10, '#b4d08c', 0);
  shape(c, 'M-92 -36Q0 -12 92 -36C76 30 -76 30 -92 -36Z', '#7a1230', 11); shape(c, 'M40 -26L48 -56L66 -31Z', '#fffbe8', 8); shape(c, 'M-60 -30L-52 -56L-38 -24Z', '#fffbe8', 8); oval(c, 0, 4, 34, 11, '#ff6f86', 0);
  // the waving arm
  limb(c, [[-180, 90], [-318, -10], [-300, -160]], DARK, 66, 26); paw(c, -298, -200, -14, 1);
  for (const [d] of [['M-400 -282q-30 44 -18 96'], ['M-218 -324q34 14 48 48']]) { line(c, d, INK, 30); line(c, d, '#ffffff', 14); }
}
function lookDown(c) {
  const sky = c.createLinearGradient(0, 0, 0, 600); sky.addColorStop(0, '#4fb8ff'); sky.addColorStop(1, '#d9f3ff'); c.fillStyle = sky; c.fillRect(0, 0, 1000, 1000);
  oval(c, 100, 108, 60, 60, '#ffe14d', 10);
  for (const [x, y, k] of [[850, 120, 1], [190, 300, .7]]) put(c, x, y, k, 0, () => shape(c, 'M-90 20C-130 20 -120 -30 -76 -24C-70 -70 10 -74 22 -34C60 -60 110 -20 84 0C124 2 110 30 84 26Q0 34 -90 20Z', '#ffffff', 9));
  shape(c, 'M-40 620L120 340L250 500L400 380L520 520L700 330L860 500L940 420L1040 520V700H-40Z', '#a9c6f0', 11);
  flat(c, 'M120 340L172 406L138 398L112 420L94 388L76 418ZM700 330L760 394L724 388L702 414L676 382L646 392Z', '#ffffff');
  // the crevasse
  shape(c, 'M110 585H890L840 1040H160Z', '#1f2470', 0);
  oval(c, 500, 800, 300, 290, '#2e3a94', 0); oval(c, 500, 800, 215, 215, '#4a5fbe', 0);
  c.globalAlpha = .22; flat(c, 'M350 585H650L760 1000H240Z', '#dff1ff'); c.globalAlpha = 1;
  // the floor of the home
  shape(c, 'M150 930Q340 896 520 922T860 916V1040H150Z', '#c9dcff', 11);
  put(c, 505, 815, .53, 0, () => neighbour(c));
  // coffee
  put(c, 505, 815, .53, 0, () => limb(c, [[180, 100], [300, 180], [332, 52]], DARK, 66, 26));
  const mx = 690, my = 850;
  put(c, mx, my, 1, 6, () => {
    line(c, 'M34 -44C76 -50 76 16 32 12', INK, 30); line(c, 'M34 -44C76 -50 76 16 32 12', '#ffb52e', 14);
    shape(c, 'M-44 -66H44L38 24Q0 40 -38 24Z', '#ffb52e', 11); flat(c, 'M20 -60H39L34 22L18 28Z', '#e08a10'); oval(c, 0, -66, 44, 12, '#ffd88a', 9); oval(c, 0, -65, 31, 6, '#5b3522', 0);
    cast.heart(c, -4, -24, .8, '#ee1c36', 5);
    for (const x of [-14, 18]) line(c, `M${x} -92q16 -18 0 -36t0 -36`, '#ffffff', 10);
  });
  // green fingers wrapped round the cup
  for (let i = 0; i < 3; i++) limb(c, [[718, 842 + i * 22], [676 - (i === 1 ? 6 : 0), 845 + i * 22]], GREEN, 15, 11);
  // mailbox
  c.save(); c.translate(-26, 12);
  shadow(c, 262, 936, 55);
  shape(c, 'M250 948V848H274V948Z', '#a8683a', 9);
  shape(c, 'M205 862V806Q205 768 250 768H278Q322 768 322 806V862Z', '#ee1c36', 11); shape(c, 'M205 862V806Q205 768 240 768Q276 768 276 806V862Z', '#ff5a6e', 9);
  line(c, 'M220 812H260', INK, 10); line(c, 'M306 826V748', INK, 15); line(c, 'M306 826V748', '#ffe14d', 7); shape(c, 'M306 744H348V772H306Z', '#ffe14d', 8);
  shape(c, 'M224 812L252 806L258 836L230 842Z', '#ffffff', 6); c.restore();
  // doormat
  shape(c, 'M392 932H608L640 990H360Z', '#c97b34', 11); line(c, 'M401 942H599M376 980H624', '#ffe0a8', 6);
  c.textAlign = 'center'; words(c, 'HI', 500, 981, 48, '#ffffff'); c.textAlign = 'left';
  // ice walls, snow on top
  for (const s of [-1, 1]) put(c, s < 0 ? 0 : 1000, 0, 1, 0, () => {
    shape(c, 'M-40 590H176L150 660L196 720L158 800L190 870L150 940L170 1040H-40Z', '#6fb6ea', 13);
    flat(c, 'M176 596L150 660L196 720L158 800L190 870L150 940L170 1000H120L112 936L140 866L112 800L142 722L104 660L128 596Z', '#4a8fd4');
    line(c, 'M0 700L60 724L108 712M0 820L44 812L96 842M20 930L80 916', '#bfe6ff', 10);
    shape(c, 'M-40 590Q50 540 130 560Q196 564 194 596Q190 626 164 622Q152 652 128 626Q104 644 90 620Q66 638 40 622L-40 634Z', '#ffffff', 12);
    for (const [x, h] of [[174, 74]]) icicle(c, x - 8, 618, 14, h);
  }, s < 0 ? 1 : -1);
  for (const [x, y, k] of [[66, 560, .62], [945, 556, .7]]) put(c, x, y, k, 0, () => {
    shadow(c, 0, 4, 60); shape(c, 'M-11 4V-30H11V4Z', '#8a5236', 9);
    shape(c, 'M0 -230L42 -160H24L62 -96H40L76 -22Q0 0 -76 -22L-40 -96H-62L-24 -160H-42Z', '#2f8f5a', 13); flat(c, 'M0 -230L24 -188Q10 -196 0 -186Q-10 -196 -24 -188Z', '#ffffff');
  });
  bat(c, 800, 690, .45, { hang: 0 });
  // the star, sailing across
  const H = 520, X = 500, Y = 578, pose = { heading: 72, hip: 108, hipX: 0, lean: 5, head: 10, look: .5, footLx: -6, footLy: -12, footRx: 8, footRy: -4, pitchL: 6, pitchR: 6, skiL: -5, skiR: 5, handLx: -78, handLy: -104, handRx: 90, handRy: -40, poles: 0, mouth: 'open', hairX: -30, hairUp: 34, knee: 8 };
  for (const [x, y, w] of [[70, 420, 120], [40, 466, 90], [130, 508, 80]]) { line(c, `M${x} ${y}h${w}`, INK, 20); line(c, `M${x} ${y}h${w}`, '#ffffff', 9); }
  her(c, pose, X, Y, H);
  const [hx, hy] = hand(pose, 1, X, Y, H), k = H / 237;
  put(c, hx, hy, k, 115, () => { for (const x of [-6, 0, 6]) limb(c, [[x * .7, -4], [x * 1.4, -15]], '#ee1c36', 6, 4); limb(c, [[-6, 2], [-15, -5]], '#ee1c36', 6, 4); oval(c, 0, 0, 10.5, 10, '#ee1c36', 3.6); });
  for (const d of [`M${hx + 62} ${hy - 26}q20 30 6 66`, `M${hx + 90} ${hy - 40}q30 44 8 100`]) { line(c, d, INK, 18); line(c, d, '#ffffff', 8); }
}

// ---- bridge club ----
function scoreCard(c, x, y, a, n) {
  put(c, x, y, 1, a, () => {
    shape(c, 'M-64 -82Q-64 -94 -52 -94H52Q64 -94 64 -82V48Q64 60 52 60H-52Q-64 60 -64 48Z', '#ffffff', 12);
    line(c, 'M-50 -80H50M-50 46H50', n < 10 ? '#8b92b5' : '#ee1c36', 8);
    c.textAlign = 'center'; words(c, String(n), 0, 17, 100, n < 10 ? '#7a35e0' : '#ee1c36'); c.textAlign = 'left';
  });
}
function judge(c, x, y, k, i, n) {
  const s = i < 2 ? -1 : 1, up = [s * 78, -522], rest = [-s * 66, -196], grumpy = n < 10;
  put(c, x, y, k, 0, () => skeleton(c, { hat: ['#ee1c36', '#12c4c9', '#ffd21f', '#7a4fb0'][i], swim: ['#12c4c9', '#ee1c36', '#7a4fb0', '#2f8f5a'][i], arms: s < 0 ? [up, rest] : [rest, up], hair: i === 1 ? 1 : 0 }));
  const cx = x + s * 78 * k, cy = y - 522 * k;
  scoreCard(c, cx, cy - 52, s * [7, 3][i === 1 || i === 2 ? 1 : 0], n);
  for (let j = -1; j <= 1; j++) limb(c, [[cx + j * 12, cy + 4], [cx + j * 12, cy - 6]], '#fff8e6', 9, 8);
  put(c, x, y - 376 * k, k, 0, () => {
    if (grumpy) { line(c, 'M-40 -30L-6 -12M40 -30L6 -12', INK, 11); line(c, 'M-24 40Q0 24 24 40', INK, 8); }
    else for (const d of [-1, 1]) oval(c, d * 36, 14, 10, 7, '#ff8a9a', 0);
  });
}
const teacup = (c, x, y, f) => put(c, x, y, 1, 0, () => {
  oval(c, 0, 0, 46, 11, '#ffffff', 8); line(c, 'M26 -34C50 -40 50 -8 24 -10', INK, 17); line(c, 'M26 -34C50 -40 50 -8 24 -10', f, 7);
  shape(c, 'M-30 -42H30C30 -12 16 -2 0 -2C-16 -2 -30 -12 -30 -42Z', f, 9); oval(c, 0, -42, 30, 8, '#c97b34', 7); line(c, 'M-22 -28Q0 -18 22 -28', '#ffffff', 6);
  line(c, 'M-6 -60q14 -14 0 -28t0 -28', '#ffffff', 9);
});
const playCard = (c, x, y, a, red) => put(c, x, y, 1, a, () => {
  shape(c, 'M-22 -32H22V32H-22Z', '#ffffff', 7);
  if (red) cast.heart(c, 0, -2, .48, '#ee1c36', 0); else shape(c, 'M0 -16C20 2 20 14 4 10L8 20H-8L-4 10C-20 14 -20 2 0 -16Z', INK, 0);
});
function bridge(c) {
  c.fillStyle = '#1a1b58'; c.fillRect(0, 0, 1000, 1000); oval(c, 500, 440, 520, 440, '#2c2f86', 0); oval(c, 500, 380, 380, 340, '#46549f', 0);
  c.globalAlpha = .18; flat(c, 'M400 0H600L800 800H200Z', '#dff1ff'); c.globalAlpha = 1;
  // ice walls
  for (const s of [-1, 1]) put(c, s < 0 ? 0 : 1000, 0, 1, 0, () => { shape(c, 'M-40 -20H70L40 160L80 300L30 470L66 640L26 800L-40 830Z', '#5b86cc', 12); line(c, 'M0 140L40 180M0 420L34 400M0 660L36 690', '#bfe6ff', 10); }, s < 0 ? 1 : -1);
  for (const [x, w, h] of [[56, 34, 120], [128, 22, 62], [250, 18, 40], [500, 26, 92], [458, 16, 46], [545, 17, 56], [752, 18, 40], [872, 22, 62], [944, 34, 130]]) icicle(c, x, -6, w, h);
  // floor
  shape(c, 'M-40 790Q240 744 500 778T1040 762V1040H-40Z', '#c9dcff', 12); flat(c, 'M0 880Q300 826 620 890T1000 862V1000H0Z', '#aec6f5');
  // the judges
  [[140, 10], [345, 10], [655, 10], [860, 4]].forEach(([x, n], i) => judge(c, x, 630, .8, i, n));
  // the table
  shadow(c, 500, 772, 480, 36);
  shape(c, 'M62 505H938L958 748Q900 778 846 750Q790 780 730 752Q672 782 614 752Q556 782 500 752Q444 782 386 752Q328 782 270 752Q210 780 154 750Q100 778 42 748Z', '#2f8f5a', 13);
  for (const x of [154, 270, 386, 614, 730, 846]) line(c, `M${x} 540L${x + (x - 500) * .03} 735`, '#1f6e47', 12);
  line(c, 'M58 700Q500 724 942 700', '#ffcf3f', 13);
  shape(c, 'M78 462H922L952 520Q500 540 48 520Z', '#3fae72', 13);
  // on the table: tea, cards, knitting
  teacup(c, 98, 504, '#ff9ac4'); teacup(c, 738, 500, '#12c4c9');
  for (const [x, y, a, red] of [[212, 494, -34, 1], [245, 488, -10, 0], [280, 490, 14, 1], [312, 500, 38, 0]]) playCard(c, x, y, a, red);
  // knitting, a scarf still on the needles
  const scarf = 'M802 492H884L894 650H816Z';
  shape(c, scarf, '#ff7a1a', 11); c.save(); c.clip(new Path2D(scarf)); for (let y = 522; y < 650; y += 40) flat(c, `M780 ${y}H910V${y + 18}H780Z`, '#ffe14d'); c.restore(); line(c, scarf, INK, 5);
  for (let x = 822; x < 892; x += 17) line(c, `M${x} 652v18`, INK, 7);
  for (const [x1, y1, x2, y2] of [[778, 520, 912, 452], [908, 520, 772, 456]]) { line(c, `M${x1} ${y1}L${x2} ${y2}`, INK, 17); line(c, `M${x1} ${y1}L${x2} ${y2}`, '#c5cbe0', 7); oval(c, x2, y2, 10, 10, '#ee1c36', 6); }
  oval(c, 912, 506, 34, 32, '#ff7a1a', 9); line(c, 'M884 496Q912 476 940 502M886 516Q916 500 942 518', '#ffb066', 6);
  // confetti from the gallery
  for (const [x, y, a, f] of [[70, 850, 20, '#ff3fa4'], [190, 920, -30, '#ffe14d'], [260, 820, 50, '#12c4c9'], [735, 835, -15, '#ff3fa4'], [850, 890, 35, '#c6ff2e'], [930, 815, -40, '#ffe14d'], [120, 978, 10, '#c6ff2e'], [318, 955, -55, '#ff3fa4'], [690, 912, 60, '#12c4c9']]) put(c, x, y, 1, a, () => shape(c, 'M-16 -7H16V7H-16Z', f, 6));
  // roses thrown for the star
  for (const [x, y, a] of [[165, 870, -70], [815, 940, 75]]) put(c, x, y, 1.2, a, () => { line(c, 'M0 10V74', INK, 14); line(c, 'M0 10V74', '#2f8f5a', 6); shape(c, 'M0 40Q22 26 30 40Q18 56 0 46Z', '#2f8f5a', 5); shape(c, 'M-24 -10C-30 22 30 22 24 -10L12 0L0 -16L-12 0Z', '#ee1c36', 8); line(c, 'M-10 6q10 8 20 -2', '#ff8d92', 5); });
  shadow(c, 500, 962, 170, 30);
  her(c, { gear: 0, heading: 0, hip: 106, hipX: 0, lean: 0, head: 5, look: 0, handLx: -80, handLy: -118, handRx: 80, handRy: -118, mouth: 'open', hairX: 0, hairUp: 14, stance: 18 }, 500, 958, 560);
  for (const [x, y, r] of [[268, 620, 26], [744, 640, 22], [300, 760, 16], [712, 778, 18]]) sparkle(c, x, y, r);
}

// ---- next stop ----
function squashed(c) {
  // hands flat on the glass, a face pushed hard against it
  oval(c, 0, 20, 112, 86, '#f0b48c', 11);
  shape(c, 'M-78 -56C-84 -130 84 -130 78 -56Z', '#7a5c4c', 11); shape(c, 'M-116 -60Q0 -88 116 -60Q120 -40 96 -42Q0 -62 -96 -42Q-120 -40 -116 -60Z', '#7a5c4c', 10); line(c, 'M-76 -72Q0 -92 76 -72', '#2f2540', 16);
  for (const s of [-1, 1]) { oval(c, s * 46, -10, 28, 31, '#fff', 8); oval(c, s * 34, -4, 10, 12, INK, 0); line(c, `M${s * 22} -44L${s * 72} -36`, '#4a2c2a', 11); }
  oval(c, 0, 30, 46, 33, '#ea8d74', 9); for (const s of [-1, 1]) oval(c, s * 17, 34, 8, 11, '#8a3d33', 0);
  shape(c, 'M0 60C-22 46 -58 54 -84 80C-46 90 -20 82 0 70C20 82 46 90 84 80C58 54 22 46 0 60Z', '#4a2c2a', 7);
  shape(c, 'M-40 88Q0 76 40 88Q30 106 0 104Q-30 106 -40 88Z', '#ffc2c2', 7);
  for (const s of [-1, 1]) put(c, s * 122, 56, 1, s * 16, () => { for (const x of [-22, -2, 18]) limb(c, [[x, 0], [x * 1.25, -40]], '#736c8f', 17, 11); limb(c, [[-s * 16, 16], [-s * 42, -2]], '#736c8f', 17, 11); oval(c, 0, 14, 32, 28, '#736c8f', 9); });
}
function train(c) {
  const body = 'M330 390Q330 322 410 322H1060V742H420Q330 742 330 660Z';
  shape(c, body, '#3456d8', 15);
  c.save(); c.clip(new Path2D(body));
  flat(c, 'M300 322H1100V366H300Z', '#8fb0ff'); flat(c, 'M300 636H1100V760H300Z', '#ee1c36'); flat(c, 'M300 636H1100V656H300Z', '#ffffff'); flat(c, 'M300 718H1100V760H300Z', '#b20c35');
  c.restore(); line(c, body, INK, 8);
  // driver's window and a lamp
  shape(c, 'M356 420Q358 390 392 390H440V540H356Z', '#bdf0ff', 11); line(c, 'M370 500L420 420', '#ffffff', 12);
  oval(c, 372, 688, 24, 24, '#fff6b0', 9);
  // the big window
  const win = 'M486 394Q486 362 518 362H842Q874 362 874 394V558Q874 590 842 590H518Q486 590 486 558Z';
  shape(c, win, '#bdf0ff', 14);
  c.save(); c.clip(new Path2D(win)); flat(c, 'M486 530H874V600H486Z', '#8fd0e8'); put(c, 680, 474, 1, -4, () => squashed(c)); c.restore();
  line(c, win, INK, 10);
  line(c, 'M510 444L556 388M516 486L534 464', '#ffffff', 12);
  oval(c, 792, 550, 34, 20, '#ffffff66', 0); oval(c, 792, 550, 15, 8, '#ffffff88', 0);
  // door
  shape(c, 'M906 394H1040V722H906Z', '#5b7ae8', 11); shape(c, 'M924 418H1020V560H924Z', '#bdf0ff', 9); line(c, 'M973 394V722', INK, 8);
}
function station(c) {
  // underground: a panelled ceiling with strip lights, and a wall of ice tiles below it
  c.fillStyle = '#34478f'; c.fillRect(0, 0, 1000, 1000);
  flat(c, 'M0 0H1000V26H0Z', '#2a3a7c'); for (let x = 60; x < 1000; x += 176) line(c, `M${x} 0V96`, '#22306a', 6);
  for (const x of [236, 764]) { flat(c, `M${x - 118} 96L${x - 170} 140H${x + 170}L${x + 118} 96Z`, '#ffffff'); c.beginPath(); c.roundRect(x - 118, 38, 236, 34, 17); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#fff6c9'; c.fill(); line(c, `M${x - 98} 50H${x + 60}`, '#ffffff', 7); }
  const wall = 'M-20 104H1020V780H-20Z';
  shape(c, wall, '#8fd0ee', 14);
  c.save(); c.clip(new Path2D(wall));
  for (let r = 0; r < 12; r++) for (let i = -1; i < 12; i++) { const x = i * 96 + (r % 2) * 48, y = 76 + r * 62; flat(c, `M${x + 5} ${y + 5}h86v52h-86Z`, ['#b4e4f8', '#a6dcf5', '#c4ecfb'][(i * 7 + r * 5 + 21) % 3]); line(c, `M${x + 14} ${y + 16}h22`, '#ffffff', 7); }
  flat(c, 'M-20 270H1020V306H-20Z', '#3456d8'); flat(c, 'M-20 306H1020V318H-20Z', '#ee1c36');
  c.restore(); shape(c, 'M-20 92H1020V114H-20Z', '#c5cbe0', 11);
  for (const [x, w, h] of [[24, 26, 100], [92, 16, 56], [330, 17, 52], [372, 24, 92], [624, 16, 46], [848, 18, 60], [914, 30, 116], [980, 20, 72]]) icicle(c, x, 106, w, h);
  // the clock, hung from the wall
  line(c, 'M506 100V150', INK, 16); oval(c, 506, 206, 68, 68, '#ffcf3f', 12); oval(c, 506, 206, 52, 52, '#ffffff', 7);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, `M${506 + Math.sin(a) * 40} ${206 - Math.cos(a) * 40}L${506 + Math.sin(a) * 46} ${206 - Math.cos(a) * 46}`, INK, 6); }
  line(c, 'M506 206L478 190M506 206L512 166', INK, 9); oval(c, 506, 206, 7, 7, '#ee1c36', 0);
  train(c);
  // the station sign: a snowy round badge
  line(c, 'M108 100V150M232 100V150', INK, 11);
  oval(c, 170, 232, 122, 122, '#ffe14d', 14); oval(c, 170, 232, 101, 101, '#5b2a86', 8);
  c.textAlign = 'center'; words(c, 'MIND', 170, 212, 66, '#ffffff'); words(c, 'THE', 170, 252, 40, '#ffffff'); words(c, 'GAP', 170, 312, 66, '#ffe14d'); c.textAlign = 'left';
  // the platform
  shape(c, 'M-20 752H1020V1040H-20Z', '#c9d4ea', 13); flat(c, 'M0 760H1000V784H0Z', '#8b92b5');
  for (const x of [80, 260, 440, 620, 800, 980]) line(c, `M${x} 788L${x + (x - 500) * .25} 900`, '#aab6d6', 7);
  line(c, 'M0 840H1000', '#aab6d6', 7);
  shape(c, 'M-20 912H1020V1020H-20Z', '#ffd23c', 11); line(c, 'M0 926H1000', '#ffffff', 10);
  for (let x = 22; x < 1000; x += 44) for (const y of [951, 979]) oval(c, x + (y > 960 ? 22 : 0), y, 8, 6, '#e0a21a', 0);
  // the bench and its passenger
  shadow(c, 822, 892, 172, 24);
  for (const x of [686, 950]) { line(c, `M${x} 700V886`, INK, 24); line(c, `M${x} 700V886`, '#6b6a8c', 11); }
  for (const y of [712, 756]) shape(c, `M668 ${y}H968Q980 ${y + 16} 968 ${y + 32}H668Q656 ${y + 16} 668 ${y}Z`, '#d9975a', 10);
  shape(c, 'M656 816H980V846H656Z', '#e8b278', 11);
  nisse(c, 756, 832, .72, 1);
  // suitcase
  shadow(c, 898, 902, 70);
  line(c, 'M874 808V790Q874 778 886 778H910Q922 778 922 790V808', INK, 18); line(c, 'M874 808V790Q874 778 886 778H910Q922 778 922 790V808', '#8a5236', 7);
  shape(c, 'M842 806H954Q968 806 968 820V884Q968 898 954 898H842Q828 898 828 884V820Q828 806 842 806Z', '#b5543c', 11);
  line(c, 'M858 808V896M938 808V896', '#7d3424', 11); oval(c, 898, 848, 22, 18, '#ffe14d', 7); shape(c, 'M890 866l30 -6l6 22l-30 6Z', '#12c4c9', 6);
  // the star, skiing along the platform
  shadow(c, 345, 858, 225, 28);
  her(c, { heading: 80, hip: 102, hipX: -4, lean: 7, head: -3, look: .6, twist: .4, handLx: -70, handLy: -36, handRx: 62, handRy: -12, poleL: -36, poleR: -6, hairX: -26, hairUp: 16, knee: 8, mouth: 'smile' }, 345, 848, 590);
}

export default [
  { id: 'gap1', name: 'Look down', hint: 'Someone waves from below.', heads: ['He waved first', 'Neighbours, but only just'], draw: lookDown },
  { id: 'gap2', name: 'Bridge club', hint: 'The old hands give points.', heads: ['10, 10, 10 and a 4', 'The judges are dead impressed'], draw: bridge },
  { id: 'gap3', name: 'Next stop', hint: 'They built a station down there.', heads: ['Mind the gap. We did.', 'Next stop: straight across'], draw: station }
];
