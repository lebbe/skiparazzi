// The photo with the woman in the blue Paparazski suit. The brand is real; she is not.
// We are the phone: her selfie stick comes straight at us, and so does somebody else.
import { INK, P, shape, flat, line, oval, put } from './art.js';
import { her } from './sets.js';
import Skier from './skier.js';

const SUIT = '#2450e0', DARK = '#1737ac', DEEP = '#102a8a', LIGHT = '#5b86ff', GOLD = '#ffc928', GOLD2 = '#d98f12', GLOVE = '#2c2946', GLOVE2 = '#1f1b36', GLINT = '#6f6a9c';
const SKIN = '#f8c59f', SKIN2 = '#e59a74', HAIR = '#f7d36c', HAIR2 = '#dba23c', HAIR3 = '#fff0b4';
// a shape with an outline, its shadows and folds kept inside it
const cloth = (c, d, f, fn, w = 12) => { shape(c, d, f, w * 2); c.save(); c.clip(P(d)); fn(); c.restore(); };
const fade = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
// a lock of hair or a fold: thin at both ends
const lick = (c, x0, y0, x1, y1, x2, y2, w, f) => { const dx = x2 - x0, dy = y2 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w; flat(c, `M${x0} ${y0}Q${x1 + nx} ${y1 + ny} ${x2} ${y2}Q${x1 - nx} ${y1 - ny} ${x0} ${y0}Z`, f); };

