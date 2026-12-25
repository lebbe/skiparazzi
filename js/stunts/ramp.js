import Skier from '../skier.js';
import * as cast from '../cast.js';
import { INK, R, shape, flat, line, oval, put, limb, words } from '../art.js';
import { hand, her } from '../sets.js';
import { isHim } from '../who.js';

const shadow = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123533', 0);
// a rounded box
const box = (c, x, y, w, h, r, f, o = 12) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); shape(c, p, f, o); return p; };
const sky = (c, top, bottom, h = 1000) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bottom); c.fillStyle = g; c.fillRect(0, 0, 1000, 1000); };
const cloud = (c, x, y, k, f = '#fff', o = 9) => put(c, x, y, k, 0, () => shape(c, 'M-90 20C-130 20 -120 -30 -76 -24C-70 -70 10 -74 22 -34C60 -60 110 -20 84 0C124 2 110 30 84 26Q0 34 -90 20Z', f, o / k));

// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)

// a paper cup of coffee with its lid gone; 0,0 is the bottom
const coffee = (c, x, y, k, a) => put(c, x, y, k, a, () => { shape(c, 'M-17 -38H17L12 0H-12Z', '#fff', 6); flat(c, 'M-15.4 -26H15.4L13.6 -11H-13.6Z', '#c97b34'); oval(c, 0, -38, 18, 6, '#6b3418', 5); });

