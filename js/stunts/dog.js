import Skier from '../skier.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, words } from '../art.js';
import { her, slope } from '../sets.js';
import { isHim } from '../who.js';

const FUR = '#a9622f', FUR2 = '#8a4d22', WHITE = '#fff7ea', EAR = '#5b3522', PINK = '#ff6f86', SHADE = '#c3d6f5';
const shade = (c, x, y, rx, ry = rx * .2) => oval(c, x, y, rx, ry, SHADE, 0);
const centred = (c, ...a) => { c.textAlign = 'center'; words(c, ...a); c.textAlign = 'left'; };
const fir = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-12 0V-30H12V0Z', '#7a4a2c', 8); shape(c, 'M0 -200L48 -124H26L64 -74H36L78 -22Q0 -4 -78 -22L-36 -74H-64L-26 -124H-48Z', '#2fae7e', 10); flat(c, 'M0 -200L26 -158Q10 -150 2 -160Q-10 -148 -26 -158Z', '#fff'); flat(c, 'M0 -190L48 -124H26L64 -74H36L78 -22Q50 -16 22 -14Q38 -90 0 -190Z', '#1f8a64'); });

// where the star's hands really end up: the same reach rule as the rig
function hands(pose, X, Y, h) {
  const p = { ...Skier.POSES.pose, ...pose }, he = isHim(), k = h / 237, a = p.lean * Math.PI / 180;
  return [-1, 1].map(s => {
    const sx = s * (he ? 32.5 : 20), sy = he ? -56 : -60.5, x0 = p.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -p.hip + sx * Math.sin(a) + sy * Math.cos(a);
    let dx = p.hipX + (s < 0 ? p.handLx : p.handRx) - x0, dy = -p.hip + (s < 0 ? p.handLy : p.handRy) - y0; const d = Math.hypot(dx, dy); if (d > 76) { dx *= 76 / d; dy *= 76 / d; }
    return [X + (x0 + dx) * k, Y + (y0 + dy) * k];
  });
}

