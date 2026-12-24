import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, R, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope } from '../sets.js';
import { isHim } from '../who.js';

const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123526', 0);
const ball = (c, x, y, r) => put(c, x, y, 1, 0, () => cast.snowball(c, r));

// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)
function hand(pose, side, x, y, h) {
  const p = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = p.lean * R, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = p.hipX + (side < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (side < 0 ? p.handLy : p.handRy) - y0, q = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * q) * h / 237, y + (y0 + dy * q) * h / 237];
}
const grip = (c, [x, y], k, a = 0) => put(c, x, y, k, a, () => { oval(c, 0, 0, 10, 10, '#ee1c36', 4); line(c, 'M-4 -4q6 -3 10 1M-5 2q6 -2 11 1', INK, 2.2); });

// the wall of a snow fort, feet at 0,0, and its flag
function wall(c, flag) {
  if (flag) { line(c, 'M-62 -52V-140', INK, 12); line(c, 'M-62 -52V-140', '#d9975a', 5); shape(c, 'M-62 -140L-12 -126L-62 -108Z', flag, 7); }
  shape(c, 'M-86 0V-52H-52V-68H-20V-52H20V-68H52V-52H86V0Q0 12 -86 0Z', '#ffffff', 9);
  line(c, 'M-82 -26H82M-38 -50V-28M20 -50V-28M-60 -24V0M-8 -24V4M46 -24V0', '#b9c8ee', 5);
}

const BLUE = [{ suit: '#3456d8', suit2: '#8fe0f0', pants: '#26326e', hat: 'beanie', hatC: '#3456d8', tash: 1 }, { suit: '#2f7de0', suit2: '#ffffff', pants: '#26326e', hat: 'band', hatC: '#8fe0f0', hair: '#e8c04a', mullet: 1 }, { suit: '#3456d8', suit2: '#ffffff', pants: '#3456d8', hat: 'cap', hatC: '#8fe0f0', skin: '#8d5a3c' }];
const ORANGE = [{ suit: '#ff7a1a', suit2: '#ffe14d', pants: '#8a3b1e', hat: 'band', hatC: '#ffe14d', hair: '#b4442a', mullet: 1 }, { suit: '#ff8f2b', suit2: '#ffffff', pants: '#8a3b1e', hat: 'beanie', hatC: '#ff7a1a', skin: '#a86b48', tash: 1 }, { suit: '#ff7a1a', suit2: '#ffffff', pants: '#ff7a1a', hat: 'cap', hatC: '#ffe14d', hair: '#3a2a22' }];

