import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { her, him, slope } from '../sets.js';
import { isHim } from '../who.js';


const RED = '#ee1c36'; // her mitten
const blob = (c, x, y, rx, ry, f = '#c3d3f2') => oval(c, x, y, rx, ry, f, 0);
const star = (c, x, y, r, f = '#ffe14d', a = 0) => put(c, x, y, 1, a, () => { let d = ''; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, t = i * Math.PI / 5; d += `${i ? 'L' : 'M'}${(q * Math.sin(t)).toFixed(1)} ${(-q * Math.cos(t)).toFixed(1)}`; } shape(c, d + 'Z', f, 7); });
const pine = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-9 0h18v-22h-18z', '#7a3b2e', 8); shape(c, 'M0 -150L42 -90H24L56 -20H-56L-24 -90H-42Z', '#17a08c', 8); flat(c, 'M0 -150L24 -116Q0 -104 -24 -116Z', '#fff'); });

// ---- wet paint ----
function paintTree(c) {
  // branches with snow, above and to the sides of the trunk
  const tier = (x, y, w, h) => { shape(c, `M${x} ${y - h}L${x + w * .55} ${y - h * .4}L${x + w * .36} ${y - h * .38}L${x + w} ${y}Q${x + w * .6} ${y - 26} ${x + w * .42} ${y + 8}Q${x + w * .15} ${y - 24} ${x - w * .08} ${y + 10}Q${x - w * .35} ${y - 24} ${x - w * .55} ${y + 6}Q${x - w * .7} ${y - 22} ${x - w} ${y}L${x - w * .36} ${y - h * .38}L${x - w * .55} ${y - h * .4}Z`, '#178f7c', 13); flat(c, `M${x} ${y - h}L${x + w * .55} ${y - h * .4}L${x + w * .36} ${y - h * .38}L${x + w} ${y}Q${x + w * .6} ${y - 26} ${x + w * .42} ${y + 8}C${x + w * .4} ${y - h * .3} ${x + w * .2} ${y - h * .7} ${x} ${y - h}Z`, '#0f6f66'); flat(c, `M${x} ${y - h + 6}L${x + w * .3} ${y - h * .64}Q${x + w * .12} ${y - h * .55} ${x + w * .04} ${y - h * .64}Q${x - w * .1} ${y - h * .5} ${x - w * .3} ${y - h * .64}Z`, '#fff'); };
  blob(c, 250, 915, 270, 46);
  shape(c, 'M92 210C100 500 96 760 66 860Q40 900 14 916Q120 896 150 930Q210 896 270 930Q330 898 470 918Q420 880 408 830C384 700 390 440 400 210Z', '#9a5a34', 14);
  flat(c, 'M330 210C326 450 320 700 356 908Q390 906 440 912Q414 872 408 830C384 700 390 440 400 210Z', '#7a4228');
  for (const [x, y, h] of [[130, 300, 90], [150, 690, 120], [190, 800, 60], [352, 660, 90], [300, 760, 110], [120, 620, 50]]) line(c, `M${x} ${y}q-8 ${h / 2} 2 ${h}`, '#5e2f1c', 9);
  oval(c, 132, 742, 24, 34, '#c48456', 8); oval(c, 132, 742, 9, 15, '#5e2f1c', 0);
  tier(250, 260, 290, 200); tier(250, 150, 220, 180); tier(250, 60, 150, 130);
  // the face: eyes down on the damage
  for (const [x, y] of [[186, 360], [304, 356]]) { oval(c, x, y, 46, 54, '#fff', 11); oval(c, x + 12, y + 24, 18, 21, INK, 0); oval(c, x + 6, y + 16, 6, 6, '#fff', 0); }
  line(c, 'M134 298Q176 262 228 292M264 288Q316 256 358 292', INK, 17);
  oval(c, 248, 440, 29, 37, '#4a1c22', 11); flat(c, 'M228 462Q248 444 268 462Q260 473 248 474Q234 473 228 462Z', '#e8697a');
  // one long stroke, as from a broad brush: ragged where it began, rising to the mitten
  shape(c, 'M104 588L150 572L118 566C220 560 310 512 410 470L424 546C330 590 240 632 122 646L156 630L96 634L146 612L88 608Z', RED, 11);
  line(c, 'M160 582C240 568 324 528 398 498', '#ff8d92', 11); line(c, 'M170 626C250 608 330 572 412 536', '#b20c35', 8); line(c, 'M190 604C260 588 330 556 372 538', '#d4142f', 6);
  // and whose paint it was
  put(c, 440, 905, 1, 0, () => { blob(c, 8, 6, 62, 14); line(c, 'M-40 -66C-34 -120 34 -120 40 -66', INK, 8); shape(c, 'M-44 -66H44L36 4Q0 14 -36 4Z', '#c5cbe0', 10); flat(c, 'M12 -60H38L31 2Q22 6 12 7Z', '#8b92b5'); oval(c, 0, -66, 44, 13, RED, 9); flat(c, 'M-40 -62Q-30 -52 -22 -54V-26Q-28 -18 -33 -26Z', RED); });
}
const bird = (c, x, y, k) => put(c, x, y, k, 0, () => {
  line(c, 'M-12 26v16M8 26v16', INK, 7);
  shape(c, 'M34 0L72 -18L66 14Z', '#2f8fd8', 8);
  shape(c, 'M-40 -4C-44 -44 16 -50 34 -20C52 14 24 32 -4 30C-30 28 -40 14 -40 -4Z', '#43b0f0', 9);
  flat(c, 'M-34 8C-20 -2 4 4 14 28C-10 32 -28 24 -34 8Z', '#fff2c8'); shape(c, 'M0 -2Q30 -10 36 14Q14 20 0 -2Z', '#2f8fd8', 6);
  shape(c, 'M-38 -18L-62 -8L-36 0Z', '#ffb52e', 6); oval(c, -18, -18, 11, 12, '#fff', 5); oval(c, -21, -15, 5, 6, INK, 0);
});
function sign(c) {
  blob(c, 185, 962, 120, 18);
  line(c, 'M180 960V850', INK, 34); line(c, 'M180 960V850', '#c48456', 17);
  put(c, 184, 830, 1, -6, () => { shape(c, 'M-150 -62Q0 -72 150 -62Q162 0 150 60Q0 70 -150 60Q-160 0 -150 -62Z', '#ffe14d', 13); c.textAlign = 'center'; words(c, 'WET', 0, -4, 62, '#fff', undefined, 270); words(c, 'PAINT', 0, 52, 62, '#fff', undefined, 270); for (const x of [-126, 126]) oval(c, x, -40, 6, 6, INK, 0); });
}