// ---- St Bernards, seen from the front. Head centred on 0,0, about 140 wide ----
const ear = (c, s, a) => put(c, s * 46, -34, 1, -s * a, () => shape(c, `M${-s * 6} -16C${s * 34} -26 ${s * 52} 20 ${s * 40} 58C${s * 32} 80 ${s * 4} 68 ${-s * 2} 40C${-s * 8} 18 ${-s * 14} -6 ${-s * 6} -16Z`, EAR, 9));
function head(c, { eyes = 'open', look = [0, 0], tongue = 1, drool = 0, earL = 0, earR = 0, mouth = 'happy' } = {}) {
  const skull = 'M-64 -6C-66 -86 66 -86 64 -6C68 40 40 62 0 62C-40 62 -68 40 -64 -6Z';
  shape(c, skull, WHITE, 11);
  flat(c, 'M-61 -18C-58 -62 -34 -68 -16 -66C-8 -44 -8 -12 -24 8C-42 22 -62 8 -61 -18ZM61 -18C58 -62 34 -68 16 -66C8 -44 8 -12 24 8C42 22 62 8 61 -18Z', FUR);
  ear(c, -1, earL); ear(c, 1, earR);
  if (tongue) { shape(c, 'M-15 34C-22 70 -8 86 3 84C17 82 22 66 15 34Z', PINK, 8); line(c, 'M1 46V68', '#d13a58', 5); }
  shape(c, 'M0 0C24 -8 46 6 46 26C46 46 20 48 0 38C-20 48 -46 46 -46 26C-46 6 -24 -8 0 0Z', WHITE, 8);
  if (mouth === 'proud') line(c, 'M-22 30Q-10 40 0 28Q10 40 22 30', INK, 6); else line(c, 'M0 18V30M-28 30Q-14 44 0 30Q14 44 28 30', INK, 6);
  oval(c, 0, 9, 18, 13, INK, 0); oval(c, -6, 4, 6, 3.5, '#6b6a8c', 0);
  for (const s of [-1, 1]) {
    if (eyes === 'closed') line(c, `M${s * 14} -20Q${s * 27} -34 ${s * 40} -20`, INK, 7);
    else if (eyes === 'sleep') line(c, `M${s * 14} -24Q${s * 27} -13 ${s * 40} -24`, INK, 7);
    else { oval(c, s * 26, -23, 14, 16, '#fff', 6); oval(c, s * 26 + look[0], -23 + look[1], 8, 9.5, INK, 0); oval(c, s * 26 + look[0] + 3, -26 + look[1], 3, 3, '#fff', 0); }
  }
  if (drool) shape(c, 'M28 38C24 56 20 66 28 72C38 76 40 62 36 50L34 38Z', '#bdf0ff', 5);
}
const barrel = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-34 -20C-42 -8 -42 8 -34 20H34C42 8 42 -8 34 -20Z', '#b06a35', 8); line(c, 'M-19 -20V20M19 -20V20', '#6b6a8c', 8); flat(c, 'M-5 -13H5V-5H13V5H5V13H-5V5H-13V-5H-5Z', '#fff'); });
const paw = (c, x, y, rx = 22, ry = 15, a = 0) => put(c, x, y, 1, a, () => { oval(c, 0, 0, rx, ry, WHITE, 9); line(c, `M${-rx * .3} ${ry * .25}V${ry * .75}M${rx * .3} ${ry * .25}V${ry * .75}`, INK, 4.5); });
const collar = (c, y, w) => { const d = `M${-w} ${y - 12}Q0 ${y + 14} ${w} ${y - 12}`; line(c, d, INK, 22); line(c, d, '#ee1c36', 12); };
// a grown dog sitting, feet at 0,0, about 250 tall
function sitting(c, face = {}, tilt = 0, extra) {
  shape(c, 'M66 -34C124 -20 140 -66 118 -84C112 -60 92 -54 64 -62Z', FUR, 10);
  for (const s of [-1, 1]) { shape(c, `M${s * 34} -96C${s * 96} -100 ${s * 108} -30 ${s * 76} -6L${s * 30} -8Z`, FUR, 11); paw(c, s * 76, -12, 29, 14); }
  shape(c, 'M-56 -8C-70 -90 -54 -160 0 -160C54 -160 70 -90 56 -8Q0 8 -56 -8Z', FUR, 11);
  flat(c, 'M-30 -146C-48 -100 -36 -54 0 -36C36 -54 48 -100 30 -146Z', WHITE);
  for (const s of [-1, 1]) { const d = `M${s * 27} -76L${s * 29} -16`; line(c, d, INK, 44); line(c, d, WHITE, 24); paw(c, s * 30, -13, 24, 15); }
  collar(c, -128, 46); barrel(c, 0, -100, .95); put(c, 0, -176, 1, tilt, () => head(c, face)); extra?.();
}
// a puppy: all head and paws. Feet at 0,0, about 175 tall
function puppy(c, face = {}, tilt = 0, arms = 0) {
  shape(c, 'M34 -30C68 -26 84 -48 76 -68C68 -54 56 -48 38 -52Z', FUR, 9);
  for (const s of [-1, 1]) { oval(c, s * 40, -34, 27, 30, FUR, 10); paw(c, s * 44, -10, 25, 15); }
  shape(c, 'M-40 -14C-50 -66 -34 -96 0 -96C34 -96 50 -66 40 -14Q0 2 -40 -14Z', FUR, 10);
  flat(c, 'M-22 -82C-32 -54 -22 -30 0 -22C22 -30 32 -54 22 -82Z', WHITE);
  if (!arms) for (const s of [-1, 1]) { const d = `M${s * 17} -46L${s * 18} -14`; line(c, d, INK, 33); line(c, d, WHITE, 15); paw(c, s * 19, -11, 19, 14); }
  collar(c, -76, 30); barrel(c, 0, -52, .62); put(c, 0, -120, 1, tilt, () => head(c, face));
}

const cloud = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-90 20C-124 20 -122 -26 -82 -24C-80 -62 -22 -70 -4 -40C20 -68 76 -54 72 -18C112 -24 122 20 86 20Z', '#fff', 9); });