function fir(c, x, y, k, f = '#17917f', f2 = '#0f6f66') {
  put(c, x, y, k, 0, () => {
    shape(c, 'M-9 4V-30H9V4Z', '#7a4a34', 9);
    shape(c, 'M0 -214L34 -150H20L52 -92H32L70 -26Q0 -8 -70 -26L-32 -92H-52L-20 -150H-34Z', f, 10);
    flat(c, 'M0 -214L34 -150H20L52 -92H32L70 -26Q40 -18 14 -17L22 -86H8L14 -146H4Z', f2);
    flat(c, 'M0 -214L18 -180Q2 -170 -8 -184L-16 -183ZM-34 -150L-26 -165Q-14 -152 -2 -162L-6 -148ZM-52 -92L-40 -114Q-26 -98 -8 -108L-14 -90ZM-70 -26L-54 -54Q-36 -34 -12 -46L-20 -20Z', '#ffffff');
  });
}
function cabin(c, x, y, k) {
  put(c, x, y, k, 0, () => {
    line(c, 'M0 -78V-40', INK, 13); line(c, 'M-20 -78H20', INK, 17); line(c, 'M-18 -78H18', '#c5cbe0', 6);
    shape(c, 'M-46 -40H46Q58 -40 58 -24V30Q56 52 34 52H-34Q-56 52 -58 30V-24Q-58 -40 -46 -40Z', '#ff7a1a', 10); flat(c, 'M36 -40H46Q58 -40 58 -24V30Q56 52 34 52H20Q38 40 38 20Z', '#d4560c');
    shape(c, 'M-44 -26H-6V8H-44ZM6 -26H44V8H6Z', '#bfeaff', 7); flat(c, 'M-40 -22H-22L-36 4H-40ZM10 -22H26L12 4H10Z', '#ffffff');
  });
}
function backdrop(c) {
  c.fillStyle = fade(c, 0, 470, '#4fb2f5', '#c6ecff'); c.fillRect(0, 0, 1000, 1000);
  for (const [x, y, k] of [[610, 128, 1.1]]) put(c, x, y, k, 0, () => flat(c, 'M-86 26C-112 26 -112 -8 -80 -10C-76 -44 -28 -50 -14 -24C6 -44 46 -34 46 -6C84 -12 94 26 66 26Z', '#ffffff'));
  // far mountains
  shape(c, 'M-30 420L70 262L128 330L250 178L360 330L470 236L560 320L660 190L770 330L880 226L1030 400V620H-30Z', '#a9c8f2', 9);
  flat(c, 'M250 178L360 330L330 372L292 320L262 352L250 300ZM660 190L770 330L742 372L704 330L680 352L668 300ZM880 226L1030 400V440L940 350L900 356ZM70 262L128 330L112 350L78 330Z', '#86abe2');
  flat(c, 'M250 178L300 247L276 262L254 240L228 268L202 238ZM660 190L708 250L688 268L664 244L636 268L614 246ZM880 226L922 274L900 290L878 266L856 282L842 262ZM70 262L98 295L70 310L44 303Z', '#ffffff');
  // the lift
  line(c, 'M-20 -32L1020 108', INK, 8); cabin(c, 936, 166, .92);
  // forest at the top of the run
  for (const [x, y, k] of [[20, 505, .74], [96, 486, .62], [160, 500, .7], [470, 452, .56], [530, 446, .6], [590, 440, .5], [905, 442, .62], [968, 470, .8]]) fir(c, x, y, k, '#2a8a86', '#1f6f72');
}
function piste(c) {
  const snow = 'M-30 520Q150 452 400 452Q640 396 760 396Q880 398 1030 470V1030H-30Z';
  cloth(c, snow, fade(c, 400, 1000, '#ffffff', '#e4eeff'), () => {
    // the groomer's stripes run down to us from the brow
    for (let i = -9; i < 13; i++) line(c, `M${740 + i * 17} 392Q${730 + i * 48} 600 ${660 + i * 150} 1040`, '#d3e1f8', 6);
    flat(c, 'M-30 640Q160 560 420 600Q300 700 -30 760Z', '#d6e4fb');
    // where somebody came down, not in a straight line
    for (const s of [0, 1]) line(c, `M${716 + s * 10} 392C${790 + s * 12} 410 ${960 + s * 14} 440 ${944 + s * 18} 520C${930 + s * 22} 600 ${760 + s * 30} 600 ${770 + s * 34} 760`, '#9dbbe9', 9);
  }, 6);
}
// what comes down the slope at full speed: two fans of snow from the edges, and what they throw about
function plume(c, x, y) {
  put(c, x, y, 1, 0, () => { c.scale(1.02, 1.2);
    const far = 'M-54 -52C-86 -78 -112 -98 -150 -150C-146 -120 -150 -104 -164 -92C-184 -104 -204 -112 -232 -112C-214 -92 -208 -76 -212 -58C-232 -58 -246 -50 -262 -36C-226 -30 -214 -14 -206 8C-150 44 -60 50 10 44C80 50 150 40 190 6C200 -18 214 -30 246 -40C230 -54 216 -58 198 -56C196 -78 204 -98 222 -122C194 -118 174 -108 158 -92C146 -108 144 -128 150 -160C122 -102 96 -78 62 -52Q4 -74 -54 -52Z';
    shape(c, far, '#ffffff', 17);
    flat(c, 'M10 44C-60 50 -150 44 -206 8C-150 14 -130 -14 -92 -8C-60 -4 -40 -30 6 -20C50 -34 70 -4 108 -10C140 -16 160 8 190 6C150 40 80 50 10 44Z', '#c3d8f8');
    for (const [a, b, d, e, g, h] of [[-60, -30, -110, -60, -150, -112], [-90, -14, -150, -34, -204, -78], [-96, 4, -160, -4, -214, -28], [70, -34, 112, -70, 140, -116], [96, -16, 150, -40, 196, -88], [100, 4, 160, -8, 206, -30]]) lick(c, a, b, d, e, g, h, 5, '#c3d8f8');
  });
  for (const [dx, dy, r] of [[-158, -212, 13], [-186, -246, 8], [206, -196, 14], [178, -232, 9], [120, 78, 11]]) put(c, x + dx, y + dy, r / 11, dx * .1, () => { shape(c, 'M-16 5C-24 -4 -14 -15 -5 -11C0 -20 15 -16 13 -5C23 -2 20 12 10 11C2 17 -12 15 -16 5Z', '#ffffff', 11); flat(c, 'M13 -5C23 -2 20 12 10 11C2 17 -12 15 -16 5Q8 12 13 -5Z', '#c3d8f8'); });
}