// ---- four millimetres ----
function boulder(c, d, inner, light, crack) { shape(c, d, '#a8969c', 18); c.save(); c.clip(new Path2D(d)); line(c, inner, '#7b6a7d', 100); flat(c, light, '#c9bbb9'); c.restore(); line(c, crack, '#5c4a62', 10); }
const snowcap = (c, d) => shape(c, d, '#fff', 11);

// ---- the claim ----
const sheet = (c, x, y, k, a, fn) => put(c, x, y, k, a, () => { shape(c, 'M-46 -60H30L46 -44V60H-46Z', '#fff', 8); shape(c, 'M30 -60V-44H46Z', '#cfd8ee', 5); if (fn) fn(); else for (let i = -34; i <= 38; i += 18) line(c, `M-30 ${i}H${i % 36 ? 30 : 18}`, '#8fa0c4', 6); });
function notchTree(c) {
  blob(c, 215, 700, 190, 30);
  shape(c, 'M188 600h56v100h-56z', '#8a5236', 12);
  shape(c, 'M216 40L326 200H290L380 370H330L420 620Q320 590 260 632Q216 600 160 632Q100 590 12 620L102 370H52L142 200H106Z', '#178f7c', 14);
  flat(c, 'M216 40L326 200H290L380 370H330L420 620Q340 600 290 618C320 420 280 200 216 40Z', '#0f6f66');
  flat(c, 'M216 48L282 144Q250 136 232 158Q212 132 190 156Q172 140 150 144Z', '#fff'); flat(c, 'M142 206L120 236Q152 226 164 242ZM290 206L314 238Q280 228 270 244Z', '#fff');
  // something on skis went straight through, and left exactly that shape
  put(c, 204, 424, 1.16, -14, () => { const d = 'M-128 8Q-138 34 -108 34H70C112 34 140 16 150 -18Q154 -40 134 -40Q120 -40 118 -24C110 -4 96 4 66 4H36L30 -30Q28 -42 16 -42H-6L-14 -92Q-16 -104 -28 -104H-58Q-70 -104 -68 -92L-60 4H-108Q-124 2 -128 8Z'; shape(c, d, '#8fd4ff', 16); c.save(); c.clip(new Path2D(d)); line(c, d, '#e8bd86', 16); c.restore(); });
  for (const [x, y, a] of [[66, 512, 30], [96, 550, -20], [372, 250, 50], [392, 300, 10], [40, 470, -50]]) put(c, x, y, 1, a, () => shape(c, 'M-24 0L-4 -9L26 -2L2 8Z', '#e8bd86', 6));
}
function agent(c) {
  blob(c, 280, 880, 280, 70);
  shape(c, 'M10 850C24 776 160 760 270 800C380 766 540 776 548 850C540 930 380 940 280 912C170 950 20 930 10 850Z', '#dde8fb', 10);
  put(c, 500, 846, 2, -90, () => {
    cast.person(c, { suit: '#56577e', suit2: '#56577e', pants: '#45466a', glove: '#f2b48c', boot: '#2a2233', hair: '#8a6a50', tash: 1, eyes: 0, mouth: 'open', feet: [[-34, -2], [34, 4]], arms: [[-58, -112], [62, -138]] });
    shape(c, 'M-18 -76L0 -34L18 -76Q0 -84 -18 -76Z', '#fff', 6); shape(c, 'M-6 -74H6L10 -36L0 -24L-10 -36Z', RED, 5);
  });
}