// ---- 1: walkies ----
const puff = (c, pts) => { for (const [x, y, r] of pts) { oval(c, x, y, r, r, null, 10); } for (const [x, y, r] of pts) oval(c, x, y, r, r, '#fff', 0); };
// side view at full gallop, facing right, feet around 0,0
function galloping(c) {
  const leg = (d, x, y, a, f) => { line(c, d, INK, 46); line(c, d, f, 26); paw(c, x, y, 21, 15, a); };
  shape(c, 'M-92 -116C-124 -140 -160 -132 -176 -182C-138 -170 -112 -170 -76 -142Z', FUR, 11); flat(c, 'M-176 -182C-162 -178 -150 -172 -140 -168Q-150 -156 -162 -156Z', WHITE);
  leg('M-44 -78L-92 -50L-132 -66', -140, -68, 25, '#d9ccba'); leg('M50 -82L106 -56L150 -74', 158, -78, -30, '#d9ccba');
  shape(c, 'M-108 -104C-112 -156 -40 -150 10 -142C60 -168 116 -150 108 -100C100 -54 40 -52 -6 -58C-60 -46 -106 -62 -108 -104Z', FUR, 12);
  flat(c, 'M-60 -66C-20 -80 34 -86 80 -130C108 -128 110 -96 96 -76C60 -52 20 -56 -6 -60C-28 -56 -46 -58 -60 -66Z', WHITE);
  leg('M-72 -88L-78 -34L-126 -12', -136, -12, 15, WHITE); leg('M70 -84L98 -32L142 -18', 152, -18, -18, WHITE);
  put(c, 100, -168, 1, 0, () => {
    shape(c, 'M20 -58C16 -96 -10 -112 -42 -112C-32 -100 -30 -90 -30 -82C-40 -80 -46 -74 -48 -66C-26 -60 -14 -44 4 -40Z', EAR, 10);
    shape(c, 'M-30 -30C-28 -74 52 -78 56 -30C86 -28 108 -12 100 14C90 40 34 40 4 34C-30 28 -32 0 -30 -30Z', WHITE, 12);
    flat(c, 'M-27 -34C-22 -64 0 -70 18 -68C16 -44 2 -12 -22 8C-30 -4 -29 -18 -27 -34Z', FUR); flat(c, 'M38 -66C50 -60 54 -46 54 -34C44 -34 36 -48 38 -66Z', FUR);
    shape(c, 'M38 30C24 58 2 66 -10 62C-4 82 30 88 52 70C64 58 68 44 68 32Z', PINK, 8); line(c, 'M54 40Q42 62 18 68', '#d13a58', 5);
    line(c, 'M28 16Q56 38 96 16', INK, 7); oval(c, 98, -12, 16, 13, INK, 0); oval(c, 94, -17, 5, 3, '#6b6a8c', 0);
    oval(c, 24, -32, 14, 17, '#fff', 6); oval(c, 29, -31, 7, 9, INK, 0); oval(c, 31, -34, 2.5, 2.5, '#fff', 0); line(c, 'M6 -58Q22 -68 40 -58', INK, 6);
    shape(c, 'M-4 -50C-30 -82 -58 -74 -86 -94C-86 -72 -78 -64 -66 -60C-76 -54 -78 -44 -76 -36C-52 -36 -30 -18 -6 -22C12 -26 12 -42 -4 -50Z', EAR, 10);
  });
  const d = 'M62 -138Q80 -108 124 -122'; line(c, d, INK, 24); line(c, d, '#ee1c36', 13);
  barrel(c, 112, -94, 1);
}
function snowman(c) {
  oval(c, 0, -52, 62, 54, '#fff', 11); flat(c, 'M44 -90C66 -50 40 -6 0 -4C36 -24 50 -52 44 -90Z', '#cfdcf6'); oval(c, 0, -128, 44, 40, '#fff', 11);
  for (const s of [-1, 1]) { line(c, `M${s * 52} -74L${s * 108} -134M${s * 92} -117l${s * 26} 2`, INK, 9); oval(c, s * 15, -140, 11, 12, '#fff', 5); oval(c, s * 15, -140, 4, 4.5, INK, 0); line(c, `M${s * 6} -160L${s * 26} -168`, INK, 6); }
  oval(c, 0, -106, 10, 13, INK, 0); shape(c, 'M-4 -128L-46 -114L0 -118Z', '#ff8c2b', 6); for (const y of [-68, -44]) oval(c, 0, y, 6, 6, INK, 0);
  put(c, 24, -216, 1, 22, () => { shape(c, 'M-28 -44H28V6H-28Z', '#3b3a55', 9); shape(c, 'M-46 4H46V18H-46Z', '#3b3a55', 8); flat(c, 'M-26 -8H26V2H-26Z', '#ee1c36'); });
  for (const x of [-34, 58]) line(c, `M${x} -186l${x < 0 ? -8 : 10} -20`, INK, 8);
}
function walkies(c) {
  slope(c, 0); cloud(c, 520, 110, 1); cloud(c, 850, 250, .75); fir(c, 70, 640, 1.2); fir(c, 180, 600, .75); fir(c, 950, 640, 1);
  // the snowman who was having a nice quiet day
  shade(c, 800, 600, 100); put(c, 800, 598, 1.25, 8, () => snowman(c));
  // the picnic that was
  put(c, 500, 610, 1, -30, () => { shape(c, 'M-70 -50H70L54 34H-54Z', '#d9975a', 11); line(c, 'M-62 -24H62M-58 4H58M-30 -46L-22 30M30 -46L22 30', '#a8683a', 7); line(c, 'M-60 -50Q0 -130 60 -50', INK, 20); line(c, 'M-60 -50Q0 -130 60 -50', '#a8683a', 9); });
  put(c, 438, 470, 1.15, -18, () => { shape(c, 'M-46 30L40 -44L52 4V30Z', '#ffd23c', 9); shape(c, 'M-46 30H52V52H-46Z', '#e8a825', 9); for (const [x, y, r] of [[14, -2, 9], [-12, 18, 6], [34, 16, 7]]) oval(c, x, y, r, r, '#e8a825', 4); });
  cast.mug(c, 578, 500, 2, 46); put(c, 608, 390, 1, 25, () => { shape(c, 'M-44 6Q-44 -30 0 -30Q44 -30 44 6Z', '#e3a85a', 9); shape(c, 'M-48 6H48L38 20H-38Z', '#c6ff2e', 7); shape(c, 'M-44 20H44Q40 36 0 36Q-40 36 -44 20Z', '#e3a85a', 9); });
  put(c, 500, 310, 1, -40, () => { line(c, 'M-34 0H34', INK, 34); line(c, 'M-34 0H34', '#d5453a', 19); line(c, 'M-24 -5H16', '#ff8d92', 5); });
  for (const y of [690, 760]) line(c, `M430 ${y}h${y - 560}`, '#cfdcf6', 14);
  shade(c, 275, 952, 240, 30); shade(c, 710, 940, 220, 26);
  // snow thrown up behind the skis
  puff(c, [[60, 912, 46], [28, 858, 34], [104, 944, 36], [32, 956, 42], [76, 810, 20], [34, 772, 13], [134, 880, 24]]);
  for (const [x, y] of [[96, 735], [50, 700], [150, 800], [24, 640]]) oval(c, x, y, 9, 9, '#fff', 7);
  put(c, 682, 924, 1.5, -3, () => galloping(c));
  puff(c, [[505, 930, 24], [470, 946, 18], [538, 950, 16]]);
  const X = 335, Y = 930, H = 690, pose = { ...Skier.POSES.pose, poles: 0, heading: 38, hip: 92, hipX: -12, lean: -15, twist: .3, head: 10, look: .6, knee: 9, footLx: 6, footRx: 22, footRy: -4, handLx: -92, handLy: -104, handRx: 60, handRy: -26, hairX: -24, hairUp: 34, mouth: 'open' };
  her(c, pose, X, Y, H);
  // the lead, dead straight from the collar to the handle
  const [l, r] = hands(pose, X, Y, H), cx = 682 + 108 * 1.5, cy = 924 - 120 * 1.5, mx = r[0], my = r[1]; // one hand on the lead, the other up for balance
  put(c, mx, my, 1, 0, () => { line(c, 'M-10 -34L10 34', INK, 30); line(c, 'M-10 -34L10 34', '#ffd84a', 16); }); line(c, `M${mx} ${my}L${cx} ${cy}`, INK, 21); line(c, `M${mx} ${my}L${cx} ${cy}`, '#ee1c36', 10); oval(c, cx, cy, 13, 13, '#ffd23c', 7);
  for (const [x, y] of [r]) { oval(c, x, y, 22, 22, '#ee1c36', 9); line(c, `M${x - 9} ${y - 9}q9 -5 16 0`, '#ff8d92', 6); }
}

