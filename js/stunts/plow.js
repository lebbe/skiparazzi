import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope } from '../sets.js';
import { isHim } from '../who.js';


const RED = '#ee1c36', YEL = '#ffd84a';
const shade = (c, x, y, rx, ry = rx * .18) => oval(c, x, y, rx, ry, '#1c123526', 0);
const centred = (c, ...a) => { c.textAlign = 'center'; words(c, ...a); c.textAlign = 'left'; };
const fir = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-12 0V-30H12V0Z', '#7a4a2c', 8); shape(c, 'M0 -200L48 -124H26L64 -74H36L78 -22Q0 -4 -78 -22L-36 -74H-64L-26 -124H-48Z', '#2fae7e', 10); flat(c, 'M0 -190L48 -124H26L64 -74H36L78 -22Q50 -16 22 -14Q38 -90 0 -190Z', '#1f8a64'); flat(c, 'M0 -200L26 -158Q10 -150 2 -160Q-10 -148 -26 -158Z', '#fff'); });
const cloud = (c, x, y, k) => put(c, x, y, k, 0, () => shape(c, 'M-90 20C-130 20 -120 -30 -76 -24C-70 -70 10 -74 22 -34C60 -60 110 -20 84 0C124 2 110 30 84 26Q0 34 -90 20Z', '#fff', 9));