// ---- slow motion ----
function rippleBall(c, x, y, r, a) {
  put(c, x, y, 1, a, () => { // flying towards +x; the air it left behind is rippled
    for (let i = 3; i >= 1; i--) {
      const u = -r - 4 - i * r * .72, ry = r * (.62 + i * .22);
      c.globalAlpha = 1 - i * .2; c.beginPath(); c.ellipse(u, 0, r * .42, ry, 0, Math.PI * .42, Math.PI * 1.58);
      c.lineCap = 'round'; c.strokeStyle = '#0f4a5c'; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#e8fffb'; c.lineWidth = 7; c.stroke();
    }
    c.globalAlpha = 1; cast.snowball(c, r);
  });
}
// an adult stopped dead in the middle of a throw
function thrower(c, x, y, k, side, o, flag) {
  shadow(c, x, y + 4, 100 * k);
  put(c, x, y, k, 0, () => {
    put(c, 0, -34, 1, 0, () => { const q = { ...o, mouth: 'open', shades: '', lean: side * 10, arms: side > 0 ? [[-64, -184], [70, -124]] : [[-70, -124], [64, -184]] }; cast.person(c, q); put(c, side * 0, -86, 1, side * 10, () => oval(c, 0, -89, 11, 13, '#7a1230', 4)); });
    wall(c, flag);
  });
}
function slowmo(c) {
  c.fillStyle = '#1f7f8c'; c.fillRect(0, 0, 1000, 1000);
  oval(c, 500, 640, 760, 520, '#2f9c9c', 0); oval(c, 500, 690, 560, 370, '#55bcb0', 0);
  shape(c, 'M-40 680L140 440L300 610L520 420L720 620L880 470L1040 610V1040H-40Z', '#8fd6cc', 11);
  flat(c, 'M520 420L596 496L546 512L510 488L466 470ZM140 440L194 498L142 510L100 494ZM880 470L930 514L884 530L836 514Z', '#e3fbf6');
  shape(c, 'M-40 740Q250 690 520 730T1040 720V1040H-40Z', '#d5f3f0', 13);
  flat(c, 'M-40 880Q300 830 640 880T1040 870V1040H-40Z', '#bfe8e8');
  thrower(c, 128, 812, 1.38, 1, BLUE[0], '#3456d8');
  thrower(c, 874, 806, 1.38, -1, ORANGE[1], '#ff7a1a');
  // eleven shots
  for (const [x, y, r, a] of [[180, 108, 30, 8], [450, 78, 30, 166], [800, 100, 36, -12], [630, 235, 36, 14], [862, 268, 31, 190], [805, 385, 34, 160], [905, 160, 24, 170], [255, 232, 32, -16], [150, 372, 30, 14], [420, 205, 27, -4], [735, 575, 27, 100]]) rippleBall(c, x, y, r, a);
  // time has stopped round the boots
  for (const [rx, ry, al] of [[170, 36, .8], [245, 56, .55], [325, 80, .3]]) { c.globalAlpha = al; c.beginPath(); c.ellipse(548, 922, rx, ry, 0, 0, 7); c.lineWidth = 8; c.strokeStyle = '#1f7f8c'; c.stroke(); }
  c.globalAlpha = 1; shadow(c, 548, 930, 150, 30);
  her(c, { gear: 0, poles: 0, heading: 0, hip: 88, hipX: 14, lean: -30, head: 10, look: .5, stance: 25, knee: 17, handLx: -116, handLy: -14, handRx: 52, handRy: -92, mouth: 'smile', hairX: 16, hairUp: 10 }, 530, 925, 690);
}