// ---- 2: puppy pile ----
const zed = (c, x, y, k) => centred(c, 'Z', x, y, k, '#fff');
function pile(c) {
  slope(c, 0); cloud(c, 420, 105, 1); cloud(c, 650, 250, .6); fir(c, 60, 610, 1.3); fir(c, 190, 570, .8); fir(c, 945, 600, 1.15);
  // proud parent, keeping an eye on the rescue
  shade(c, 800, 682, 190, 30); put(c, 800, 682, 2.15, 0, () => sitting(c, { eyes: 'closed', mouth: 'proud', tongue: 0 }, -6));
  // the back row of rescuers
  shade(c, 130, 726, 100); put(c, 130, 722, 1.2, -6, () => puppy(c, { look: [4, 2] }, -10));
  shade(c, 948, 645, 80); put(c, 948, 643, 1.1, -5, () => puppy(c, { look: [-5, 2], tongue: 0 }, -16));
  flat(c, 'M-10 850Q180 800 330 880T650 880T1010 830V1000H-10Z', '#e6eefc');
  shade(c, 92, 872, 90); put(c, 92, 868, 1.2, 5, () => puppy(c, { look: [6, -3] }, 14));
  shade(c, 500, 934, 320, 40);
  const X = 505, Y = 925, H = 770, pose = { ...Skier.POSES.crash, gear: 0, hat: 0, stars: 0, puff: 0, mouth: 'open', head: 5, look: 0, glasses: 0, hairX: 4, hairUp: -6, handLx: -68, handLy: 2, handRx: 72, handRy: -92 };
  const [l, r] = hands(pose, X, Y, H), he = isHim();
  const top = Y - 25 * H / 237 - (he ? 84 : 76) * H / 237 - 62 * H / 237;
  // those beside the star come first, so that a leap to the next photo passes in front of them
  // one licking a cheek, standing on a colleague
  const cheek = [X - (he ? 24 : 17) * H / 237, top + 62 * H / 237 - 8];
  const px = cheek[0] - 142, py = cheek[1] + 112;
  shade(c, px - 20, 832, 100); put(c, px - 20, 828, 1.2, -6, () => puppy(c, { look: [3, -7], tongue: 0 }, -4));
  put(c, px, py, 1.05, 10, () => puppy(c, { eyes: 'closed', tongue: 0 }, 6));
  // one asleep on its back, paws in the air
  shade(c, 880, 920, 125); put(c, 882, 736, 1.1, 176, () => puppy(c, { eyes: 'sleep' }, -8));
  zed(c, 806, 722, 44); zed(c, 842, 690, 62);
  her(c, pose, X, Y, H);
  // one on the head: paws over the hair, nowhere near the face
  put(c, X + 12, top + 24, .9, 7, () => {
    oval(c, 0, -34, 56, 36, FUR, 10); shape(c, 'M44 -44C76 -44 88 -70 78 -88C72 -72 60 -66 42 -66Z', FUR, 9);
    for (const s of [-1, 1]) paw(c, s * 50, -2, 22, 15, s * 20); put(c, -4, -62, .86, -8, () => head(c, { look: [0, 5] })); for (const s of [-1, 1]) paw(c, -4 + s * 24, -6, 18, 13);
  });
  // one hanging from the raised arm, paws hooked over it
  const gx = r[0] - 30, gy = r[1] + 24;
  put(c, gx, gy, 1, 0, () => {
    for (const s of [-1, 1]) { const d = `M${s * 30} 112Q${s * 58} 50 ${s * 24} 4`; line(c, d, INK, 36); line(c, d, FUR, 18); }
    put(c, 8, 140, .9, -8, () => {
      shape(c, 'M-44 -28C-48 40 -24 62 4 62C32 62 50 38 44 -28Z', FUR, 10); flat(c, 'M-22 0C-30 30 -14 50 4 52C22 50 36 30 26 0Z', WHITE);
      for (const s of [-1, 1]) paw(c, s * 28 + 2, 62, 18, 22, -s * 8);
    });
    put(c, 4, 82, .82, 10, () => head(c, { look: [-4, -6], tongue: 0 }));
    for (const s of [-1, 1]) paw(c, s * 24, 2, 20, 17);
  });
  // one chewing the mitten
  shade(c, l[0] - 62, 962, 90); put(c, l[0] - 62, 966, 1.1, 10, () => puppy(c, { eyes: 'closed', tongue: 0 }, 16));
  // one who just wants to sit close
  shade(c, 520, 985, 110); put(c, 520, 984, 1.15, -4, () => puppy(c, { look: [2, -6] }, 6));
  const tx = px + 34, ty = cheek[1] + 8;
  shape(c, `M${tx} ${ty - 6}C${tx + 34} ${ty - 2} ${cheek[0] - 32} ${cheek[1] - 30} ${cheek[0] - 6} ${cheek[1] - 24}C${cheek[0] + 14} ${cheek[1] - 16} ${cheek[0] + 2} ${cheek[1] + 6} ${cheek[0] - 18} ${cheek[1] + 4}C${cheek[0] - 34} ${cheek[1] + 6} ${tx + 36} ${ty + 34} ${tx} ${ty + 20}Z`, PINK, 9);
  put(c, l[0], l[1], 1, -25, () => { shape(c, 'M-20 -22C14 -34 40 -16 36 6C32 28 6 30 -18 20Z', '#ee1c36', 9); shape(c, 'M-34 -18H-16V20H-34Z', '#fff', 8); });
  for (const [x, y] of [[l[0] - 46, l[1] - 30], [l[0] - 58, l[1]]]) line(c, `M${x} ${y}l-20 -8`, INK, 7);
}