// ---- excuse me ----
// snow thrown up: a row of puffs with one outline round the lot
function puffs(c, list) {
  for (const [x, y, r] of list) oval(c, x, y, r, r, '#fff', 18);
  for (const [x, y, r] of list) oval(c, x, y, r, r, '#fff', 0);
  for (const [x, y, r] of list) if (r > 30) line(c, `M${x - r * .5} ${y + r * .45}Q${x + r * .2} ${y + r * .75} ${x + r * .65} ${y + r * .1}`, '#b9c8ee', 8);
}
const bolt = (c, x, y, a, l, w = 14) => put(c, x, y, 1, a, () => { flat(c, `M0 ${-w / 2}L${l} 0L0 ${w / 2}Z`, '#fff'); });
// A very round holidaymaker in a snowplough. Feet at 0,0 in picture units; side: which way the star is passing (1 = on the right)
function roundTourist(c, side, o) {
  const { suit, dark, stripe, pants, skin, hair, hat, ski, tash } = o;
  shade(c, 0, 24, 190, 36);
  // skis, tips together
  for (const s of [-1, 1]) { const d = `M${s * 165} -34Q${s * 90} -2 ${s * 18} 36`; line(c, d, INK, 46); line(c, d, ski, 26); line(c, `M${s * 150} -32Q${s * 100} -10 ${s * 60} 12`, '#ffffffaa', 7); }
  for (const s of [-1, 1]) { limb(c, [[s * 56, -130], [s * 104, -82], [s * 88, -30]], pants, 60, 20); put(c, s * 90, -20, 1, s * 24, () => { shape(c, 'M-36 -26Q0 -38 36 -26L40 16Q0 28 -40 16Z', '#3b3a55', 11); line(c, 'M-28 -6H28', '#ffe14d', 8); }); }
  // arms, flung out: the one by the star is up out of the way
  const arm = (s, el, hd) => { limb(c, [[s * 112, -292], el, hd], suit, 54, 20); put(c, hd[0], hd[1], 1, Math.atan2(hd[1] - el[1], hd[0] - el[0]) / Math.PI * 180 + 90, () => { line(c, 'M-24 26H24', INK, 26); line(c, 'M-24 26H24', stripe, 13); oval(c, 0, -4, 32, 36, '#4b2fa8', 11); oval(c, -s * 28, 8, 14, 18, '#4b2fa8', 9, s * .7); oval(c, 0, -4, 24, 28, '#4b2fa8', 0); }); };
  arm(side, [side * 178, -360], [side * 162, -500]); arm(-side, [-side * 182, -350], [-side * 126, -486]);
  // the belly
  const body = 'M0 -360C110 -360 172 -290 172 -212C172 -122 100 -78 0 -78C-100 -78 -172 -122 -172 -212C-172 -290 -110 -360 0 -360Z';
  shape(c, body, suit, 14);
  c.save(); c.clip(new Path2D(body));
  oval(c, -side * 110, -150, 130, 150, dark, 0); oval(c, -side * 40, -200, 140, 140, suit, 0);
  line(c, 'M-190 -225Q0 -175 190 -225', stripe, 56); line(c, 'M-190 -190Q0 -140 190 -190', '#fff', 12);
  oval(c, side * 82, -292, 44, 26, '#ffffff66', 0, side * .6);
  c.restore();
  line(c, 'M0 -340V-82', INK, 7); shape(c, 'M-9 -290h18v30h-18z', '#c5cbe0', 6);
  // head
  put(c, 0, -408, 1, -side * 7, () => {
    for (const s of [-1, 1]) oval(c, s * 80, 0, 17, 22, skin, 9);
    oval(c, 0, 0, 82, 78, skin, 12);
    for (const s of [-1, 1]) shape(c, `M${s * 78} -34C${s * 102} -26 ${s * 96} 10 ${s * 78} 8Q${s * 66} -14 ${s * 62} -40Z`, hair, 8);
    for (const s of [-1, 1]) { oval(c, s * 29, -18, 24, 28, '#fff', 8); oval(c, s * 29 + side * 9, -15, 9, 11, INK, 0); oval(c, s * 29 + side * 6, -20, 3, 3, '#fff', 0); line(c, `M${s * 10} -58Q${s * 30} -74 ${s * 52} -60`, INK, 9); }
    for (const s of [-1, 1]) oval(c, s * 52, 18, 15, 10, '#ff5a6e', 0);
    oval(c, 0, 42, 22, 27, '#7a1230', 9); oval(c, 0, 55, 13, 9, '#ff6f86', 0);
    oval(c, 0, 10, 15, 12, '#e58a70', 6);
    if (tash) shape(c, 'M0 18C-12 10 -34 14 -46 30C-24 34 -10 30 0 24C10 30 24 34 46 30C34 14 12 10 0 18Z', hair, 7);
  });
  // the hat, one step behind
  put(c, -side * 26, -542, 1, -side * 20, () => hat(c));
  for (const [x, y, x2, y2] of [[-40, -502, -52, -478], [-6, -498, -10, -470], [30, -502, 40, -480]]) line(c, `M${x - side * 14} ${y}L${x2 - side * 14} ${y2}`, INK, 8);
}
const bobbleHat = f => c => { shape(c, 'M-60 20C-68 -66 68 -66 60 20Z', f, 11); shape(c, 'M-68 8Q0 -6 68 8L66 34Q0 20 -66 34Z', '#fff', 10); oval(c, 0, -52, 22, 22, '#fff', 10); };
const tyrol = c => { shape(c, 'M-44 10C-50 -60 -10 -68 2 -52C18 -68 50 -54 44 10Z', '#3f7a4c', 11); shape(c, 'M-82 18Q0 -18 82 18Q0 40 -82 18Z', '#3f7a4c', 10); line(c, 'M-43 -2Q0 -18 43 -2', '#ffe14d', 9); shape(c, 'M32 -14C44 -66 70 -80 82 -74C80 -48 64 -24 40 -12Z', RED, 8); };