export default [
  { id: 'near1', name: 'Fresh paint', hint: 'A red stripe, right where you passed.', heads: ['This tree now comes in red', 'Too close for the paint'], draw(c) {
    slope(c, 0); pine(c, 930, 800, 1.5); pine(c, 530, 790, .8); paintTree(c);
    line(c, 'M520 812Q560 900 640 1020M650 800Q710 870 830 960', '#cfdcf6', 16);
    line(c, 'M300 130Q420 190 500 176', INK, 30); line(c, 'M300 130Q420 190 500 176', '#8a5236', 15); bird(c, 452, 132, 1.25);
    sign(c); blob(c, 655, 862, 150, 30);
    const h = isHim(), x = 660, y = 862;
    her(c, { ...Skier.POSES.glide, heading: 30, lean: 5, hipX: -2, head: 6, look: -.7, handLx: h ? -96 : -88, handLy: -38, handRx: 68, handRy: -30, poleL: 58, poleR: 40, hairX: -18, hairUp: 24, mouth: 'open' }, x, y, 660);
  } },
  { id: 'near2', name: 'Barely there', hint: 'He could not bear to look.', heads: ['A gap of four millimetres', 'He could not bear to look'], draw(c) {
    slope(c, 0);
    pine(c, 60, 330, 1); pine(c, 940, 380, 1.1);
    // the photographer, up on a drift behind the rocks, not looking
    shape(c, 'M640 620Q720 440 860 450Q960 456 1040 530V700H640Z', '#f7fbff', 12);
    blob(c, 832, 478, 90, 16);
    him(c, { ...Paparazzo.POSES.stand, handLx: -14, handLy: -89, handRx: 14, handRy: -89, camY: -20, camRot: 16, camSize: .9, hold: 0, mouth: 'open', hatUp: 3, hatRot: -10, head: 0 }, 835, 480, 2);
    blob(c, 500, 925, 330, 46, '#c3d3f2');
    const h = isHim(), k = 660 / 237, x = 480, y = 900, hipY = y - 108 * k;
    const w = h ? 34 : 31, s = h ? 62 : 47; // half widths to clear: hips and chest
    const L = q => x - q * k, R_ = q => x + q * k;
    const inL = `M260 250C310 300 ${L(s + 12)} 340 ${L(s)} 430C${L(s - 6)} 480 ${L(w)} 500 ${L(w)} ${hipY}C${L(w)} 690 ${L(w + 30)} 730 ${L(w + 22)} 820C${L(w + 16)} 880 ${L(w + 34)} 900 ${L(w + 20)} 930`;
    const inR = `M760 500C700 520 ${R_(s + 16)} 390 ${R_(s)} 450C${R_(s - 8)} 500 ${R_(w)} 510 ${R_(w)} ${hipY}C${R_(w)} 690 ${R_(w + 34)} 720 ${R_(w + 20)} 820C${R_(w + 12)} 880 ${R_(w + 36)} 900 ${R_(w + 22)} 930`;
    boulder(c, `M-40 190C60 130 210 150 260 250${inL.slice(inL.indexOf('C'))}Q150 970 -40 950Z`, inL, 'M-40 190C60 130 210 150 260 250L170 340L60 300L-40 390Z', 'M60 430L120 510L100 580L160 660M120 510L186 486M30 760L90 800L80 860');
    boulder(c, `M1040 560C950 500 850 470 760 500${inR.slice(inR.indexOf('C'))}Q860 975 1040 945Z`, inR, 'M1040 560C950 500 850 470 760 500L720 530L800 600L930 620L1040 680Z', 'M910 760L860 810L886 862L840 900M860 810L790 790');
    snowcap(c, 'M-40 196C60 130 210 150 262 252Q230 240 214 262Q190 214 150 236Q120 196 80 226Q40 214 30 248Q0 230 -40 262Z');
    snowcap(c, 'M1040 562C950 500 850 470 760 500Q734 508 712 490Q716 530 750 528Q770 556 800 532Q830 516 862 540Q890 520 916 556Q940 540 960 580Q1000 560 1040 600Z');
    shape(c, 'M-40 918Q180 888 330 932T660 928T1040 912V1040H-40Z', '#f7fbff', 12); blob(c, x, 908, 100, 16);
    her(c, { ...Skier.POSES.glide, gear: 0, heading: 62, hip: 108, stance: 20, footLx: -3, footRx: 3, footLy: -3, footRy: -3, pitchL: -36, pitchR: -36, knee: 1, handLx: h ? -66 : -56, handLy: h ? -112 : -123, handRx: h ? 66 : 56, handRy: h ? -112 : -123, head: 4, hairUp: 4, mouth: 'smile' }, x, y, 660);
    for (const q of [-1, 1]) for (const [dy, l] of [[0, 34], [36, 22]]) line(c, `M${x + q * (w + 9) * k} ${760 + dy}l${q * l} ${-6}`, '#fff', 9); // scraping through
    // the measurement
    const gx = x + (h ? 30.5 : 28) * k, gx2 = R_(w), gy = hipY + 8;
    line(c, `M${gx2 + 6} ${gy}L800 700`, INK, 10);
    line(c, `M${gx} ${gy - 30}v60M${gx2 + 4} ${gy - 30}v60M${gx} ${gy}H${gx2 + 4}`, INK, 8);
    put(c, gx2 + 4, gy, 1, Math.atan2(700 - gy, 800 - gx2 - 6) / Math.PI * 180, () => shape(c, 'M-6 0L36 -22L30 0L36 22Z', '#ffe14d', 9));
    put(c, 828, 718, 1, 6, () => { shape(c, 'M-128 -58Q0 -68 128 -58Q140 0 128 56Q0 66 -128 56Q-140 0 -128 -58Z', '#ffe14d', 13); for (let i = -108; i <= 108; i += 18) line(c, `M${i} -58v${i % 36 ? 12 : 22}`, INK, 5); c.textAlign = 'center'; words(c, '4 mm', 0, 36, 84, '#fff', undefined, 240); });
  } },
  { id: 'near3', name: 'Insurance claim', hint: 'The man with the forms fainted.', heads: ['He left the insurance business today', 'Your premium has changed. A lot.'], draw(c) {
    slope(c, 0); pine(c, 955, 760, 1.6); notchTree(c);
    // the briefcase, burst open
    put(c, 368, 718, 1, -8, () => { blob(c, 0, 62, 110, 18); shape(c, 'M-84 -14L-70 -92H92L84 -14Z', '#8a4a28', 12); flat(c, 'M-66 -24L-56 -78H76L70 -24Z', '#e8bd86'); sheet(c, 6, -48, .75, 12); shape(c, 'M-92 -18H92V48Q0 62 -92 48Z', '#b5653a', 12); for (const x of [-40, 40]) shape(c, `M${x - 13} -20h26v24h-26z`, '#ffe14d', 6); });
    sheet(c, 410, 250, .9, 24); sheet(c, 440, 500, .8, -30); sheet(c, 72, 678, .75, -18);
    agent(c); sheet(c, 325, 948, .65, 76);
    put(c, 92, 948, 1, -16, () => { for (const x of [-27, 27]) oval(c, x, 0, 21, 18, '#dff4ff', 8); line(c, 'M-7 -4Q0 -12 7 -4M-47 -4L-64 -20M47 -4L66 4', INK, 8); line(c, 'M-36 4L-26 -8', '#fff', 6); });
    // little birds and stars round his head
    line(c, 'M30 730C60 660 200 660 236 726', '#ffffff', 7);
    star(c, 40, 718, 30, '#ffe14d', -12); star(c, 142, 664, 36, '#ffe14d', 8); bird(c, 236, 700, .8);
    // the verdict
    put(c, 884, 162, .9, 9, () => { shape(c, 'M-135 -118H105L135 -88V118H-135Z', '#fff', 11); shape(c, 'M105 -118V-88H135Z', '#cfd8ee', 7); for (const y of [-84, -58, 70, 96]) line(c, `M-105 ${y}H${y % 4 ? 90 : 40}`, '#8fa0c4', 9);
      c.save(); c.rotate(-.12); c.lineWidth = 10; c.strokeStyle = RED; c.strokeRect(-112, -34, 224, 82); c.textAlign = 'center'; c.font = '64px "Lilita One",sans-serif'; c.fillStyle = RED; c.fillText('DENIED', 0, 30); c.restore(); });
    blob(c, 700, 912, 150, 30);
    const h = isHim(), x = 700, y = 900, H = 690, k = H / 237, hip = 102;
    const at = (hx, hy) => [x + hx * k, y + (hy - hip) * k];
    const Lh = [h ? -68 : -60, -24], Rh = [h ? 76 : 72, h ? -76 : -74]; // the pen, up in the air: signed!
    her(c, { ...Skier.POSES.glide, gear: 0, hipX: 0, lean: 2, head: -6, look: -.6, stance: 19, heading: 22, footRx: 8, footRy: 10, handLx: Lh[0], handLy: Lh[1], handRx: Rh[0], handRy: Rh[1], mouth: 'smile', hairUp: 4 }, x, y, H);
    const [lx, ly] = at(...Lh), [rx, ry] = at(...Rh);
    put(c, lx - 70, ly - 8, 1, -10, () => { shape(c, 'M-76 -78Q-76 -90 -64 -90H64Q76 -90 76 -78V78Q76 90 64 90H-64Q-76 90 -76 78Z', '#d9975a', 11); shape(c, 'M-60 -68H60V74H-60Z', '#fff', 6); shape(c, 'M-30 -100H30V-72H-30Z', '#c5cbe0', 7); for (const y of [-46, -22, 2, 26]) line(c, `M-42 ${y}H${y % 4 ? 40 : 16}`, '#8fa0c4', 8); line(c, 'M-40 54q10 -20 16 0t16 -4t14 2t14 -4', '#3436a8', 6); });
    oval(c, lx + 2, ly - 2, 25, 27, RED, 9); oval(c, lx - 18, ly - 16, 17, 11, RED, 8, .5); // thumb round the board
    put(c, rx, ry, 1, 24, () => { line(c, 'M0 34V-66', INK, 26); line(c, 'M0 30V-60', '#3436a8', 13); shape(c, 'M-9 -62L0 -92L9 -62Z', '#c5cbe0', 6); }); // the pen
    oval(c, rx, ry, 25, 23, RED, 9, .3); oval(c, rx - 10, ry - 12, 15, 10, RED, 8, -.6);
  } }
];