// ---- she with the phone ----
const SKULL = 'M-82 -24C-88 -124 88 -124 82 -24C83 26 58 70 18 95Q0 105 -18 95C-58 70 -83 26 -82 -24Z';
function hairBack(c) {
  // a few locks have a wind of their own
  shape(c, 'M-100 20C-122 52 -148 58 -184 40C-164 72 -128 78 -100 58Z', HAIR, 14); shape(c, 'M104 26C126 56 146 60 178 46C160 76 126 80 100 62Z', HAIR, 14);
  const d = 'M4 -132C-78 -140 -120 -78 -112 -8C-106 40 -126 70 -130 112C-120 176 -90 196 -56 204C-20 214 30 212 62 202C100 192 126 160 126 104C116 66 110 40 112 -8C116 -80 80 -132 4 -132Z';
  cloth(c, d, '#c98d2c', () => { flat(c, 'M-56 60C-46 120 -60 170 -46 220H62C48 170 56 110 58 60Z', '#a56a1e'); lick(c, -84, 40, -92, 120, -70, 196, 8, HAIR2); lick(c, 84, 40, 92, 120, 74, 192, 8, HAIR2); }, 9);
}
function face(c) {
  cloth(c, SKULL, SKIN, () => {
    flat(c, 'M84 -60C74 14 54 62 4 104H100V-60Z', '#f0ae88'); flat(c, 'M-90 -130H90V-20C78 -62 50 -84 28 -104C-10 -72 -62 -60 -76 0H-90Z', '#eba57f');
    oval(c, -54, 42, 20, 12, '#ff7f7a77', 0, -.25); oval(c, 54, 40, 16, 9, '#ff6f7088', 0, .25);
    lick(c, -40, 27, -54, 28, -66, 16, 4, '#ffe9d6');
  }, 8);
  // brows, just over the frames
  flat(c, 'M-17 -54Q-46 -72 -76 -46Q-46 -61 -19 -47Q-12 -47 -17 -54Z', '#94602a'); flat(c, 'M22 -56Q52 -78 82 -50Q52 -67 24 -49Q17 -49 22 -56Z', '#94602a');
  line(c, 'M-7 33Q3 41 13 32', '#c97650', 4.500); lick(c, 3, 0, 1, 12, 4, 25, 4, '#ffe9d6'); // nose
  // lips: closed, and very pleased
  flat(c, 'M-27 60C-18 55 -9 49 -4 49Q2 53 8 49C14 49 25 53 35 55C27 74 14 80 3 80C-9 79 -20 71 -27 60Z', '#ea3f66');
  flat(c, 'M-27 60C-18 55 -9 49 -4 49Q2 53 8 49C14 49 25 53 35 55Q17 63 3 63Q-13 65 -27 60Z', '#bd1f4c'); line(c, 'M-31 58Q-13 66 3 63Q19 63 38 52', '#6b1236', 4); lick(c, -9, 71, 2, 74, 14, 69, 3.500, '#ffa6bb');
  line(c, 'M40 46Q45 52 42 58', '#c97650', 3.500);
}
function shades(c) {
  const lens = 'M-88 -36Q-46 -40 -10 -31Q-5 -28 -6 -18C-8 2 -22 10 -44 9C-70 8 -84 -6 -88 -36Z', lens2 = 'M14 -31Q50 -40 90 -36C86 -6 72 8 48 9C26 10 13 2 11 -18Q10 -28 14 -31Z';
  line(c, 'M-12 -22Q2 -31 16 -22', INK, 11);
  for (const [d, x] of [[lens, -48], [lens2, 50]]) cloth(c, d, '#2a2640', () => {
    // in the glass: the snow, the sky, and the phone she is looking at
    flat(c, `M${x - 50} -46H${x + 50}V-16Q${x} -24 ${x - 50} -12Z`, '#53689f'); flat(c, `M${x - 34} -40h12l-16 52h-12Z`, '#aebfec'); 
    c.fillStyle = '#e8f1ff'; c.beginPath(); c.roundRect(x, -24, 17, 25, 4); c.fill(); c.fillStyle = '#ff3b5c'; c.beginPath(); c.arc(x + 8.500, -16, 3, 0, 7); c.fill(); line(c, `M${x + 8.500} 2V11`, '#ff3fa4', 4);
  }, 6);
}
function hairFront(c) {
  // parted at the side; the big sweep goes the other way
  const left = 'M30 -124C-36 -150 -118 -112 -115 -34C-113 14 -134 44 -132 88C-131 118 -154 134 -178 136C-162 150 -142 152 -128 148C-134 166 -148 180 -166 186C-124 194 -90 168 -85 124C-82 88 -102 52 -89 4C-88 -50 -42 -66 22 -98L30 -124Z';
  const right = 'M30 -124C94 -130 122 -78 114 -18C109 26 130 54 128 96C127 124 142 140 162 146C148 156 134 156 124 152C126 166 134 178 146 184C108 186 84 158 82 118C81 82 100 44 89 2C86 -48 60 -76 22 -98L30 -124Z';
  cloth(c, right, HAIR, () => { flat(c, 'M130 -90C100 -20 100 30 112 80C118 120 126 160 170 190V-90Z', HAIR2); lick(c, 40, -112, 96, -66, 98, 30, 6, HAIR2); lick(c, 52, -116, 108, -90, 106, -20, 5, HAIR3); lick(c, 98, 50, 94, 110, 116, 160, 6, HAIR2); }, 8);
  cloth(c, left, HAIR, () => { flat(c, 'M-40 -80C-94 -30 -100 30 -104 70C-104 120 -110 164 -170 190H-60V-60Z', HAIR2); lick(c, 20, -120, -70, -92, -96, -6, 6, HAIR2); lick(c, 0, -128, -86, -122, -102, -30, 9, HAIR3); lick(c, -104, 20, -122, 80, -124, 128, 5, HAIR2); lick(c, -112, 60, -122, 100, -146, 134, 4, HAIR3); }, 8);
}
// The suit is the point: close at the waist, long over the hips, and every seam follows her
const BODY = 'M270 428C246 440 222 448 214 478C210 516 214 540 220 566C224 596 252 622 256 652C256 690 176 726 160 790C142 856 174 950 194 1030C204 1072 206 1130 200 1200H272C284 1130 280 1080 284 1030C292 960 302 910 305 856C312 910 322 950 324 1010C328 1070 318 1130 322 1200H388C392 1130 382 1080 388 1030C404 950 432 850 414 772C402 734 370 700 368 654C370 624 412 598 418 560C424 530 430 508 426 474C418 446 398 436 376 426Z';
const soft = (c, x, y, rx, ry, a, f) => { c.save(); c.translate(x, y); c.rotate(a * Math.PI / 180); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, f); g.addColorStop(1, f.slice(0, 7) + '00'); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); };
function body(c) {
  cloth(c, BODY, SUIT, () => {
    // the shade side of the chest, the waist, and each leg
    flat(c, 'M460 440C424 500 414 552 388 588C362 616 350 632 350 656C352 706 388 738 396 790C402 850 376 930 364 1010C358 1080 368 1140 360 1210H480V440Z', DARK);
    flat(c, 'M196 540C214 588 240 616 246 646L262 652C262 632 240 606 230 574Z', DARK);
    flat(c, 'M305 846C296 900 270 960 262 1030C256 1090 262 1150 250 1210H300Z', DARK);
    flat(c, 'M226 566Q270 612 314 584Q356 610 400 560Q388 606 352 612Q328 612 314 598Q296 616 268 612Q240 604 226 566Z', DARK);
    // light on the cloth
    soft(c, 206, 812, 36, 92, 8, '#7ea2ffcc'); soft(c, 236, 980, 20, 110, -9, '#7ea2ff99'); soft(c, 350, 900, 22, 110, 6, '#7ea2ff88');
    lick(c, 182, 770, 160, 830, 184, 906, 6, LIGHT); lick(c, 266, 636, 276, 652, 268, 672, 3, LIGHT);
    // seams from the arms, in at the waist and all the way down the outside of the legs
    line(c, 'M236 500C244 556 276 604 280 652C280 706 204 744 198 806C190 880 212 960 226 1040C232 1090 234 1140 226 1210M394 500C388 556 350 604 346 652C348 706 384 744 388 804C394 880 368 960 358 1040C352 1090 362 1140 358 1210', DEEP, 4.4);
    // a few folds, where she bends
    lick(c, 262, 700, 288, 716, 306, 712, 4, DARK); lick(c, 364, 700, 344, 716, 328, 714, 4, DEEP); lick(c, 302, 836, 266, 806, 214, 800, 5, DARK); lick(c, 308, 836, 344, 806, 388, 800, 5, DEEP); line(c, 'M305 826V862', INK, 8); lick(c, 222, 1040, 246, 1056, 270, 1046, 4, DARK); lick(c, 330, 1040, 350, 1054, 374, 1042, 4, DEEP);
  }, 9);
  // the belt sits in the waist
  cloth(c, 'M253 634Q312 656 371 632L374 672Q312 698 248 676Z', DARK, () => { line(c, 'M250 646Q312 669 376 643', SUIT, 6); flat(c, 'M352 626H390V700H356Z', DEEP); }, 7);
  put(c, 312, 665, .86, 1, () => { shape(c, 'M-27 -29H27V29H-27Z', GOLD, 15); flat(c, 'M16 -29H27V29H-27V20H16Z', GOLD2); shape(c, 'M-15 -17H9V11H-15Z', DARK, 5); flat(c, 'M-24 -26H4L0 -21H-19V8L-24 14Z', '#fff0a8'); });
}
function neck(c) {
  cloth(c, 'M294 320H376V404L324 506L280 430Q294 410 294 380Z', SKIN, () => { flat(c, 'M280 300H390V396Q346 420 286 372Z', SKIN2); line(c, 'M294 434Q308 444 318 450M356 424Q342 440 332 448', SKIN2, 5); }, 6);
  // the zip, then the collar folded open
  line(c, 'M321 496L314 638', INK, 19); line(c, 'M321 500L314 636', GOLD, 9); for (let y = 512; y < 632; y += 13) line(c, `M${309.500 + (640 - y) * .05} ${y}h9`, GOLD2, 4); shape(c, 'M313 504H329L327 536Q321 544 315 536Z', GOLD, 9);
  cloth(c, 'M286 392C258 406 238 422 228 446L280 470L292 456L321 510C308 470 294 430 286 392Z', SUIT, () => { flat(c, 'M286 392C292 430 308 470 321 510L300 470Q276 440 272 402Z', DARK); }, 7);
  cloth(c, 'M374 384C398 396 416 412 424 432L370 466L356 452L321 510C334 470 364 428 374 384Z', DARK, () => { lick(c, 384, 398, 402, 412, 412, 430, 4, SUIT); }, 7);
}
// An arm: shoulder, elbow, wrist, each [x, y, half its width]. One outline round both halves.
function sleevePath(p) {
  const n = v => v.toFixed(1); let d = '';
  for (let i = 0; i < p.length - 1; i++) { const [x0, y0, r0] = p[i], [x1, y1, r1] = p[i + 1], a = Math.atan2(y1 - y0, x1 - x0), b = Math.acos((r0 - r1) / Math.hypot(x1 - x0, y1 - y0)), q = (x, y, r, t) => `${n(x + Math.cos(t) * r)} ${n(y + Math.sin(t) * r)}`;
    d += `M${q(x0, y0, r0, a - b)}L${q(x1, y1, r1, a - b)}A${r1} ${r1} 0 0 1 ${q(x1, y1, r1, a + b)}L${q(x0, y0, r0, a + b)}A${r0} ${r0} 0 1 1 ${q(x0, y0, r0, a - b)}Z`; }
  return d;
}
function hipArm(c) {
  // glove first, the sleeve over it
  put(c, 8, 8, 1, 0, () => cloth(c, 'M184 686C206 676 230 684 244 698C264 702 284 712 292 722C298 732 288 740 278 738C286 746 284 756 270 754C274 764 264 770 252 764C244 772 230 768 220 760C200 756 180 742 176 722Z', GLOVE, () => { line(c, 'M278 738Q258 734 246 726M270 754Q250 750 238 740M252 764Q236 760 228 750', '#0d0a1c', 5); lick(c, 208, 694, 234, 696, 264, 710, 4, GLINT); }, 7));
  cloth(c, sleevePath([[224, 472, 34], [104, 612, 25], [188, 706, 20]]), SUIT, () => {
    flat(c, 'M268 490L140 630L214 716L190 740L250 740L300 520Z', DARK); 
    lick(c, 208, 474, 150, 530, 108, 592, 5, LIGHT); lick(c, 142, 622, 120, 612, 98, 620, 4, DEEP); lick(c, 138, 602, 122, 594, 102, 596, 4, DEEP); lick(c, 148, 640, 130, 640, 112, 650, 4, DEEP);
  }, 9);
  flat(c, 'M284 428C254 438 232 446 216 456C226 470 246 492 256 520L300 540V440Z', SUIT); line(c, 'M222 452C238 468 248 492 250 518', DEEP, 4.4); // the sleeve is set in here
  shape(c, 'M190 676L215 700L194 726L167 702Z', DARK, 13);
}
// Down here x is across the stick and y is along it, towards us: the nearer, the bigger. The hand is at 0,0.
function stick(c) {
  const tube = (y0, y1, a0, a1, b0, b1, f, f2, l) => cloth(c, `M${a0} ${y0}Q${(a0 + b0) / 2} ${y0 + (b0 - a0) * .3} ${b0} ${y0}L${b1} ${y1}Q${(a1 + b1) / 2} ${y1 + (b1 - a1) * .42} ${a1} ${y1}Z`, f, () => { const m = .62, x0 = a0 + (b0 - a0) * m, x1 = a1 + (b1 - a1) * m; flat(c, `M${x0} ${y0 - 9}L${x1} ${y1}V${y1 + 99}H${b1 + 40}V${y0 - 9}Z`, f2); lick(c, a0 + (b0 - a0) * .24, y0 + 10, a0 + (b0 - a0) * .22, (y0 + y1) / 2, a1 + (b1 - a1) * .2, y1 + 6, (b1 - a1) * .045, l); }, 9);
  // a telescopic stick in brushed metal, one section inside the next, each with its own locking ring
  tube(292, 560, -58, -92, 58, 92, '#dfe5f3', '#a3acc9', '#ffffff');
  tube(256, 292, -68, -72, 68, 72, '#3a3658', GLOVE2, '#8f8ab5');
  tube(176, 256, -42, -50, 42, 50, '#dfe5f3', '#a3acc9', '#ffffff');
  tube(148, 176, -51, -54, 51, 54, '#3a3658', GLOVE2, '#8f8ab5');
  tube(60, 148, -32, -37, 32, 37, '#dfe5f3', '#a3acc9', '#ffffff');
}
function hand(c) {
  stick(c); for (const [f, w] of [[INK, 21], ['#ff3fa4', 8]]) line(c, 'M-40 -52C-92 -58 -112 -10 -98 40C-90 72 -66 70 -62 44', f, w); // the strap round her wrist
  // cuff, back of the hand, then four fingers round the handle, nearest last
  shape(c, 'M-50 -86Q4 -104 62 -90L68 -50Q8 -60 -48 -42Z', DARK, 17); line(c, 'M-41 -66Q8 -82 59 -70', SUIT, 7);
  cloth(c, 'M-34 -50C6 -62 60 -60 78 -34C102 4 110 66 94 112C80 138 44 134 20 120L-30 0Z', GLOVE, () => { flat(c, 'M80 -44C90 16 88 78 62 130H116V-44Z', GLOVE2); lick(c, 24, -38, 62, -26, 74, 32, 6, GLINT); }, 8);
  const F = [[2, -29, 46, 14, -9], [0, 1, 55, 18, -7], [2, 39, 64, 22, -5], [6, 84, 73, 27, -4]];
  F.forEach(([x, y, w, h, a]) => put(c, x, y, 1, a, () => cloth(c, `M${-w + h * .5} ${-h * .8}Q0 ${-h * 1.24} ${w} ${-h * .7}V${h * .8}Q0 ${h * 1.12} ${-w + h * .6} ${h}Q${-w - 4} ${h * .9} ${-w - 4} ${h * .05}Q${-w - 3} ${-h * .7} ${-w + h * .5} ${-h * .8}Z`, GLOVE, () => { flat(c, `M${-w - 9} ${h * .35}Q0 ${h * .75} ${w + 9} ${h * .2}V${h * 2}H${-w - 9}Z`, GLOVE2); lick(c, -w + 9, -h * .15, -w * .4, -h * .8, w * .3, -h * .55, h * .2, GLINT); }, 7)));
  cloth(c, 'M80 10C110 20 122 62 106 102C88 142 38 154 8 146C-16 138 -14 112 12 109C42 106 60 88 62 60C62 34 64 8 80 10Z', GLOVE, () => { flat(c, 'M112 40C108 90 80 130 4 128V160H130V40Z', GLOVE2); lick(c, 84, 28, 98, 62, 78, 98, 5, GLINT); }, 7);
}
function selfieArm(c) {
  // it comes towards us, so it grows on the way, but it is still an arm: shoulder, elbow, wrist
  cloth(c, sleevePath([[416, 472, 34], [506, 572, 32], [554, 692, 40]]), SUIT, () => {
    flat(c, 'M380 506L474 600L506 730L556 730L536 690L492 590L424 500L396 484Z', DARK);
    lick(c, 440, 468, 488, 512, 526, 560, 5, LIGHT); lick(c, 474, 594, 494, 576, 520, 578, 5, DEEP); lick(c, 482, 610, 504, 596, 528, 600, 4, DEEP); lick(c, 466, 574, 484, 562, 506, 560, 4, DEEP);
  }, 9);
  flat(c, 'M358 430C388 438 408 446 422 456C408 472 394 494 386 520L340 540V440Z', SUIT); line(c, 'M416 452C400 468 390 492 388 518', DEEP, 4.4);
  put(c, 572, 752, .78, -20, () => hand(c));
}
// her own skis, on show in the snow
function skis(c) {
  for (const [x, a, f, f2] of [[74, 5, '#c5cbe0', '#9aa3c6'], [42, -3, '#ffffff', '#d5dcef']]) put(c, x, 890, 1, a, () => {
    cloth(c, 'M-21 0C-17 -160 -17 -300 -22 -452Q-20 -496 0 -500Q20 -496 22 -452C17 -300 17 -160 21 0Z', f, () => { flat(c, 'M8 0V-500H30V0Z', f2); flat(c, 'M-30 -410H30V-392H-30ZM-30 -380H30V-372H-30Z', GOLD); }, 8);
    shape(c, 'M-24 -232H24L20 -170H-20Z', GLOVE, 10); line(c, 'M-14 -202H14', GOLD, 6);
  });
  shape(c, 'M-20 900C0 866 24 876 44 868C70 856 104 872 118 900Z', '#ffffff', 10); flat(c, 'M-20 906C30 890 80 890 124 906V912H-20Z', '#f3f8ff');
}
function live(c) {
  c.beginPath(); c.roundRect(44, 46, 168, 66, 20); c.lineWidth = 15; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#ee1c36'; c.fill(); oval(c, 76, 79, 11, 11, '#ffffff', 0); c.textAlign = 'center'; c.font = '46px "Lilita One",sans-serif'; c.fillStyle = '#ffffff'; c.fillText('LIVE', 144, 96);
}

export function paparazski(c) {
  c.save(); c.lineJoin = c.lineCap = 'round';
  backdrop(c); piste(c); skis(c); live(c);
  const X = 796, Y = 742, H = 490;
  plume(c, X + 6, Y + 10);
  her(c, { ...Skier.POSES.glide, heading: 6, lean: -14, hip: 92, hipX: 6, head: 14, look: -.3, knee: 11, stance: 22, footLx: -6, footRx: 10, footRy: -14, skiL: 2, skiR: 14, pitchR: 14, handLx: -72, handLy: -104, handRx: 80, handRy: -58, poleL: -150, poleR: 118, hairX: 18, hairUp: 52, mouth: 'open' }, X, Y, H);
  put(c, 330, 66, .9, 0, () => { c.translate(-344, -66); glamour(c); }); // down to the knees, so the cut of the suit shows
  c.restore();
}
function glamour(c) {
  put(c, 330, 282, 1.08, -7, () => hairBack(c));
  body(c); hipArm(c); selfieArm(c); neck(c);
  put(c, 330, 282, 1.08, -7, () => { face(c); shades(c); hairFront(c); });
}