function excuseMe(c) {
  slope(c, 0); cloud(c, 500, 140, 1.1);
  for (const [x, y, k] of [[395, 760, .55], [455, 757, .4], [560, 758, .45], [615, 761, .6]]) fir(c, x, y, k);
  // speed, from the middle outwards
  for (let i = 0; i < 26; i++) { const t = i / 26 * Math.PI * 2 + .12, r = 505 + (i % 3) * 45, x = 500 + Math.cos(t) * r, y = 470 + Math.sin(t) * r; if (y < 760) bolt(c, x - Math.cos(t) * 60, y - Math.sin(t) * 60, t * 180 / Math.PI, 330, 26 + (i % 2) * 14); }
  put(c, 192, 826, .93, -5, () => roundTourist(c, 1, { suit: '#ff7a1a', dark: '#d95a12', stripe: '#ffe14d', pants: '#7a35e0', skin: '#f2b48c', hair: '#6b3b22', hat: bobbleHat('#ff3fa4'), ski: RED, tash: 1 }));
  put(c, 808, 826, .93, 5, () => roundTourist(c, -1, { suit: '#12c4c9', dark: '#0e98a8', stripe: '#ff3fa4', pants: '#2b2a78', skin: '#a86b48', hair: '#1f1b2e', hat: tyrol, ski: '#ffe14d', tash: 0 }));
  for (const s of [-1, 1]) line(c, `M${500 + s * 462} 440q${s * 26} 26 ${s * 8} 62M${500 + s * 444} 640q${s * 30} 20 ${s * 16} 58`, INK, 9);
  // tracks and the spray thrown out behind
  line(c, 'M448 920Q470 760 492 660M552 920Q530 760 508 660', '#cfdcf6', 24);
  puffs(c, [[455, 880, 34], [398, 868, 52], [330, 885, 66], [255, 925, 56], [200, 966, 44], [340, 955, 70], [430, 950, 52]]);
  puffs(c, [[545, 880, 34], [602, 868, 52], [670, 885, 66], [745, 925, 56], [800, 966, 44], [660, 955, 70], [570, 950, 52]]);
  for (const [x, y, r] of [[292, 790, 16], [255, 835, 10], [710, 795, 14], [752, 838, 11], [350, 800, 9], [652, 806, 8]]) oval(c, x, y, r, r, '#fff', 7);
  // clods flung off the edges
  for (const s of [-1, 1]) for (const [x, y, r] of [[235, 852, 15], [186, 884, 11], [136, 915, 8], [268, 820, 9], [112, 958, 13]]) { const q = 500 + s * (500 - x); line(c, `M${q - s * r * 1.6} ${y - r * .5}l${-s * r * 2.6} ${-r * .9}`, '#9db4e8', r * .8); oval(c, q, y, r, r, '#fff', 8); }
  for (const [x, y, r] of [[160, 900, 12], [862, 896, 13]]) oval(c, x, y, r, r, '#fff', 8);
  shade(c, 500, 912, 150, 22);
  her(c, { ...Skier.POSES.glide, hip: 80, knee: 16, stance: 20, lean: -3, head: 3, handLx: -70, handLy: -22, handRx: 70, handRy: -22, poleL: -64, poleR: 64, hairX: 10, hairUp: 34, mouth: 'smile' }, 500, 905, 680);
  // chips of snow flying past the skis
  for (const [x, y, r] of [[300, 985, 18], [705, 990, 15]]) oval(c, x, y, r, r, '#fff', 8);
}
// ---- tourist attraction ----
function panorama(c) {
  const sky = c.createLinearGradient(0, 0, 0, 560); sky.addColorStop(0, '#4fb4f7'); sky.addColorStop(1, '#d9f3ff'); c.fillStyle = sky; c.fillRect(0, 0, 1000, 1000);
  oval(c, 862, 108, 62, 62, '#ffe14d', 0); cloud(c, 250, 96, .9); cloud(c, 700, 190, .65);
  // far range
  shape(c, 'M-40 440L90 290L190 380L300 250L430 400L580 270L700 370L840 240L1040 420V700H-40Z', '#b9d4f7', 10);
  flat(c, 'M300 250L352 310L318 300L292 330L262 296ZM840 240L896 290L856 284L832 312L800 278ZM90 290L128 328L96 322L66 318Z', '#fff');
  // the big one
  const peak = 'M150 640L390 270L450 190L500 80L556 180L610 210L660 300L880 640Z';
  shape(c, peak, '#6f8fd8', 13); c.save(); c.clip(new Path2D(peak));
  flat(c, 'M500 80L556 180L610 210L660 300L880 640H640L560 430L590 390L520 250Z', '#56709f');
  flat(c, 'M500 80L556 180L610 210L660 300L700 362L650 340L630 390L590 300L560 340L520 250L490 320L450 280L400 350L380 286L450 190Z', '#fff');
  flat(c, 'M556 180L610 210L660 300L700 362L650 340L630 390L590 300L566 326L540 220Z', '#cfdcf6'); c.restore();
  line(c, 'M300 500L360 440M690 470L730 540M420 470L450 430', '#cfdcf6', 14);
  // near slopes, a lake in the valley and toy-sized firs
  shape(c, 'M-40 470Q130 420 330 620H-40ZM1040 450Q850 440 670 620H1040Z', '#2f8f7a', 11);
  shape(c, 'M-40 570Q260 520 500 590Q760 520 1040 560V720H-40Z', '#e9f2ff', 11);
  oval(c, 500, 622, 190, 30, '#43b0f0', 9); line(c, 'M400 616h60M530 632h70', '#bdf0ff', 8);
  for (const [x, y, k] of [[40, 548, .5], [90, 575, .4], [150, 590, .33], [850, 580, .36], [920, 560, .48], [975, 540, .4], [285, 608, .25], [715, 604, .27]]) fir(c, x, y, k);
}
function terrace(c) {
  shape(c, 'M-40 700H1040V1040H-40Z', '#d9975a', 13); for (let y = 752; y < 1000; y += 56) line(c, `M0 ${y}H1000`, '#a8683a', 7);
  for (let i = 0; i < 10; i++) line(c, `M${40 + i * 108 + (i % 2) * 40} ${706 + (i % 4) * 56}v44`, '#a8683a', 6);
  // the railing
  for (let x = 20; x <= 1000; x += 120) shape(c, `M${x - 12} 610H${x + 12}V712H${x - 12}Z`, '#8a5236', 9);
  shape(c, 'M-30 596H1030V626H-30Z', '#b06a35', 10); line(c, 'M0 604H1000', '#e0a262', 6); line(c, 'M0 668H1000', INK, 24); line(c, 'M0 668H1000', '#b06a35', 12);
}
function viewSign(c) {
  line(c, 'M868 700V300', INK, 34); line(c, 'M868 700V300', '#a8683a', 18);
  put(c, 858, 330, 1, 7, () => {
    shape(c, 'M-160 0L-92 -68V-50H112Q124 -50 124 -38V38Q124 50 112 50H-92V68Z', '#ffe14d', 13);
    centred(c, 'VIEW', 16, 24, 70, '#fff', undefined, 180);
  });
}
function telescope(c) {
  shape(c, 'M862 800L874 540H898L910 800Z', '#8b92b5', 10); put(c, 884, 520, 1, -28, () => { shape(c, 'M-78 -30H36L48 -44H84V44H48L36 30H-78Z', '#ee1c36', 12); flat(c, 'M-72 8H34L46 20H78V38H50L38 24H-72Z', '#b20c35'); oval(c, 84, 0, 13, 42, '#bdf0ff', 10); shape(c, 'M-100 -20H-78V20H-100Z', '#3b3a55', 9); line(c, 'M-60 -16H20', '#ff8d92', 9); });
  shape(c, 'M856 548H912V610Q884 626 856 610Z', '#c5cbe0', 10); line(c, 'M884 562v24', INK, 8); oval(c, 884, 598, 7, 7, '#ffe14d', 4);
}
// A holidaymaker taking a picture: a camera at the face, or a phone held out to one side
function snapper(c, x, y, k, o) {
  const { look = 0, cam = 0, flash = 0, side = -1, other, flip = 0 } = o;
  shade(c, x, y, 52 * k);
  put(c, x, y, k, 0, () => {
    const wear = { ...cast.TOURISTS[look % 5], shades: '', mouth: 'smile', ...o.wear };
    if (cam) {
      cast.person(c, { ...wear, arms: [[-25, -156], [25, -156]] });
      cast.camera(c, 0, -156, .9, flash);
      for (const s of [-1, 1]) oval(c, s * 27, -153, 11, 12, '#4b2fa8', 7);
    } else {
      const hand = [side * 58, -188], rest = other || [-side * 52, -100];
      cast.person(c, { ...wear, arms: side < 0 ? [hand, rest] : [rest, hand], head: side * 5 });
      cast.phone(c, hand[0], hand[1] - 16, 1.15, side * 8); oval(c, hand[0], hand[1], 11, 11, '#4b2fa8', 7);
    }
    if (flip) line(c, 'M-60 -228l-16 -16M-42 -240l-6 -20', '#fff', 7);
  });
}
const cone = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-17 -4H17L0 46Z', '#e8a84a', 8); line(c, 'M-10 8L8 22M10 8L-6 26', '#a8683a', 3.500); oval(c, 0, -14, 21, 19, '#ff9ac4', 8); oval(c, 0, -40, 16, 15, '#fff6e0', 8); oval(c, 2, -56, 7, 7, RED, 6); });
function iceCart(c) {
  shade(c, 100, 970, 130);
  line(c, 'M62 842V690', INK, 20); line(c, 'M62 842V690', '#c5cbe0', 9);
  shape(c, 'M-60 712Q62 570 184 712Q153 692 123 712Q92 692 62 712Q31 692 1 712Q-30 692 -60 712Z', '#12c4c9', 11); flat(c, 'M1 712Q14 650 62 642Q34 668 34 700Q16 698 1 712ZM123 712Q110 650 62 642Q90 668 90 700Q108 698 123 712Z', '#fff');
  shape(c, 'M-30 832H192Q200 832 198 842L188 940H-30Z', '#fff', 12); flat(c, 'M-30 906H190L188 936H-30Z', '#ffb5d2'); shape(c, 'M-30 818H204V842H-30Z', '#ff3fa4', 10);
  centred(c, 'ICE CREAM', 84, 892, 40, '#ff3fa4', undefined, 190);
  for (const x of [20, 150]) { oval(c, x, 950, 32, 32, '#3b3a55', 10); oval(c, x, 950, 11, 11, '#c5cbe0', 6); }
  cone(c, 26, 800, .7);
}
function attraction(c) {
  panorama(c); terrace(c); viewSign(c); put(c, 988, -88, 1, 0, () => telescope(c), -1);
  // the photographer, in mid air behind everyone's hats
  him(c, { ...Paparazzo.POSES.snap, flash: .7, footLy: -12, footRy: -2 }, 262, 530, 1.75);
  line(c, 'M222 548q-4 24 -14 40M262 556v44M302 548q6 22 16 36', INK, 9);
  snapper(c, 78, 790, 1.3, { look: 0, cam: 1 });
  snapper(c, 335, 778, 1.25, { look: 3, side: -1, wear: { skin: '#8d5a3c' } });
  snapper(c, 668, 778, 1.25, { look: 2, cam: 1, flash: .5 });
  snapper(c, 918, 800, 1.3, { look: 4, cam: 1 });
  snapper(c, 776, 862, 1.38, { look: 1, side: 1 });
  // one is also buying an ice cream, without looking away
  snapper(c, 236, 868, 1.34, { look: 5, side: 1, other: [-66, -112], wear: { suit: '#c6ff2e', suit2: '#7a35e0', pants: '#3456d8', hat: 'tyrol', hair: '#b9793f', tash: 1 } });
  put(c, 22, 0, 1, 0, () => iceCart(c)); cone(c, 150, 700, 1.1); oval(c, 150, 726, 14, 14, '#4b2fa8', 9);
  // the pedestal
  shade(c, 500, 975, 210, 30);
  shape(c, 'M352 868L338 966Q500 1000 662 966L648 868Z', '#d8d3e6', 13); flat(c, 'M590 882L642 876L655 962Q630 970 604 974Z', '#b3acc9');
  oval(c, 500, 864, 168, 30, '#f4f1fb', 12);
  shape(c, 'M396 906H604V958H396Z', '#e8b63c', 9); line(c, 'M402 912H598', '#fff2a8', 6); for (const x of [408, 592]) oval(c, x, 932, 4, 4, INK, 0);
  c.textAlign = 'center'; c.font = '36px "Lilita One",sans-serif'; c.fillStyle = INK; c.fillText('MUST SEE', 500, 946); c.textAlign = 'left';
  for (const [x, y, r] of [[352, 330, 22], [660, 470, 16], [330, 520, 13]]) shape(c, `M${x} ${y - r}Q${x + r * .2} ${y - r * .2} ${x + r} ${y}Q${x + r * .2} ${y + r * .2} ${x} ${y + r}Q${x - r * .2} ${y + r * .2} ${x - r} ${y}Q${x - r * .2} ${y - r * .2} ${x} ${y - r}Z`, '#fff29a', 6);
  shade(c, 500, 865, 120, 16);
  her(c, { ...Skier.POSES.pose, gear: 0, heading: 14, hip: 108, stance: 17, hipX: 6, lean: -6, head: 8, handLx: -36, handLy: 2, handRx: 53, handRy: -126, mouth: 'smile' }, 500, 866, 570);
}
// ---- souvenir shop ----
// Where one of the star's hands ends up on the picture (the rig shortens an arm that is asked to reach too far)
function handAt(pose, side, x, y, h) {
  const q = { ...Skier.BASE, ...Skier.POSES.pose, ...pose }, he = isHim(), a = q.lean * Math.PI / 180, sx = side * (he ? 32.5 : 20), sy = he ? -56 : -60.5;
  const x0 = q.hipX + sx * Math.cos(a) - sy * Math.sin(a), y0 = -q.hip + sx * Math.sin(a) + sy * Math.cos(a);
  const dx = q.hipX + (side < 0 ? q.handLx : q.handRx) - x0, dy = -q.hip + (side < 0 ? q.handLy : q.handRy) - y0, t = Math.min(1, 76 / Math.hypot(dx, dy));
  return [x + (x0 + dx * t) * h / 237, y + (y0 + dy * t) * h / 237];
}
// the merchandise: a big head on a spring. Base at 0,0, about 118 tall
function bobble(c, x, y, k, a = 0, body = RED) {
  put(c, x, y, k, 0, () => {
    oval(c, 0, -4, 25, 8, '#3436a8', 6);
    for (const s of [-1, 1]) oval(c, s * 19, -28, 7, 9, '#ffc793', 5);
    shape(c, 'M-13 -40H13L19 -7H-19Z', body, 7); line(c, 'M-15 -20H15', YEL, 5);
    line(c, 'M-7 -41L7 -45L-7 -50L7 -55', INK, 8); line(c, 'M-7 -41L7 -45L-7 -50L7 -55', '#c5cbe0', 3);
    put(c, 0, -56, 1, a, () => {
      shape(c, 'M-36 -28C-44 -74 44 -74 36 -28C44 -6 48 4 40 6Q30 4 26 -6H-26Q-30 4 -40 6C-48 4 -44 -6 -36 -28Z', YEL, 7);
      oval(c, 0, -26, 29, 28, '#ffc793', 6);
      shape(c, 'M-33 -34C-30 -68 30 -68 33 -34C16 -50 2 -52 -8 -46C-18 -52 -28 -46 -33 -34Z', YEL, 5);
      shape(c, 'M-30 -40H30Q32 -20 16 -20Q4 -20 0 -28Q-4 -20 -16 -20Q-32 -20 -30 -40Z', '#ff8a1f', 5); line(c, 'M-21 -28L-15 -35', '#fff', 4);
      shape(c, 'M-12 -12Q0 -8 12 -12Q9 -1 0 -1Q-9 -1 -12 -12Z', '#fff', 3.500);
    });
  });
}
const face = (c, x, y, k) => put(c, x, y, k, 0, () => { oval(c, 0, 0, 14, 15, YEL, 4); oval(c, 0, 4, 9, 10, '#ffc793', 0); shape(c, 'M-11 -3H11V3H-11Z', '#ff8a1f', 3); line(c, 'M-4 9q4 4 8 0', INK, 2.5); });
const souvenirMug = (c, x, y) => put(c, x, y, 1, 0, () => { line(c, 'M22 -46q24 2 18 18t-20 14', INK, 18); line(c, 'M22 -46q24 2 18 18t-20 14', '#fff', 7); shape(c, 'M-28 -62H28V-8Q28 0 18 0H-18Q-28 0 -28 -8Z', '#fff', 8); flat(c, 'M-24 -52H24V-12H-24Z', RED); face(c, 0, -32, 1.2); });
const globe = (c, x, y) => put(c, x, y, 1, 0, () => { oval(c, 0, -48, 34, 34, '#cfefff', 8); flat(c, 'M-28 -34L-10 -58L2 -44L12 -54L28 -34Q0 -18 -28 -34Z', '#fff'); face(c, 0, -46, 1); for (const [u, v] of [[-18, -62], [14, -68], [22, -48], [-22, -44]]) oval(c, u, v, 3, 3, '#fff', 0); line(c, 'M-22 -62q6 -10 16 -12', '#fff', 6); shape(c, 'M-28 -20H28L34 0H-34Z', RED, 8); line(c, 'M-22 -10H22', YEL, 5); });
const postcard = (c, x, y, a, v) => put(c, x, y, 1, a, () => { shape(c, 'M-28 -38H28V38H-28Z', '#fff', 7); flat(c, 'M-22 -32H22V24H-22Z', v ? RED : YEL); if (v) { face(c, 0, -2, 1.1); oval(c, 13, -23, 6, 6, YEL, 0); } else { flat(c, 'M-22 24L-4 -10L8 8L14 0L22 12V24Z', RED); oval(c, 9, -18, 8, 8, '#fff', 0); } line(c, 'M-18 31H12', '#8fa0c4', 4); });
function stall(c) {
  shade(c, 318, 960, 340, 34);
  // inside
  shape(c, 'M46 240H590V780H46Z', '#8a5236', 13); for (let x = 100; x < 590; x += 60) line(c, `M${x} 250V770`, '#7a4630', 6);
  const plank = y => { shape(c, `M52 ${y}H584V${y + 20}H52Z`, '#d9975a', 9); line(c, `M64 ${y + 6}H572`, '#f0b878', 5); };
  plank(440); plank(584); plank(720);
  [[112, -9], [213, 7], [314, -5], [415, 10], [516, -8]].forEach(([x, a], i) => bobble(c, x, 440, 1.12, a, i % 2 ? '#3436a8' : RED));
  souvenirMug(c, 108, 584); globe(c, 198, 584); souvenirMug(c, 288, 584); globe(c, 380, 584); souvenirMug(c, 462, 584); globe(c, 546, 584);
  for (let i = 0; i < 7; i++) postcard(c, 98 + i * 74, 678, (i % 3 - 1) * 6, i % 2);
  // counter
  shape(c, 'M34 760H602L590 952H46Z', '#d9975a', 13); for (let x = 112; x < 590; x += 78) line(c, `M${x} 782V946`, '#a8683a', 6);
  shape(c, 'M20 744H616V780H20Z', '#b06a35', 12); line(c, 'M34 754H600', '#e0a262', 6);
  put(c, 512, 852, 1, -5, () => { shape(c, 'M-86 -46H64L94 0L64 46H-86Z', '#fff', 10); oval(c, 66, 0, 9, 9, '#8fd4ff', 5); centred(c, '9.90', -14, 21, 60, RED, undefined, 130); });
  bobble(c, 356, 746, 1, -13); souvenirMug(c, 442, 746); bobble(c, 540, 746, .9, 12, '#3436a8');
  // posts, awning and name
  for (const x of [46, 590]) { shape(c, `M${x - 16} 230H${x + 16}V760H${x - 16}Z`, '#b06a35', 11); line(c, `M${x - 4} 250V740`, '#e0a262', 6); }
  const roof = 'M42 164H594L640 268Q610 312 569 268Q533 312 498 268Q462 312 427 268Q391 312 356 268Q320 312 285 268Q249 312 214 268Q178 312 143 268Q107 312 72 268Q36 312 -4 268Z';
  shape(c, roof, '#fff', 14); c.save(); c.clip(new Path2D(roof)); for (let i = 0; i < 9; i += 2) flat(c, `M${42 + i * 61.3} 164H${42 + (i + 1) * 61.3}L${-4 + (i + 1) * 71.6} 320H${-4 + i * 71.6}Z`, RED); c.restore(); line(c, roof, INK, 7); line(c, 'M-2 268H638', '#1c123533', 6);
  put(c, 318, 114, 1, -2, () => { for (const x of [-190, 190]) line(c, `M${x} 30V60`, INK, 18); shape(c, 'M-262 -56Q0 -74 262 -56Q276 0 262 52Q0 40 -262 52Q-276 0 -262 -56Z', '#ffe14d', 13); for (const x of [-236, 236]) oval(c, x, -2, 9, 9, RED, 5); centred(c, 'SOUVENIRS', 0, 28, 86, '#fff', undefined, 430); });
}
const bag = (c, x, y, w, h, f, motif) => put(c, x, y, 1, 0, () => { line(c, `M${-w * .24} 22C${-w * .3} -18 ${w * .3} -18 ${w * .24} 22`, INK, 14); line(c, `M${-w * .24} 22C${-w * .3} -18 ${w * .3} -18 ${w * .24} 22`, '#fff', 5); shape(c, `M${-w * .42} 18H${w * .42}L${w / 2} ${h}H${-w / 2}Z`, f, 9); flat(c, `M${w * .18} 24H${w * .39}L${w * .46} ${h - 6}H${w * .24}Z`, '#1c123522'); if (motif) face(c, -4, h * .58, 1.2); });
function shopper(c) {
  shade(c, 158, 978, 130, 22);
  put(c, 174, 970, 1.5, -8, () => {
    cast.person(c, { suit: '#12c4c9', suit2: '#ff3fa4', pants: '#5b2a86', hat: 'cap', hatC: '#ffe14d', hair: '#b4442a', tash: 1, mouth: 'grin', feet: [[-40, -10], [26, 0]], arms: [[-72, -112], [70, -118]], head: -7 });
    bag(c, -92, -108, 54, 80, '#ff3fa4'); bag(c, -62, -106, 58, 92, '#ffe14d', 1);
    bobble(c, 66, -88, .62, 14); bag(c, 68, -116, 66, 88, '#fff', 1); bag(c, 98, -112, 46, 66, RED);
    for (const s of [-1, 1]) oval(c, s * 72, s < 0 ? -112 : -118, 12, 12, '#4b2fa8', 8);
  });
  cast.heart(c, 70, 660, 1.1); cast.heart(c, 290, 640, .8);
}
function souvenirs(c) {
  slope(c, 0);
  for (const [x, y, k] of [[945, 760, 1.5], [860, 735, .95], [672, 720, .7]]) fir(c, x, y, k);
  put(c, -22, 0, 1, 0, () => stall(c)); shopper(c);
  put(c, 942, 270, 1, 10, () => centred(c, '?', 0, 44, 140, '#ffe14d'));
  shade(c, 800, 955, 150, 26);
  const x = 800, y = 946, h = 640;
  const pose = { gear: 0, heading: -14, hip: 106, hipX: 3, lean: 2, head: -11, look: -.8, stance: 18, handLx: -72, handLy: -92, handRx: 34, handRy: 0, mouth: 'oh', hairX: 8 };
  her(c, pose, x, y, h);
  const [hx, hy] = handAt(pose, -1, x, y, h);
  bobble(c, hx, hy + 14, 1.55, -15);
  oval(c, hx, hy, 24, 24, RED, 9); line(c, `M${hx - 11} ${hy - 8}q12 -6 22 2M${hx - 12} ${hy + 5}q12 -5 23 3`, INK, 5);
  for (const s of [-1, 1]) line(c, `M${hx + s * 82} ${hy - 172}q${s * 16} 22 ${s * 4} 46`, INK, 9);
}
export default [
  { id: 'plow1', name: 'Excuse me', hint: 'Through the narrowest gap in tourism.', heads: ['Coming through! Mind your knees', 'Not on the map, but quite a shortcut'], draw(c) {
    excuseMe(c);
  } },
  { id: 'plow2', name: 'Tourist attraction', hint: 'Nobody looks at the mountain.', heads: ['There is a mountain too, apparently', 'Five stars. Would point again.'], draw(c) {
    attraction(c);
  } },
  { id: 'plow3', name: 'Souvenir shop', hint: 'It nods if you tap it.', heads: ['Nods when you tap it. 9.90.', 'The mug sold out in an hour'], draw(c) {
    souvenirs(c);
  } }
];