// ---- 3: the dog show ----
function rosette(c, x, y, k, text, f, f2) {
  put(c, x, y, k, 0, () => {
    for (const s of [-1, 1]) shape(c, `M${s * 8} 30L${s * 14} 156L${s * 36} 134L${s * 60} 148L${s * 50} 30Z`, f, 9);
    let d = ''; for (let i = 0; i < 32; i++) { const r = i % 2 ? 76 : 90, a = i * Math.PI / 16; d += `${i ? 'L' : 'M'}${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`; }
    shape(c, d + 'Z', f, 10); oval(c, 0, 0, 62, 62, f2, 7); oval(c, 0, 0, 50, 50, '#fff', 0); centred(c, text, 0, 19, 56, f);
  });
}
const biscuit = (c, x, y, k, a) => put(c, x, y, k, a, () => { shape(c, 'M-26 -9C-52 -30 -58 6 -38 4C-52 26 -26 34 -20 10H20C26 34 52 26 38 4C58 6 52 -30 26 -9Z', '#e3a85a', 9); for (const x of [-10, 4, 16]) oval(c, x, 0, 3, 3, '#a8683a', 0); });
const cup = (c, x, y, k, a) => put(c, x, y, k, a, () => {
  for (const s of [-1, 1]) { const d = `M${s * 34} -108C${s * 74} -112 ${s * 66} -56 ${s * 26} -54`; line(c, d, INK, 25); line(c, d, '#ffcf3f', 11); }
  shape(c, 'M-13 -36H13V8H-13Z', '#ffcf3f', 9); shape(c, 'M-30 6H30L36 30H-36Z', '#b97a12', 9); shape(c, 'M-44 -124H44C44 -62 24 -34 0 -34C-24 -34 -44 -62 -44 -124Z', '#ffcf3f', 10); flat(c, 'M22 -118H38C36 -76 24 -50 6 -42C22 -64 24 -90 22 -118Z', '#d9940f'); line(c, 'M-28 -108Q-26 -76 -14 -58', '#fff6b0', 9); oval(c, 0, -124, 44, 10, '#ffe680', 8);
});
function poodle(c) { // facing right, nose in the air
  const F = '#ffb6d6', D = '#ff8fc0', ball = (x, y, rx, ry = rx) => { oval(c, x, y, rx, ry, F, 9); line(c, `M${x - rx * .45} ${y + ry * .35}q${rx * .25} ${ry * .3} ${rx * .5} 0`, D, 5); };
  line(c, 'M-44 -76Q-80 -90 -76 -124', INK, 20); line(c, 'M-44 -76Q-80 -90 -76 -124', '#ffd9e9', 9); ball(-78, -136, 22);
  for (const x of [-36, -10, 24, 46]) { line(c, `M${x} -54V-12`, INK, 21); line(c, `M${x} -54V-12`, '#ffd9e9', 9); ball(x + 3, -13, 17, 14); }
  ball(-14, -66, 44, 30); ball(32, -76, 36, 40);
  line(c, 'M42 -100L52 -132', INK, 36); line(c, 'M42 -100L52 -132', '#ffd9e9', 22);
  put(c, 60, -150, 1, -20, () => {
    shape(c, 'M6 -18C36 -20 62 -12 62 0C62 10 34 16 8 14Z', '#ffd9e9', 9); oval(c, 0, -4, 28, 26, '#ffd9e9', 9); oval(c, 62, -4, 9, 8, INK, 0); line(c, 'M2 -12Q12 -4 22 -12', INK, 5); line(c, 'M30 8Q44 10 52 6', INK, 4);
    ball(-6, -34, 25, 22); ball(-24, 8, 17, 28); shape(c, 'M4 -52L24 -62L20 -44ZM4 -52L-14 -64L-12 -44Z', '#7a35e0', 6); oval(c, 4, -52, 7, 7, '#7a35e0', 5);
  });
}
function dachshund(c) { // facing left, very long, very knitted
  const F = '#8a4d22';
  line(c, 'M86 -54Q124 -60 128 -96', INK, 24); line(c, 'M86 -54Q124 -60 128 -96', F, 11);
  for (const x of [-52, -28, 58, 82]) { line(c, `M${x} -40V-10`, INK, 24); line(c, `M${x} -40V-10`, F, 11); oval(c, x - 5, -8, 14, 9, F, 8); }
  shape(c, 'M-72 -58C-70 -92 90 -92 98 -56C102 -24 80 -24 20 -24C-50 -24 -72 -28 -72 -58Z', F, 10);
  shape(c, 'M-60 -76C-20 -90 40 -88 70 -80C84 -60 80 -36 66 -25C20 -20 -30 -20 -56 -28C-72 -40 -72 -64 -60 -76Z', '#12a7ab', 9);
  for (const x of [-38, -8, 22, 52]) line(c, `M${x - 12} -60l12 13l12 -13`, '#ffe14d', 7); line(c, 'M-60 -38Q0 -30 72 -38', '#fff', 6);
  put(c, -82, -92, 1, 6, () => {
    shape(c, 'M12 -26C-8 -44 -34 -30 -36 -14C-60 -12 -84 -2 -82 8C-78 22 -34 28 -4 24C28 20 34 -6 12 -26Z', F, 10); oval(c, -80, 2, 10, 9, INK, 0); line(c, 'M-60 14Q-42 20 -28 12', INK, 4.5);
    oval(c, -22, -14, 7, 8, '#fff', 4); oval(c, -24, -13, 3.5, 4.5, INK, 0); line(c, 'M-34 -28L-14 -24', INK, 5);
    shape(c, 'M2 -24C34 -32 40 2 30 30C24 44 6 36 6 16C0 4 -6 -16 2 -24Z', '#5b3522', 9);
  });
}
const ringRope = (c, x1, x2, y) => {
  for (let x = x1; x < x2; x += 250) { const d = `M${x} ${y}Q${x + 125} ${y + 56} ${x + 250} ${y}`; line(c, d, INK, 24); line(c, d, '#d8232f', 12); }
  for (let x = x1; x <= x2; x += 250) { line(c, `M${x} ${y}V${y + 74}`, INK, 24); line(c, `M${x} ${y}V${y + 74}`, '#ffcf3f', 11); oval(c, x, y - 4, 15, 15, '#ffcf3f', 9); oval(c, x, y + 76, 26, 9, '#b97a12', 8); }
};
function flags(c, x1, x2, y, sag, n) {
  const pt = u => [x1 + (x2 - x1) * u, y + 4 * sag * u * (1 - u)];
  for (let i = 0; i < n; i++) { const [a, b] = pt((i + .12) / n), [d, e] = pt((i + .88) / n); shape(c, `M${a} ${b}L${d} ${e}L${(a + d) / 2} ${(b + e) / 2 + 58}Z`, ['#ff3fa4', '#ffe14d', '#12c4c9', '#c6ff2e', '#fff'][i % 5], 8); }
  line(c, `M${x1} ${y}Q${(x1 + x2) / 2} ${y + 2 * sag} ${x2} ${y}`, INK, 9);
}
function step(c, x, top, w, n, f, size) {
  shape(c, `M${x - w / 2} ${top}H${x + w / 2}V958Q${x} 972 ${x - w / 2} 958Z`, '#f7fbff', 13); flat(c, `M${x + w / 2 - 36} ${top + 6}H${x + w / 2 - 7}V953H${x + w / 2 - 36}Z`, '#cfdcf6');
  shape(c, `M${x - w / 2 - 12} ${top - 16}H${x + w / 2 + 12}V${top + 14}H${x - w / 2 - 12}Z`, f, 12); centred(c, n, x, top + 30 + size * .75, size, '#ffd23c');
}
function show(c) {
  c.fillStyle = '#4a2f93'; c.fillRect(0, 0, 1000, 1000); for (let x = 0; x < 1000; x += 125) flat(c, `M${x} 0H${x + 62}Q${x + 44} 320 ${x + 66} 640H${x + 4}Q${x - 18} 320 ${x} 0Z`, '#5b3cab');
  c.globalAlpha = .16; flat(c, 'M330 -20H520L700 900H160Z', '#fff6b0'); c.globalAlpha = 1;
  // the green carpet
  shape(c, 'M-20 620H1020V1020H-20Z', '#2f9a57', 12); flat(c, 'M-20 626H1020V668H-20Z', '#247d45'); for (const [x, y] of [[60, 720], [240, 960], [600, 940], [950, 760], [330, 700], [880, 965], [40, 960]]) line(c, `M${x} ${y}l8 -14l8 14`, '#3fb56b', 6);
  flags(c, -20, 520, 24, 36, 7); flags(c, 500, 1020, 24, 36, 7);
  // the competition, and their people
  put(c, 66, 624, 1.62, 0, () => cast.person(c, { suit: '#12a7ab', suit2: '#ffffff', pants: '#5b2a86', hair: '#d9d3e8', mullet: 1, mouth: 'flat', eyes: 0, head: -10, arms: [[-44, -82], [36, -104]] }));
  put(c, 898, 610, 1.6, 0, () => cast.person(c, { suit: '#c98a4e', suit2: '#7a4a2c', pants: '#5a4634', hat: 'tyrol', tash: 1, hair: '#8b92b5', mouth: 'flat', head: 8, arms: [[-58, -110], [54, -84]] }));
  shade(c, 154, 646, 100); put(c, 152, 642, 1.12, 0, () => poodle(c));
  // a table, so that the small one can be seen
  for (const x of [790, 978]) { line(c, `M${x} 500V660`, INK, 30); line(c, `M${x} 500V660`, '#a8683a', 14); }
  shape(c, 'M760 488H1012V516H760Z', '#d9975a', 11); put(c, 896, 488, 1.02, 0, () => dachshund(c));
  ringRope(c, -10, 1000, 618);
  // the judge
  shade(c, 112, 956, 100);
  put(c, 100, 958, 1.62, 0, () => cast.person(c, { suit: '#26264a', suit2: '#ffffff', pants: '#3b3a55', hair: '#c5cbe0', hat: 'bald', tash: 1, glove: '#f2b48c', mouth: 'open', head: 8, arms: [[-20, -84], [50, -96]] }));
  put(c, 174, 802, .9, 8, () => { shape(c, 'M-52 -66H52V72H-52Z', '#c98a4e', 10); shape(c, 'M-40 -50H40V60H-40Z', '#fff', 5); shape(c, 'M-18 -76H18V-56H-18Z', '#c5cbe0', 7); for (const y of [-22, 6, 34]) { line(c, `M-28 ${y}H8`, '#8b92b5', 7); line(c, `M16 ${y - 4}l6 7l12 -15`, '#2f8f5a', 6); } });
  oval(c, 188, 812, 19, 17, '#f2b48c', 8);
  // the podium
  shade(c, 560, 960, 330, 30); step(c, 730, 858, 240, '2', '#c5cbe0', 80); step(c, 450, 778, 300, '1', '#ffd23c', 150);
  const X = 450, Y = 768, H = 565, pose = { ...Skier.POSES.pose, gear: 0, heading: 0, hip: 106, hipX: 0, lean: -2, head: 5, look: .5, twist: 0, handLx: -66, handLy: -100, handRx: 74, handRy: -52, mouth: 'open', stance: 19 };
  shade(c, 728, 846, 110, 18);
  put(c, 728, 842, 1.22, 0, () => sitting(c, { eyes: 'up', look: [-5, -7], tongue: 1, drool: 1, earL: -6, earR: 14 }, -13));
  rosette(c, 764, 772, .42, '2ND', '#3456d8', '#5b82ff');
  her(c, pose, X, Y, H);
  const [l, r] = hands(pose, X, Y, H), k = H / 237;
  cup(c, l[0] - 6, l[1] - 2, 1.1, -12); oval(c, l[0], l[1], 20, 20, '#ee1c36', 9); line(c, `M${l[0] - 8} ${l[1] - 8}q8 -5 15 0`, '#ff8d92', 6);
  biscuit(c, r[0] + 30, r[1] - 8, 1.05, -16); oval(c, r[0], r[1], 19, 19, '#ee1c36', 9); line(c, `M${r[0] - 8} ${r[1] - 8}q8 -5 15 0`, '#ff8d92', 6);
  rosette(c, X - (isHim() ? 40 : 36) * k, Y - 100 * k, .88, '1ST', '#ee1c36', '#ffcf3f');
  for (const [x, y, q] of [[160, 190, 18], [330, 120, 13], [690, 160, 16], [600, 300, 11], [250, 360, 10]]) put(c, x, y, q / 16, 0, () => shape(c, 'M0 -24L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z', '#ffe14d', 6));
}

export default [
  { id: 'dog1', name: 'Who walks who?', hint: 'Someone has a lead on you.', heads: ['One of them knows the way', 'He said walkies. He meant it.'], draw(c) { walkies(c); } },
  { id: 'dog2', name: 'Puppy pile', hint: 'More of them. Smaller.', heads: ['Eleven rescuers. No rescue.', 'Help is here. Too much of it.'], draw(c) { pile(c); } },
  { id: 'dog3', name: 'Best in show', hint: 'And the rosette goes to...', heads: ['Best in show. Runner-up: the dog.', 'He did it for the biscuits'], draw(c) {
    show(c);
  } }
];