// ---- window seat ----
const WIN = [[34, 700], [272, 700], [510, 700], [748, 700]], WW = 204, WH = 212;
// a passenger's head and shoulders, seen through a window; 0,0 is the middle of the face
function passenger(c, { skin, hair, top, style = 0, eyes = 'up', mouth = 'o', brow = 1 }) {
  shape(c, 'M-84 150C-88 62 -46 46 0 46C46 46 88 62 84 150Z', top, 10);
  if (style === 2) shape(c, 'M-60 -10C-92 -90 92 -90 60 -10C82 40 70 76 44 70L-44 70C-70 76 -82 40 -60 -10Z', hair, 10);
  for (const s of [-1, 1]) oval(c, s * 49, 0, 10, 14, skin, 7);
  oval(c, 0, 0, 50, 56, skin, 10);
  if (style === 0) shape(c, 'M-52 -8C-66 -78 -20 -74 -10 -62C0 -86 46 -74 52 -8C40 -34 20 -42 0 -38C-20 -42 -40 -34 -52 -8Z', hair, 8);
  if (style === 1) for (const [x, y, r] of [[-38, -36, 20], [-13, -52, 22], [17, -52, 22], [40, -34, 19]]) oval(c, x, y, r, r, hair, 7);
  if (style === 2) shape(c, 'M-52 -6C-56 -70 56 -70 52 -6C30 -26 16 -40 8 -46C-6 -24 -30 -20 -52 -6Z', hair, 8);
  if (style === 3) { for (const s of [-1, 1]) shape(c, `M${s * 46} -32C${s * 68} -30 ${s * 62} 8 ${s * 48} 4Z`, hair, 7); line(c, 'M-18 -40q12 -10 26 -6', '#fff', 7); line(c, 'M-4 -55q4 -18 18 -16', INK, 5); }
  if (eyes === 'up') for (const s of [-1, 1]) { oval(c, s * 18, -10, 14, 16, '#fff', 5); oval(c, s * 18 - 2, -16, 6, 7, INK, 0); line(c, `M${s * 6} ${-33 - 5 * brow}L${s * 31} ${-31 - 2 * brow}`, INK, 6); }
  if (eyes === 'shut') for (const s of [-1, 1]) line(c, `M${s * 7} -8q${s * 11} 11 ${s * 24} 0`, INK, 6);
  if (eyes === 'happy') for (const s of [-1, 1]) line(c, `M${s * 7} -6q${s * 11} -14 ${s * 24} 0`, INK, 6);
  if (mouth === 'o') oval(c, 0, 30, 13, 16, '#7a1230', 6);
  if (mouth === 'grin') { shape(c, 'M-26 20Q0 28 26 20Q22 46 0 46Q-22 46 -26 20Z', '#fff', 6); }
  if (mouth === 'snore') oval(c, -3, 29, 8, 10, '#7a1230', 5);
  if (mouth !== 'none') oval(c, 0, 9, 10, 8, '#e58a70', 4);
}
const mitt = (c, x, y, skin, a = 0, k = 1) => put(c, x, y, k, a, () => { for (const [dx, dy] of [[-17, -20], [-6, -28], [7, -28], [18, -19]]) limb(c, [[dx * .5, 0], [dx, dy]], skin, 10, 9); limb(c, [[-12, 8], [-28, -2]], skin, 10, 9); oval(c, 0, 4, 19, 19, skin, 8); flat(c, 'M-13 -8h26v12h-26z', skin); });
function inside(c, i) {
  if (i === 0) { // coffee everywhere
    put(c, 82, 108, 1, -7, () => passenger(c, { skin: '#f2b48c', hair: '#6b3b22', top: '#7a35e0' }));
    shape(c, 'M148 152C132 122 144 92 166 102C164 78 198 80 188 108C208 104 208 132 188 134C176 138 172 148 176 158Z', '#8a4a22', 7);
    for (const [x, y, r] of [[146, 76, 8], [188, 58, 6], [130, 120, 6]]) oval(c, x, y, r, r * 1.25, '#8a4a22', 4);
    limb(c, [[128, 234], [178, 226], [170, 194]], '#7a35e0', 28, 11);
    coffee(c, 160, 200, 1.7, -38); oval(c, 171, 188, 15, 15, '#f2b48c', 7);
  }
  if (i === 1) { // a holiday photo they won't believe at home
    put(c, 102, 108, 1.1, 0, () => passenger(c, { skin: '#e0a57e', hair: '#1f1b2e', top: '#c6ff2e', style: 1, mouth: 'o', brow: 3 }));
    limb(c, [[40, 236], [36, 196], [58, 172]], '#c6ff2e', 26, 11); put(c, 66, 150, 1.5, -12, () => { shape(c, 'M-24 -17H24V17H-24Z', '#2b2a44', 7); oval(c, -12, -6, 5, 5, '#8fe0f0', 3); oval(c, 13, -8, 5, 4, '#fff', 0); }); oval(c, 62, 184, 16, 15, '#e0a57e', 7);
    put(c, 82, 128, .5, 0, () => flat(c, 'M0 -40L9 -12L36 -20L17 0L36 20L9 12L0 40L-9 12L-36 20L-17 0L-36 -20L-9 -12Z', '#fff'));
  }
  if (i === 2) { // asleep
    shape(c, 'M34 74C10 110 30 190 70 200L150 190L140 90Z', '#ff9ac4', 10);
    put(c, 106, 128, 1, 24, () => passenger(c, { skin: '#f6c9a4', hair: '#c5cbe0', top: '#12c4c9', style: 3, eyes: 'shut', mouth: 'snore' }));
    oval(c, 78, 172, 9, 12, '#bdf0ff', 5);
    words(c, 'Z', 138, 74, 38, '#fff'); words(c, 'z', 166, 46, 30, '#fff'); words(c, 'z', 182, 24, 22, '#fff');
  }
  if (i === 3) { // waving back
    put(c, 90, 118, 1, 4, () => passenger(c, { skin: '#8d5a3c', hair: '#b4442a', top: '#ff7a1a', style: 2, eyes: 'happy', mouth: 'grin' }));
    limb(c, [[140, 224], [184, 172], [170, 108]], '#ff7a1a', 30, 11); mitt(c, 170, 90, '#8d5a3c', 12, 1.25);
    line(c, 'M140 52q10 -14 26 -14M198 98q8 14 2 28', INK, 6);
  }
}
function plane(c) {
  // tail fin, behind everything
  shape(c, 'M668 610L850 258Q862 236 890 236H962Q986 236 982 262L944 610Z', '#ee1c36', 14);
  flat(c, 'M862 258H900L752 590H696Z', '#ff6470'); flat(c, 'M946 262H968L930 590H906Z', '#b20c35');
  // fuselage, the nose off to the left
  shape(c, 'M-60 604Q300 572 700 588Q900 596 1060 566V968Q500 1000 -60 962Z', '#f4f7ff', 14);
  flat(c, 'M-60 622Q300 590 700 606Q900 614 1060 584V608Q900 636 700 628Q300 612 -60 644Z', '#ffffff');
  flat(c, 'M-60 910Q500 946 1060 912V964Q500 996 -60 958Z', '#c5cfee');
  line(c, 'M-60 928Q500 962 1060 930', '#12c4c9', 18);
  for (let x = 14; x < 1000; x += 46) oval(c, x, 622 - (x > 700 ? 2 : 0), 4, 4, '#aab5dc', 0);
  WIN.forEach(([x, y], i) => {
    box(c, x - 6, y - 6, WW + 12, WH + 12, 66, '#c5cfee', 12);
    const hole = new Path2D(); hole.roundRect(x + 6, y + 6, WW - 12, WH - 12, 54);
    c.save(); c.clip(hole); c.fillStyle = ['#ffcf8a', '#ffc37a', '#5a5fae', '#ffcf8a'][i]; c.fillRect(x, y, WW, WH);
    flat(c, `M${x} ${y}h${WW}v34h-${WW}z`, '#00000022');
    c.translate(x, y - 12); inside(c, i); c.restore();
    c.lineWidth = 10; c.strokeStyle = INK; c.stroke(hole);
    c.globalAlpha = .65; line(c, `M${x + 22} ${y + 92}Q${x + 22} ${y + 26} ${x + 76} ${y + 22}`, '#fff', 11); line(c, `M${x + 21} ${y + 116}v12`, '#fff', 11); c.globalAlpha = 1;
  });
}
function windowSeat(c) {
  sky(c, '#2f6fe0', '#bfe8ff', 620);
  oval(c, 105, 115, 66, 66, '#ffe14d', 0); c.globalAlpha = .3; oval(c, 105, 115, 92, 92, '#ffe14d', 0); c.globalAlpha = 1;
  cloud(c, 830, 120, .7); cloud(c, 130, 340, .55);
  // a sea of clouds far below
  for (const [y, f, r] of [[512, '#dcecff', 74], [560, '#ffffff', 92]]) { let d = `M-60 ${y + 40}`; for (let x = -60, i = 0; x < 1040; x += r * 1.5, i++) d += `Q${x + r * .75} ${y - 26 - (i % 3) * 18} ${x + r * 1.5} ${y + 30}`; shape(c, d + 'V1000H-60Z', f, 9); }
  plane(c);
  for (const [x, y, k] of [[80, 1004, 1.1], [330, 1016, .9], [610, 1012, 1]]) cloud(c, x, y, k);
  // speed lines in the thin air
  for (const [x, y, w] of [[40, 210, 130], [20, 450, 90], [700, 330, 100]]) line(c, `M${x} ${y}h${w}`, '#ffffff', 11);
  const pose = { ...Skier.POSES.jump, heading: 62, poles: 0, lean: 6, head: 7, look: .7, handLx: -66, handLy: -52, handRx: 84, handRy: -112, hairX: -26, hairUp: 46, mouth: 'smile' };
  her(c, pose, 420, 648, 545);
  const [hx, hy] = hand(pose, 1, 420, 648, 545);
  for (const [r, a] of [[48, 1], [72, .8]]) { c.globalAlpha = a; c.lineWidth = 9; c.strokeStyle = '#fff'; c.beginPath(); c.arc(hx, hy, r, -.8, .35); c.stroke(); c.globalAlpha = 1; }
}