// ---- friendly fire ----
function splat(c, x, y, r, a = 0) {
  put(c, x, y, r / 20, a, () => {
    shape(c, 'M-20 -6C-30 -16 -14 -24 -8 -18C-6 -30 12 -28 11 -17C22 -24 30 -8 20 -3C30 6 18 18 9 13C8 25 -8 24 -9 15C-20 22 -30 8 -19 3C-27 2 -26 -4 -20 -6Z', '#ffffff', 80 / r);
    flat(c, 'M17 2C22 10 12 15 7 11C6 19 -3 19 -6 14C6 12 12 8 17 2Z', '#c3d3f4'); oval(c, -6, -8, 5, 4, '#e6eeff', 0);
  });
}
function plastered(c, x, y, k) {
  shadow(c, x, y + 2, 66 * k);
  const pose = { hip: 26, lean: 0, head: 0, camX: 0, camY: -46, camRot: -7, handLx: -31, handLy: -42, handRx: 31, handRy: -46, hatRot: -4, mouth: 'open', stance: 19 };
  him(c, pose, x, y, k);
  // local units: feet 0,0; the face is centred on -118
  put(c, x, y, k, 0, () => {
    splat(c, -27, -74, 8, 20); splat(c, 30, -60, 7.5, -30); splat(c, 24, -27, 7, 40); splat(c, -24, -20, 6); splat(c, -37, -48, 5, 60); splat(c, 15, -10, 5, 15); splat(c, -30, -100, 4.5);
    // one squarely in the mouth, under the moustache
    splat(c, -23, -107, 5, 30); splat(c, 22, -105, 4.5, -20); ball(c, 0, -98, 8.5); line(c, 'M-12 -103.5Q-7 -108 0 -105Q7 -108 12 -103.5', '#4a2c2a', 4.6);
    // furious
    for (const s of [-1, 1]) line(c, `M${s * 2.5} -125L${s * 16} -131.5`, INK, 4.6);
    // the hat, heaped
    put(c, 0, -143, .8, 0, () => { shape(c, 'M-28 0C-40 -8 -28 -23 -18 -17C-22 -35 2 -41 9 -28C19 -38 36 -26 27 -16C42 -17 42 1 29 2C15 8 6 -3 -3 2C-13 7 -20 -2 -28 0Z', '#ffffff', 5); flat(c, 'M29 -2C38 -4 36 -15 26 -12C28 -3 8 -2 2 -6C8 3 22 2 29 -2Z', '#c3d3f4'); });
    // one square on the lens
    splat(c, 0, -46, 11.5, -15);
  });
  // steaming mad
  put(c, x - 50 * k, y - 160 * k, k, 0, () => { for (const a of [0, 90, 180, 270]) put(c, 0, 0, 1, a, () => { line(c, 'M4 -15Q4 -4 15 -4', INK, 8); line(c, 'M4 -15Q4 -4 15 -4', '#ee1c36', 3.5); }); });
}
// an adult with nothing whatsoever in their hands
function innocent(c, x, y, k, o, dir) {
  put(c, x, y, k, 0, () => {
    for (const s of [-1, 1]) limb(c, [[s * 26, -148], [s * 62, -116], [s * 16, -92]], o.suit, 20, 14);
    cast.person(c, { ...o, mouth: 'open', eyes: 0, shades: '', arms: [] });
    for (const s of [-1, 1]) { oval(c, s * 11, -196, 7, 8.5, '#fff', 3.6); oval(c, s * 11 + dir * 2.5, -200, 3, 3.6, INK, 0); line(c, `M${s * 4} -210q${s * 6} -5 ${s * 13} 0`, INK, 3.6); }
  });
}
function note(c, x, y, k, a) {
  put(c, x, y, k, a, () => { line(c, 'M11 0V-46Q18 -34 30 -30', INK, 13); oval(c, 0, 0, 15, 11, INK, 0, -.35); line(c, 'M11 -2V-46Q18 -34 30 -30', '#ffffff', 5); oval(c, 0, 0, 10, 7, '#ffffff', 0, -.35); });
}
function fortLine(c, x, y, k, team, flag, dir) {
  innocent(c, x - 58 * k, y - 14 * k, k, team[0], dir); innocent(c, x + 42 * k, y - 14 * k, k, team[1], dir);
  put(c, x - 40 * k, y, k, 0, () => wall(c)); put(c, x + 68 * k, y, k, 0, () => wall(c, flag));
}
function friendly(c) {
  slope(c, 0);
  line(c, 'M-40 700Q500 630 1040 700', '#cfdcf6', 14);
  // both teams, up on the ridge, having done nothing at all
  shape(c, 'M-40 462Q200 420 500 492T1040 462V1040H-40Z', '#f7fbff', 12);
  fortLine(c, 170, 440, 1.05, BLUE, '#3456d8', 1); fortLine(c, 850, 440, 1.05, ORANGE, '#ff7a1a', -1);
  note(c, 300, 196, 1.1, -12); note(c, 372, 128, .85, 14); note(c, 692, 150, .9, -10); note(c, 955, 165, 1.1, 12);
  // tracks in the snow, and spare shots lying about
  for (const [x, y] of [[440, 720], [478, 752], [446, 790], [486, 826], [930, 760], [896, 796], [934, 838]]) oval(c, x, y, 15, 8, '#cfdcf6', 0);
  for (const [x, y, r] of [[58, 960, 30], [112, 970, 22], [420, 968, 17], [455, 900, 24]]) ball(c, x, y, r);
  plastered(c, 235, 942, 3.35);
  shadow(c, 672, 946, 170, 30);
  her(c, { gear: 0, poles: 0, heading: 0, hip: 106, hipX: 0, lean: 4, head: -12, look: -.6, stance: 19, handLx: -88, handLy: -72, handRx: 86, handRy: -70, mouth: 'smile', hairX: 4 }, 672, 940, 660);
}

// ---- peace prize ----
function bearer(c, x, y, k, o, arms, head = 0) {
  shadow(c, x, y, 62 * k); put(c, x, y, k, 0, () => cast.person(c, { ...o, head, mouth: 'grin', shades: '', arms, feet: [[-30, 0], [30, 0]] }));
}
function sledge(c) {
  // runners, curled up at both ends
  const run = 'M196 606C132 590 126 706 214 708H786C874 706 868 590 804 606';
  line(c, run, INK, 34); line(c, run, '#ee1c36', 18);
  for (const x of [290, 430, 570, 710]) { line(c, `M${x} 660V708`, INK, 28); line(c, `M${x} 660V708`, '#b06a35', 13); }
  shape(c, 'M222 626Q500 608 778 626L800 668Q500 690 200 668Z', '#d9975a', 13);
  flat(c, 'M204 660Q500 681 796 660L800 668Q500 690 200 668Z', '#a8683a'); line(c, 'M236 638Q500 622 764 638M218 653Q500 640 782 653', '#a8683a', 6);
}
function dove(c, x, y, k) {
  put(c, x, y, k, -6, () => {
    shape(c, 'M-10 -14C-20 -70 -60 -92 -96 -88C-80 -74 -84 -66 -70 -62C-76 -50 -62 -42 -52 -40C-56 -28 -40 -20 -24 -10Z', '#dfe8fb', 9);
    shape(c, 'M-62 6L-116 -6L-100 14L-118 30L-58 28Z', '#ffffff', 9);
    shape(c, 'M-70 12C-48 -18 0 -20 26 -12C30 -40 66 -40 70 -16C70 4 56 8 50 20C34 50 -36 52 -70 12Z', '#ffffff', 10);
    shape(c, 'M-8 -6C-6 -62 24 -94 64 -100C54 -84 60 -76 46 -68C54 -56 42 -46 32 -44C38 -30 24 -14 14 2Z', '#ffffff', 9);
    line(c, 'M16 -36L44 -62M4 -18L30 -32', '#b9c8ee', 5);
    shape(c, 'M67 -22L90 -14L66 -6Z', '#ff9d1f', 6); oval(c, 50, -20, 4.5, 5, INK, 0);
    // a sprig of spruce
    line(c, 'M78 -10Q96 14 102 52', INK, 12); line(c, 'M78 -10Q96 14 102 52', '#8a5236', 5);
    for (const [u, v] of [[86, 4], [95, 20], [100, 36], [102, 52]]) for (const s of [-1, 1]) { line(c, `M${u} ${v}l${s * 17} 13`, INK, 12); line(c, `M${u} ${v}l${s * 17} 13`, '#2f8f5a', 6); }
  });
}
function whiteFlag(c, x, y, s, len) {
  line(c, `M${x} ${y}V${y - len}`, INK, 20); line(c, `M${x} ${y}V${y - len}`, '#d9975a', 8);
  shape(c, `M${x} ${y - len}c${s * 40} -20 ${s * 70} 18 ${s * 118} 0q${-s * 12} 40 0 78c${-s * 48} 18 ${-s * 78} -20 ${-s * 118} 0Z`, '#ffffff', 10);
  line(c, `M${x + s * 40} ${y - len + 8}q${s * 8} 30 0 58M${x + s * 82} ${y - len + 12}q${s * 8} 26 0 52`, '#cfdcf6', 7); oval(c, x, y - len - 8, 11, 11, '#ffd23c', 7);
}
function prize(c, [x, y], k) {
  put(c, x, y, k, -6, () => {
    // a foot held in the fist, and a very large golden snowball on top
    shape(c, 'M-10 14L-6 -20H6L10 14Z', '#e0a21a', 4.5); shape(c, 'M-19 13H19L22 25H-22Z', '#8a5236', 4.5); shape(c, 'M-21 -30Q0 -12 21 -30L17 -18Q0 -8 -17 -18Z', '#ffd23c', 4.5);
    oval(c, 0, -52, 28, 28, '#ffd23c', 5); flat(c, 'M24 -62C34 -40 14 -22 -10 -28C10 -32 22 -44 24 -62Z', '#e0a21a'); oval(c, -10, -64, 8, 6, '#fff6b0', 0, -.6);
    line(c, 'M-18 -46q6 8 14 6', '#e0a21a', 3);
    for (const [u, v, r] of [[36, -70, 9], [-38, -40, 7], [-36, -68, 6]]) flat(c, `M${u} ${v - r}Q${u + 1.5} ${v - 1.5} ${u + r} ${v}Q${u + 1.5} ${v + 1.5} ${u} ${v + r}Q${u - 1.5} ${v + 1.5} ${u - r} ${v}Q${u - 1.5} ${v - 1.5} ${u} ${v - r}Z`, '#fff');
  });
}
const confetti = (c, list) => list.forEach(([x, y], i) => put(c, x, y, 1, i * 47, () => { c.fillStyle = ['#ff3fa4', '#12c4c9', '#c6ff2e', '#ffe14d', '#7a35e0', '#ee1c36'][i % 6]; c.fillRect(-12, -7, 24, 14); }));
function peace(c) {
  slope(c, 0);
  shape(c, 'M-40 760Q500 690 1040 760V1040H-40Z', '#eef4ff', 12);
  // a fort for each side, truce flags flying
  whiteFlag(c, 52, 700, 1, 300); whiteFlag(c, 948, 700, -1, 300);
  put(c, 62, 760, 1.25, 0, () => wall(c, '#3456d8')); put(c, 938, 760, 1.25, 0, () => wall(c, '#ff7a1a'));
  put(c, 850, 215, 1, 0, () => dove(c, 0, 0, 1), -1);
  confetti(c, [[60, 60], [150, 320], [250, 60], [300, 250], [80, 250], [220, 420], [700, 60], [780, 40], [950, 50], [910, 330], [760, 300], [950, 320], [690, 190], [820, 420], [120, 500], [885, 505], [330, 130], [640, 90], [230, 550], [770, 560]]);
  // the two on the far side of the sledge
  bearer(c, 366, 928, 1.2, ORANGE[2], [[-50, -236], [46, -236]], 8); bearer(c, 634, 928, 1.2, BLUE[2], [[-46, -236], [50, -236]], -8);
  put(c, 0, -18, 1, 0, () => sledge(c));
  // and the three in front, both colours, hands round the edge
  const front = [[222, 985, BLUE[1], [[-44, -250], [52, -250]], -6], [778, 985, ORANGE[0], [[-52, -250], [44, -250]], 6], [500, 992, ORANGE[1], [[-58, -262], [58, -262]], 0]];
  for (const [x, y, o, arms, head] of front) {
    bearer(c, x, y, 1.28, o, arms, head);
    for (const [ax, ay] of arms) { const u = x + ax * 1.28, v = y + ay * 1.28; oval(c, u, v, 19, 17, '#4b2fa8', 9); line(c, `M${u - 9} ${v - 6}H${u + 9}M${u - 9} ${v + 3}H${u + 9}`, INK, 3.5); }
  }
  shadow(c, 500, 628, 170, 20);
  const pose = { gear: 0, poles: 0, heading: 0, hip: 106, hipX: 0, lean: 3, head: -6, look: .2, stance: 20, handLx: -82, handLy: -74, handRx: 60, handRy: -126, mouth: 'open', hairX: -6, hairUp: 14 };
  const tall = isHim() ? 535 : 560; // he stands taller: keep his hair in the picture
  her(c, pose, 500, 630, tall);
  const h = hand(pose, -1, 500, 630, tall), s = tall / 237;
  prize(c, h, s); grip(c, h, s, -10);
  // wave marks
  const w = hand(pose, 1, 500, 630, tall); for (const r of [44, 68]) { c.beginPath(); c.arc(w[0], w[1], r, -.6, .35); c.lineWidth = 10; c.lineCap = 'round'; c.strokeStyle = INK; c.stroke(); }
}

export default [
  { id: 'snowball1', name: 'Slow motion', hint: 'They all missed.', heads: ['Eleven shots. Eleven misses.', 'Time slowed down. So did they.'], draw: slowmo },
  { id: 'snowball2', name: 'Friendly fire', hint: 'They hit somebody else.', heads: ['Every single one hit him', 'Direct hit. Wrong target.'], draw: friendly },
  { id: 'snowball3', name: 'Peace prize', hint: 'Carried home by both sides.', heads: ['Both sides claim the victory', 'And the prize goes to... no comment'], draw: peace }
];