// ---- air traffic ----
const SKIN = '#f2b48c', SHIRT = '#eef3ff', SHADE = '#c3cdea';
// a finger: from the knuckle at x0 to a round tip at x1
const finger = (c, x0, x1, y, h, w = 7) => { c.beginPath(); c.roundRect(Math.min(x0, x1), y - h / 2, Math.abs(x1 - x0), h, h / 2); c.lineWidth = w; c.strokeStyle = INK; c.stroke(); c.fillStyle = SKIN; c.fill(); };
// Round the mug: the back of the hand to the left, four fingers across the front
function grip(c) {
  shape(c, 'M-22 -36C-44 -32 -48 -6 -44 14C-42 34 -32 44 -16 42L-4 0Z', SKIN, 11);
  [[24, -26, 17], [29, -9, 18], [27, 9, 18], [20, 26, 16]].forEach(([x, y, h]) => finger(c, -24, x, y, h));
  flat(c, 'M-24 -33C-40 -28 -42 -4 -39 14C-37 30 -30 37 -18 37L-13 0L-14 -32Z', SKIN); // the knuckles run into the hand
  for (const y of [-17, 0, 17]) line(c, `M-15 ${y}h9`, INK, 5);
  for (const [x, y] of [[17, -28], [21, -11], [19, 7], [13, 24]]) line(c, `M${x - 3} ${y}h4`, '#ffd9bf', 5);
}
// Pointing to the right. One outline for the whole hand: the first finger on top, three curled in below it, and the thumb resting above.
function pointer(c) {
  shape(c, 'M-4 -20C0 -38 14 -50 30 -52C44 -53 48 -40 38 -35C30 -31 26 -26 24 -16Z', SKIN, 11); line(c, 'M20 -40Q26 -44 33 -44', '#ffd9bf', 5);
  shape(c, 'M-16 -20C-4 -24 8 -31 24 -31H98Q111 -30 111 -19Q111 -7 98 -7H63C72 -5 73 7 65 10C72 13 71 25 62 27C67 32 62 43 51 43H16C2 42 -8 34 -16 24Z', SKIN, 11);
  flat(c, 'M2 -22L22 -27L20 -12L4 -12Z', SKIN); // the thumb grows out of the hand
  flat(c, 'M-14 14C-4 28 6 34 20 35H60Q58 40 50 40H16C4 40 -6 32 -14 22Z', '#e0986f');
  line(c, 'M66 -7H40C28 -6 28 9 40 10H65M40 10C27 11 27 26 39 27H62M39 27C29 28 28 37 34 41', INK, 5.5);
  line(c, 'M92 -23h8', '#ffd9bf', 6); line(c, 'M46 -1h9M46 16h9', '#ffd9bf', 4.5);
}
function controller(c) {
  // the arm with the coffee, behind him
  limb(c, [[118, 822], [58, 940], [62, 862]], SHIRT, 46, 13);
  // neck, then the shirt round it
  shape(c, 'M188 700V800H256V700Z', SKIN, 12); flat(c, 'M188 728Q222 776 256 728V752Q222 796 188 752Z', '#d98f68');
  shape(c, 'M186 758C146 766 108 774 96 812C88 870 100 940 104 1040H340C346 940 356 870 348 812C336 774 298 766 258 758L222 806Z', SHIRT, 13);
  flat(c, 'M282 850L340 850C346 910 338 970 336 1040H276C286 970 290 900 282 850Z', SHADE);
  line(c, 'M222 860V1030', '#9aa6cc', 5);
  shape(c, 'M206 800H238L232 830L250 940L222 976L194 940L212 830Z', '#ee1c36', 10); flat(c, 'M226 832H232L250 940L222 976Z', '#b20c35');
  shape(c, 'M186 752L168 790L206 822L222 796Z', '#ffffff', 9); shape(c, 'M258 752L276 790L238 822L222 796Z', '#ffffff', 9);
  shape(c, 'M126 868H176V912Q151 926 126 912Z', SHIRT, 6); line(c, 'M140 850V884', INK, 10); line(c, 'M140 852V882', '#12c4c9', 5);
  put(c, 116, 786, 1, -24, () => { shape(c, 'M-26 -11H26V11H-26Z', '#26264a', 7); line(c, 'M-10 -8V8M4 -8V8', '#ffe14d', 5); });
  put(c, 222, 646, 1, 4, () => { // the head
    shape(c, 'M-74 -20C-78 -100 78 -100 74 -20C76 44 48 90 0 90C-48 90 -76 44 -74 -20Z', SKIN, 13);
    flat(c, 'M50 -60C80 -20 72 60 10 88C60 84 76 40 74 -20C74 -40 64 -56 50 -60Z', '#e0986f');
    // wide open eyes, on the screen
    for (const s of [-1, 1]) { oval(c, s * 27, -16, 23, 27, '#fff', 8); oval(c, s * 27 + 9, -10, 9, 11, INK, 0); oval(c, s * 27 + 12, -14, 3, 3.6, '#fff', 0); }
    oval(c, 3, 61, 17, 17, '#7a1230', 8); flat(c, 'M-9 68Q3 58 15 68Q10 76 3 76Q-5 76 -9 68Z', '#ff7a8a');
    shape(c, 'M3 32C-12 20 -38 26 -50 46C-32 54 -12 52 3 44C18 52 38 54 56 46C44 26 18 20 3 32Z', '#6b3b22', 7);
    oval(c, 4, 20, 15, 13, '#ea8d74', 7); oval(c, 0, 16, 4, 3, '#ffd0b8', 0);
    shape(c, 'M-76 -12C-94 -100 -40 -122 6 -112C60 -122 92 -82 76 -12C72 -38 62 -62 34 -66C4 -72 -34 -74 -56 -56C-68 -44 -72 -28 -76 -12Z', '#6b3b22', 12); line(c, 'M-52 -84Q-30 -100 0 -96', '#9a6240', 7);
    line(c, 'M-46 -55Q-28 -66 -10 -56M12 -57Q30 -68 48 -54', INK, 9);
    // headphones and a microphone
    const band = 'M-82 0C-100 -148 100 -148 82 0'; line(c, band, INK, 29); line(c, band, '#3b3a55', 14); line(c, 'M-58 -88C-34 -110 0 -112 20 -110', '#6b6a8c', 5);
    line(c, 'M-84 34Q-82 82 -38 72', INK, 14); line(c, 'M-84 34Q-82 82 -38 72', '#3b3a55', 5); oval(c, -33, 70, 13, 10, '#3b3a55', 7);
    for (const s of [-1, 1]) { oval(c, s * 86, 4, 19, 35, '#ee1c36', 12); line(c, `M${s * 90 - 4} -14Q${s * 90 - 8} 0 ${s * 90 - 5} 12`, '#ff8d92', 6); }
    for (const [x, y] of [[112, -62], [126, -22]]) oval(c, x, y, 8, 13, '#8fe0f0', 6, -.8);
  });
  // the coffee leaves the mug, away from the face
  const mx = 60, my = 862;
  put(c, mx, my - 60, .8, -8, () => {
    shape(c, 'M6 0C-18 -40 -14 -90 18 -80C8 -124 70 -136 66 -94C98 -90 84 -48 58 -56C40 -50 34 -30 38 -2Z', '#8a4a22', 10); line(c, 'M6 -68q10 -22 34 -22', '#c98a5e', 9);
    for (const [x, y, r] of [[8, -166, 10], [52, -168, 7], [-26, -118, 7]]) oval(c, x, y, r, r * 1.2, '#8a4a22', 6);
  });
  coffee(c, mx - 2, my + 26, 2.4, 24); put(c, mx - 6, my + 50, 1, 5, () => { c.beginPath(); c.roundRect(-30, -9, 60, 19, 8); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#ffffff'; c.fill(); }); put(c, mx, my, 1, 24, () => grip(c));
}
// The other arm, from the shoulder, along his side and out over the desk to the screen
function pointing(c) {
  limb(c, [[318, 826], [330, 930], [398, 884]], SHIRT, 48, 13); line(c, 'M288 766C318 771 340 784 341 826', INK, 15); flat(c, 'M284 767C314 773 338 788 341 826V868L322 872L284 866V796Z', SHIRT); line(c, 'M292 846Q300 890 298 940', INK, 8); line(c, 'M300 912Q316 906 326 896M306 930Q320 926 332 914', '#9aa6cc', 5);
  put(c, 414, 872, 1, -27, () => pointer(c));
  put(c, 397, 883, 1, -32, () => { c.beginPath(); c.roundRect(-10, -31, 20, 62, 8); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#ffffff'; c.fill(); });
}
// the tiny unknown object: a skier in outline
function blip(c, x, y) {
  const f = '#eaff6a';
  put(c, x, y, 1, -12, () => { oval(c, 0, -24, 7, 7, f, 0); line(c, 'M0 -15V4M-14 -18L0 -9L15 -20M0 4L-10 17M0 4L11 16', f, 6); line(c, 'M-25 21L5 19Q13 18 15 12M-2 27L29 22', f, 5); });
}
function radar(c, x, y, r) {
  oval(c, x, y, r + 26, r + 26, '#8b92b5', 13); oval(c, x, y, r + 8, r + 8, '#c5cbe0', 7); oval(c, x, y, r, r, '#0e4a3a', 9);
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
  c.fillStyle = '#35d17a55'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, -2.9, -2.05); c.fill();
  for (const q of [.34, .67]) oval(c, x, y, r * q, r * q, null, 0), c.lineWidth = 5, c.strokeStyle = '#35d17a', c.stroke();
  line(c, `M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`, '#35d17a', 4);
  line(c, `M${x} ${y}L${x + Math.cos(-2.05) * r} ${y + Math.sin(-2.05) * r}`, '#a9ffc9', 8);
  c.restore();
  const bx = x + 34, by = y - 48;
  oval(c, bx, by, 47, 45, '#0e4a3a', 0); c.beginPath(); c.ellipse(bx, by, 49, 46, -.2, .2, 6.6); c.lineWidth = 10; c.strokeStyle = '#ff4a5e'; c.stroke();
  put(c, bx, by, 1.2, 0, () => blip(c, 0, 0));
  words(c, '???', x + 20, y + 58, 70, '#ffe14d');
}
function tower(c) {
  // the view
  sky(c, '#4aa8f0', '#d5f1ff', 700);
  cloud(c, 150, 180, .9); cloud(c, 870, 300, .75); cloud(c, 760, 100, .45);
  shape(c, 'M-40 590L140 420L290 560L430 450L610 590L780 410L1040 580V720H-40Z', '#b9d4f7', 10);
  flat(c, 'M140 420L192 468L158 480L134 462L106 470L97 460ZM780 410L836 455L800 468L776 450L748 462L736 452Z', '#fff');
  shape(c, 'M-40 580Q500 540 1040 586V760H-40Z', '#f7fbff', 10);
  shape(c, 'M300 720L470 570H540L760 720Z', '#8b92b5', 8); line(c, 'M505 584v20M505 626v30M506 678v36', '#fff', 8);
  // she is out there: everything after this is indoors, in front of her
  const pose = { ...Skier.POSES.jump, heading: -58, poles: 0, lean: -5, head: -5, look: -.6, handLx: -86, handLy: -106, handRx: 68, handRy: -56, hairX: 24, hairUp: 46, mouth: 'smile' };
  const tall = isHim() ? 365 : 400;
  her(c, pose, 600, 520, tall);
  const [hx, hy] = hand(pose, -1, 600, 520, tall);
  for (const [r, a] of [[36, 1], [55, .85]]) { c.globalAlpha = a; c.lineWidth = 8; c.strokeStyle = '#fff'; c.beginPath(); c.arc(hx, hy, r, 2.8, 3.95); c.stroke(); c.globalAlpha = 1; }
  // window frame: ceiling, slanted posts, sill
  shape(c, 'M-30 -30H1030V46Q500 76 -30 46Z', '#3a3a6c', 13);
  for (const [a, b] of [[70, 8], [930, 992]]) { line(c, `M${a} 40L${b} 700`, INK, 58); line(c, `M${a} 40L${b} 700`, '#575a92', 34); }
  c.globalAlpha = .35; line(c, 'M130 250L250 90M160 300L220 220M860 540L920 460', '#fff', 16); c.globalAlpha = 1;
  // the room below the glass
  shape(c, 'M-30 678Q500 650 1030 678V1030H-30Z', '#3a3a6c', 13);
  flat(c, 'M-30 694Q500 666 1030 694V716Q500 690 -30 716Z', '#575a92');
  controller(c);
  // the desk in front of the controller
  shape(c, 'M300 790Q640 750 1030 784V1030H300Q330 910 300 790Z', '#575a92', 13);
  flat(c, 'M322 806Q640 770 1030 802V828Q640 798 327 832Z', '#7b7fb8');
  // switches and a second little screen
  box(c, 800, 738, 176, 128, 18, '#8b92b5', 11); box(c, 816, 754, 144, 92, 10, '#10294a', 6);
  line(c, 'M828 820l24 -22l20 12l28 -36l18 18l26 -10', '#35d17a', 7);
  for (let i = 0; i < 4; i++) oval(c, 826 + i * 42, 894, 13, 11, ['#ee1c36', '#ffe14d', '#c6ff2e', '#12c4c9'][i], 7);
  radar(c, 556, 848, 128);
  // he points at it: the arm lies on the desk side of him
  pointing(c);
}

// ---- moon landing ----
function earth(c, x, y, r) {
  c.globalAlpha = .3; oval(c, x, y, r + 26, r + 26, '#7fd0ff', 0); c.globalAlpha = 1;
  oval(c, x, y, r, r, '#2f7fe0', 11);
  c.save(); c.beginPath(); c.arc(x, y, r - 4, 0, 7); c.clip(); put(c, x, y, r / 100, 0, () => {
    flat(c, 'M-90 -50C-50 -90 -10 -70 -20 -40C0 -20 -30 0 -44 -6C-50 20 -20 30 -30 60C-50 80 -60 40 -66 20C-90 0 -110 -20 -90 -50Z', '#4cbf6a');
    flat(c, 'M30 -70C60 -80 100 -50 90 -20C60 -30 70 0 46 4C20 0 40 -30 20 -40C10 -56 20 -66 30 -70ZM30 36C60 20 86 40 70 64C50 86 20 72 30 36Z', '#4cbf6a');
    c.globalAlpha = .85; line(c, 'M-60 -40q40 -16 70 4M20 14q30 -12 60 2M-80 46q26 12 56 4', '#fff', 11); c.globalAlpha = 1;
    flat(c, 'M70 -80C130 -30 120 80 20 100C90 60 100 -20 70 -80Z', '#1c123555');
  }); c.restore();
}
const crater = (c, x, y, rx, ry = rx * .34) => { oval(c, x, y, rx, ry, '#dfe2f0', 8); oval(c, x, y + ry * .14, rx * .74, ry * .66, '#9096b4', 0); oval(c, x, y + ry * .34, rx * .58, ry * .42, '#aab0ca', 0); };
function rocket(c, x, y, k) {
  put(c, x, y, k, -6, () => {
    for (const s of [-1, 1]) { line(c, `M${s * 34} -50L${s * 72} 0`, INK, 18); line(c, `M${s * 34} -50L${s * 72} 0`, '#c5cbe0', 8); oval(c, s * 74, 0, 17, 7, '#8b92b5', 7); shape(c, `M${s * 40} -110Q${s * 84} -90 ${s * 80} -40L${s * 38} -56Z`, '#ee1c36', 9); }
    shape(c, 'M-44 -44C-62 -130 -40 -200 0 -236C40 -200 62 -130 44 -44Z', '#f4f7ff', 11);
    flat(c, 'M14 -218C46 -180 56 -120 40 -48H22C40 -110 38 -170 14 -218Z', '#c5cfee');
    shape(c, 'M-27 -205Q-14 -224 0 -236Q14 -224 27 -205Q0 -196 -27 -205Z', '#ee1c36', 8);
    oval(c, 0, -142, 24, 24, '#8fd4ff', 9); oval(c, -7, -149, 7, 7, '#fff', 0);
    shape(c, 'M-22 -44H22L14 -26H-14Z', '#6b6a8c', 8);
  });
}
// him, puffed up like a marshmallow, drifting; 0,0 is the middle of the suit
function spaceman(c) {
  const W = '#f4f7ff', D = '#c5cfee';
  box(c, -86, -74, 172, 130, 30, '#8b92b5', 11); // backpack
  for (const s of [-1, 1]) { limb(c, [[s * 34, 50], [s * 56, 100], [s * 40 + 14, 136]], W, 48, 13); oval(c, s * 40 + 22, 148, 36, 23, '#6b6a8c', 10, s * .2 - .2); }
  limb(c, [[-48, -26], [-108, -20], [-118, -66]], W, 46, 13); limb(c, [[48, -26], [108, 10], [100, 62]], W, 46, 13);
  shape(c, 'M-70 -34C-80 30 -60 74 0 74C60 74 80 30 70 -34C50 -70 -50 -70 -70 -34Z', W, 12);
  flat(c, 'M40 -48C78 -10 70 62 14 72C50 40 56 -6 40 -48Z', D);
  box(c, -34, -20, 68, 50, 12, D, 8); for (const [x, f] of [[-18, '#ee1c36'], [0, '#ffe14d'], [18, '#12c4c9']]) oval(c, x, -4, 7, 7, f, 4); line(c, 'M-20 17H20', INK, 5);
  line(c, 'M-62 42Q0 62 62 42', INK, 6);
  oval(c, -120, -76, 24, 24, '#736c8f', 9); oval(c, 100, 72, 24, 24, '#736c8f', 9); // gloves
  // helmet
  oval(c, 0, -116, 80, 76, W, 12); oval(c, 0, -110, 62, 58, '#33457f', 8);
  oval(c, 0, -106, 42, 40, '#f0b48c', 6);
  for (const s of [-1, 1]) { oval(c, s * 16, -120, 12, 14, '#fff', 4); oval(c, s * 16 - 4, -119, 5, 6, INK, 0); line(c, `M${s * 5} -138L${s * 30} -142`, '#4a2c2a', 6); }
  shape(c, 'M0 -94C-10 -102 -24 -98 -28 -90C-32 -82 -40 -84 -42 -90C-42 -68 -16 -68 0 -82C16 -68 42 -68 42 -90C40 -84 32 -82 28 -90C24 -98 10 -102 0 -94Z', '#4a2c2a', 5);
  oval(c, 0, -102, 13, 11, '#ea8d74', 5);
  c.globalAlpha = .7; line(c, 'M-46 -126Q-38 -154 -10 -162', '#fff', 10); line(c, 'M46 -86l-4 8', '#fff', 9); c.globalAlpha = 1;
  // the hat goes on top, of course
  put(c, 8, -186, 2.3, 10, () => {
    const crown = 'M-20 0C-21 -14 -20 -27 -12 -29C-6 -30 -4 -25 0 -25C4 -25 6 -30 12 -29C20 -27 21 -14 20 0Z';
    shape(c, crown, '#7a5c4c', 6); shape(c, 'M-35 -1C-30 -7 -16 -6 0 -6C16 -6 30 -7 35 -1C37 5 18 8 0 8C-18 8 -37 5 -35 -1Z', '#7a5c4c', 5);
    flat(c, 'M-20.4 -6Q0 -1 20.4 -6L20.6 -13Q0 -8 -20.6 -13Z', '#2f2540'); shape(c, 'M9 -8L17 -25L27 -20L19 -4Z', '#fffdf2', 2.4);
  });
}
function moon(c) {
  c.fillStyle = '#120c2e'; c.fillRect(0, 0, 1000, 1000);
  for (let i = 0; i < 90; i++) oval(c, (i * 373 + 41) % 1000, (i * i * 53 + i * 97) % 620, 2 + i % 3, 2 + i % 3, i % 7 ? '#fff' : '#ffe14d', 0);
  for (const [x, y, k] of [[470, 70, 1], [50, 440, .8], [950, 80, .7]]) put(c, x, y, k, 0, () => flat(c, 'M0 -24L6 -6L24 0L6 6L0 24L-6 6L-24 0L-6 -6Z', '#fff'));
  earth(c, 815, 175, 118);
  shape(c, 'M-40 610Q180 530 420 590Q700 520 1040 600V1040H-40Z', '#8d93b3', 12);
  shape(c, 'M-40 660Q300 590 640 640Q860 610 1040 650V1040H-40Z', '#c3c8dd', 13);
  rocket(c, 108, 660, .95);
  // ski tracks all the way from the horizon
  for (const [a, b] of [[742, 250], [760, 360]]) {
    c.beginPath(); c.moveTo(a - 2, 624); c.bezierCurveTo(a - 142, 655, a + 188, 700, b + 242, 760); c.bezierCurveTo(b + 76, 815, b - 22, 830, b - 22, 885); c.lineTo(b + 22, 885); c.bezierCurveTo(b + 22, 835, b + 120, 815, b + 274, 760); c.bezierCurveTo(a + 192, 700, a - 136, 655, a + 2, 624); c.closePath();
    c.fillStyle = '#767ea6'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#eef0fb'; c.stroke();
  }
  crater(c, 900, 700, 80); crater(c, 130, 800, 120); crater(c, 650, 955, 100); crater(c, 920, 870, 56); crater(c, 270, 672, 46); crater(c, 45, 965, 70);
  for (const [x, y, r] of [[250, 900, 20], [820, 800, 16], [690, 690, 11], [80, 720, 13]]) shape(c, `M${x - r} ${y}Q${x - r * .6} ${y - r * 1.3} ${x + r * .2} ${y - r}Q${x + r * 1.3} ${y - r * .5} ${x + r} ${y}Z`, '#aab0ca', 7);
  // the man with the camera, weightless
  shadow(c, 830, 790, 100, 17);
  put(c, 838, 535, 1, -11, () => spaceman(c));
  const tether = 'M836 560C800 660 720 640 730 560C738 500 698 490 690 446';
  line(c, tether, INK, 15); line(c, tether, '#ffe14d', 7);
  cast.camera(c, 688, 420, 1.6, .55);
  shadow(c, 450, 882, 190, 32); shadow(c, 205, 880, 46, 11);
  const he = isHim(), pose = { ...Skier.POSES.pose, heading: 34, poles: 0, lean: -4, hip: 104, hipX: 0, head: 3, look: -.2, handLx: -92, handLy: -48, handRx: 58, handRy: -6, mouth: 'smile', hairX: 0, hairUp: 0, stance: 19, tail: 0, hat: 0 };
  const X = 455, Y = 868, H = 630, k = H / 237;
  // a proper helmet, like his: the inside goes behind her head, the white shell in front. It follows the tilt of the head
  const a = pose.lean * R, ny = he ? -84 : -76, nx = X + (pose.hipX - ny * Math.sin(a)) * k, nY = Y + (-pose.hip + ny * Math.cos(a)) * k;
  const helmet = front => put(c, nx, nY, k, pose.lean * .4 + pose.head, () => {
    const y = he ? -37 : -38, w = he ? 45 : 42, h = he ? 43 : 39.5, W = he ? 57 : 53, V = he ? 54 : 50, oy = y + 2;
    if (!front) { oval(c, 0, oy, w, h, '#33457f', 0); return; }
    // the ring it locks on to
    shape(c, 'M-33 6Q0 20 33 6L36 17Q0 33 -36 17Z', '#8b92b5', 4.4); line(c, 'M-27 14.500Q0 25 27 14.500', '#c5cbe0', 2.4);
    for (const s of [-1, 1]) { c.beginPath(); c.roundRect(s * (W + 3) - 7, y - 11, 14, 24, 5); c.lineWidth = 8.6; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#ee1c36'; c.fill(); }
    const shell = new Path2D(); shell.ellipse(0, y, W, V, 0, 0, 7); shell.closePath(); const hole = new Path2D(); hole.ellipse(0, oy, w, h, 0, 0, 7); hole.closePath(); const both = new Path2D(shell); both.addPath(hole);
    c.lineWidth = 8.6; c.strokeStyle = INK; c.save(); const out = new Path2D(); out.rect(-200, -200, 400, 400); out.addPath(hole); c.clip(out, 'evenodd'); c.stroke(shell); c.restore();
    c.fillStyle = '#f4f7ff'; c.fill(both, 'evenodd'); c.save(); c.clip(both, 'evenodd'); flat(c, `M30 ${y - 60}C62 ${y - 20} 50 ${y + 40} -10 ${y + 60}H70V${y - 60}Z`, '#c5cfee'); line(c, `M${-W + 11} ${y - 24}Q${-W + 23} ${y - V + 9} -12 ${y - V + 4.5}`, '#ffffff', 5); c.restore();
    c.lineWidth = 4; c.stroke(hole);
    c.save(); c.clip(hole); c.globalAlpha = .75; line(c, `M${-w + 7} ${oy - 8}Q${-w + 11} ${oy - h + 13} ${-w + 27} ${oy - h + 8}`, '#fff', 4.4); line(c, `M${w - 7} ${oy + 13}l-3 7`, '#fff', 4); c.restore();
  });
  helmet(0);
  her(c, pose, X, Y, H);
  // the flag, planted
  const [fx, fy] = hand(pose, -1, X, Y, H), top = 170;
  line(c, `M${fx} 880V${top}`, INK, 24); line(c, `M${fx} 880V${top}`, '#c5cbe0', 11);
  const flag = `M${fx - 4} ${top + 8}Q${fx - 48} ${top - 14} ${fx - 88} ${top + 8}T${fx - 168} ${top + 4}L${fx - 162} ${top + 138}Q${fx - 124} ${top + 118} ${fx - 82} ${top + 140}T${fx - 4} ${top + 138}Z`;
  shape(c, flag, '#ee1c36', 11);
  c.save(); c.clip(new Path2D(flag)); flat(c, `M${fx - 72} ${top - 30}q-34 100 4 220h-40q-36 -110 -4 -220z`, '#b20c35'); c.restore();
  put(c, fx - 86, top + 74, 1, 0, () => { for (let i = 0; i < 3; i++) put(c, 0, 0, 1, i * 60, () => { line(c, 'M0 -44V44M-14 -40L0 -26L14 -40M-14 40L0 26L14 40', '#fff', 9); }); }); // a snowflake, for home
  oval(c, fx, top - 4, 15, 15, '#ffe14d', 8);
  put(c, fx, fy, k, 0, () => { oval(c, 0, 0, 9.4, 9.4, '#ee1c36', 3.6); line(c, 'M-4 -3q5 -3 9 0M-5 3q6 -2 10 1', INK, 1.8); });
  helmet(1);
}

export default [
  { id: 'ramp1', name: 'Window seat', hint: 'Cruising altitude, no ticket.', heads: ['Seat 14A had no idea', 'No ticket, no seat, great view'], draw(c) { windowSeat(c); } },
  { id: 'ramp2', name: 'Air traffic', hint: 'An unknown object on the radar.', heads: ['Unknown object, very good hair', 'Cleared for landing. Eventually.'], draw(c) { tower(c); } },
  { id: 'ramp3', name: 'Moon landing', hint: 'One small hop.', heads: ['One small hop for a skier', 'The flag was red. Of course.'], draw(c) { moon(c); } }
];
