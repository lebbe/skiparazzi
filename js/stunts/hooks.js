import Skier from '../skier.js';
import Paparazzo from '../paparazzo.js';
import * as cast from '../cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from '../art.js';
import { fist, her, him, slope } from '../sets.js';
import { isHim } from '../who.js';

const RED = '#ee1c36', GOLD = '#ffcf3f';
const shade = (c, x, y, rx, ry = rx * .2) => oval(c, x, y, rx, ry, '#c3d6f5', 0);
const centred = (c, ...a) => { c.textAlign = 'center'; words(c, ...a); c.textAlign = 'left'; };
const fir = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-12 0V-30H12V0Z', '#7a4a2c', 8); shape(c, 'M0 -200L48 -124H26L64 -74H36L78 -22Q0 -4 -78 -22L-36 -74H-64L-26 -124H-48Z', '#2fae7e', 10); flat(c, 'M0 -200L26 -158Q10 -150 2 -160Q-10 -148 -26 -158Z', '#fff'); flat(c, 'M0 -190L48 -124H26L64 -74H36L78 -22Q50 -16 22 -14Q38 -90 0 -190Z', '#1f8a64'); });
const bar = (c, d, f, w) => { line(c, d, INK, w + 16); line(c, d, f, w); };
// a mitten closed round something, drawn over it
// where a hand or a point above the neck ends up on the picture
const pelvis = (p, x, y, H) => [x + (p.hipX || 0) * H / 237, y - p.hip * H / 237];
const handAt = (p, x, y, H, hx, hy) => { const [a, b] = pelvis(p, x, y, H); return [a + hx * H / 237, b + hy * H / 237]; };

// ---- limbo ----
const lei = (c, x, y, k) => put(c, x, y, k, 0, () => { for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI, u = -Math.cos(a) * 30, v = Math.sin(a) * 34; oval(c, u, v, 9, 9, ['#ff3fa4', '#ffe14d', '#ffffff', '#ff7a1a'][i % 4], 4); oval(c, u, v, 3, 3, '#c6216f', 0); } });
const maraca = (c, x, y, a, f) => put(c, x, y, 1, a, () => { bar(c, 'M0 26V-30', '#d9975a', 13); oval(c, 0, -62, 34, 42, f, 11); line(c, 'M-31 -60Q0 -46 31 -60', '#ffe14d', 10); line(c, 'M-30 -80Q0 -68 30 -80', '#fff', 7); oval(c, -12, -86, 6, 9, '#ffffffaa', 0, .5); });
function fan(c, x, y, k, o, hands, f, flip = 1) {
  shade(c, x, y, 110);
  put(c, x, y, k, 0, () => { cast.person(c, { ...o, arms: hands }); lei(c, 0, -166, 1); }, flip);
  hands.forEach(([u, v], i) => { const s = i ? 1 : -1; maraca(c, x + u * k * flip, y + v * k, s * flip * 24, f); oval(c, x + u * k * flip, y + v * k, 13 * k, 12 * k, o.glove || '#4b2fa8', 9); });
  for (const [u, v] of hands) { const a = x + u * k * flip, b = y + v * k - 70, q = Math.sign(u) * flip; line(c, `M${a + q * 56} ${b - 30}q${q * 18} 16 ${q * 10} 40M${a + q * 26} ${b - 60}q${q * 12} 4 ${q * 20} 16`, INK, 7); }
}
function liftCable(c, y1, y2) { bar(c, `M-30 ${y1}L1030 ${y2}`, '#8b92b5', 8); }
function limboBar(c, x, y, top) {
  bar(c, `M${x} ${top}V${y}`, '#c5cbe0', 24); line(c, `M${x} ${top + 30}V${y - 40}`, '#ffe14d', 11);
  shape(c, `M${x - 30} ${top - 22}H${x + 30}V${top + 20}H${x - 30}Z`, '#6b6a8c', 9); oval(c, x, top - 24, 20, 20, '#c5cbe0', 9);
  put(c, x, y, 1, -3, () => { bar(c, 'M-236 0H236', RED, 44); for (let i = -206; i <= 206; i += 94) flat(c, `M${i} -22h40l-20 44h-40z`, '#ffffff'); line(c, 'M-231 -10H231', '#ff8d92', 6); for (const u of [-236, 236]) oval(c, u, 0, 30, 30, '#3b3a55', 10); });
}
function measure(c, x, y) {
  shade(c, x, y, 90);
  shape(c, `M${x - 26} ${y}V${y - 600}H${x + 26}V${y}Z`, '#ffe14d', 11);
  for (let i = 30, n = 0; i < 600; i += 34, n++) line(c, `M${x + 26} ${y - i}h${n % 2 ? -18 : -34}`, INK, 6);
  put(c, x - 70, y - 682, 1, -6, () => { shape(c, 'M-128 -96Q0 -108 128 -96Q140 0 128 96Q0 108 -128 96Q-140 0 -128 -96Z', '#ff3fa4', 13); centred(c, 'HOW', 0, -10, 80); centred(c, 'LOW?', 0, 76, 92, '#ffe14d'); });
}

// ---- catch of the day ----
function scales(c, x, y) {
  bar(c, `M${x} -20V${y - 90}`, '#c5cbe0', 16);
  oval(c, x, y - 92, 22, 22, null, 16); oval(c, x, y - 92, 22, 22, null, 0);
  oval(c, x, y, 92, 92, '#d9a23c', 14); oval(c, x, y, 70, 70, '#fff6dc', 9);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, `M${x + Math.sin(a) * 66} ${y - Math.cos(a) * 66}L${x + Math.sin(a) * 52} ${y - Math.cos(a) * 52}`, INK, 6); }
  centred(c, 'KG', x, y + 40, 30, '#8b92b5');
  put(c, x, y, 1, 104, () => shape(c, 'M-8 6L0 -60L8 6Z', RED, 6)); oval(c, x, y, 11, 11, '#3b3a55', 6);
  line(c, `M${x - 74} ${y - 30}q10 -30 40 -44`, '#fff2a8', 8);
}
const fly = (c, x, y, f, a) => put(c, x, y, 1, a, () => { line(c, 'M0 0v14q0 9 -8 7', INK, 5); oval(c, -7, -5, 9, 5, '#fff', 4, .6); oval(c, 7, -5, 9, 5, '#fff', 4, -.6); oval(c, 0, 0, 6, 9, f, 4); });
const fishHat = (c) => { // drawn round the head: 0,0 is the middle of the brim
  shape(c, 'M-44 2C-42 -52 -28 -64 0 -64C28 -64 42 -52 44 2Z', '#8fa85a', 7); shape(c, 'M-45 -14Q0 -24 45 -14L46 0Q0 -10 -46 0Z', '#5f7a38', 5);
  shape(c, 'M-45 -4Q0 -16 45 -4L62 14Q34 8 0 6Q-34 8 -62 14Z', '#8fa85a', 7); line(c, 'M-24 -50Q-6 -58 14 -55', '#c4d98a', 5);
  fly(c, -27, -23, RED, -20); fly(c, 2, -33, '#ffe14d', 8); fly(c, 29, -23, '#12c4c9', 24);
};
function rod(c, x, y, foot) {
  bar(c, `M${x + (foot - y) * -.02} ${foot}L${x} ${y}`, '#b5653a', 17);
  bar(c, `M${x} ${y}Q${x + 30} 250 ${x + 140} 236`, '#d9975a', 9);
  line(c, `M${x + 140} 236Q${x + 170} 360 ${x + 150} 450`, INK, 4);
  fly(c, x + 150, 462, '#ff3fa4', 0);
  line(c, `M${x} ${y + 70}L${x - 1} ${y + 20}`, '#3b3a55', 24); oval(c, x + 22, y + 84, 24, 24, '#c5cbe0', 9); oval(c, x + 22, y + 84, 7, 7, '#3b3a55', 0);
}
const fish = (c, x, y, k, a) => put(c, x, y, k, a, () => { shape(c, 'M-44 0C-20 -30 24 -28 40 0C24 28 -20 30 -44 0Z', '#8fc7f2', 8); shape(c, 'M36 0L66 -22L60 0L66 22Z', '#5f9fe0', 8); oval(c, -22, -6, 7, 7, '#fff', 4); oval(c, -23, -6, 3, 3, INK, 0); line(c, 'M-4 -14Q8 0 -4 14', '#2c7fb8', 5); });
function bucket(c, x, y) {
  shade(c, x, y, 110);
  fish(c, x - 30, y - 140, 1.1, 66); fish(c, x + 34, y - 132, .95, 112);
  shape(c, `M${x - 76} ${y - 118}H${x + 76}L${x + 58} ${y - 8}Q${x} ${y + 12} ${x - 58} ${y - 8}Z`, '#c5cbe0', 12);
  flat(c, `M${x + 24} ${y - 112}H${x + 68}L${x + 53} ${y - 13}Q${x + 38} ${y - 5} ${x + 22} ${y - 3}Z`, '#8b92b5');
  shape(c, `M${x - 82} ${y - 126}H${x + 82}V${y - 108}H${x - 82}Z`, '#dfe9ff', 9);
  line(c, `M${x - 54} ${y - 92}L${x - 46} ${y - 30}`, '#fff', 9);
}
function catchSign(c, x, y) {
  for (const u of [-150, 150]) bar(c, `M${x + u} -20L${x + u} ${y - 60}`, '#8b92b5', 6);
  put(c, x, y, 1, -3, () => { shape(c, 'M-236 -88Q0 -102 236 -88Q250 0 236 88Q0 102 -236 88Q-250 0 -236 -88Z', '#c98a4e', 14); line(c, 'M-226 -30Q0 -42 226 -30M-226 34Q0 46 226 34', '#a8683a', 6); centred(c, 'CATCH OF', 0, -8, 82); centred(c, 'THE DAY', 0, 74, 82, '#ffe14d'); for (const u of [-214, 214]) oval(c, u, -66, 8, 8, '#3b3a55', 0); });
}

// ---- grand opening ----
const teeBar = (c, x, y, a, k = 1) => put(c, x, y, k, a, () => { bar(c, 'M0 -90V30', '#c5cbe0', 12); line(c, 'M0 -60V-10', '#ffe14d', 9); bar(c, 'M-54 34H54', RED, 20); oval(c, 0, -94, 13, 13, '#6b6a8c', 8); });
const chair = (c, x, y, a, k = 1) => put(c, x, y, k, a, () => { bar(c, 'M0 -100V-46L-46 -30V30M0 -46L46 -30V30', '#c5cbe0', 10); shape(c, 'M-58 -20H58V12H-58Z', '#3456d8', 9); shape(c, 'M-62 24H62V46H-62Z', '#ffb52e', 9); oval(c, 0, -104, 13, 13, '#6b6a8c', 8); });
const whoosh = (c, x, y, a, l = 60) => put(c, x, y, 1, a, () => line(c, `M0 0h${l}M10 -24h${l * .7}M10 24h${l * .7}`, INK, 7));
function pylon(c, x, y, a) {
  put(c, x, y, 1, a, () => {
    shape(c, 'M-34 0L-16 -430H16L34 0Z', '#8b92b5', 12); flat(c, 'M4 -424H14L30 -6H14Z', '#6b6a8c'); for (let v = -60; v > -400; v -= 70) line(c, `M-24 ${v}L22 ${v - 44}`, '#c5cbe0', 9);
    shape(c, 'M-110 -462H110V-430H-110Z', '#ffb52e', 11); for (const u of [-90, 90]) { oval(c, u, -470, 30, 30, '#3b3a55', 10); oval(c, u, -470, 9, 9, '#c5cbe0', 0); }
  });
  shape(c, `M${x - 80} ${y + 10}Q${x - 50} ${y - 40} ${x - 20} ${y - 6}Q${x + 20} ${y - 50} ${x + 50} ${y - 8}Q${x + 80} ${y - 20} ${x + 90} ${y + 14}Z`, '#fff', 10);
}
function station(c) {
  shade(c, 830, 760, 220, 30);
  shape(c, 'M668 760V440H1040V760Z', '#d9975a', 14); for (let y = 488; y < 750; y += 46) line(c, `M674 ${y}H1000`, '#a8683a', 6);
  shape(c, 'M760 760V520H940V760Z', '#2b2a55', 11); oval(c, 850, 586, 54, 54, '#6b6a8c', 11); oval(c, 850, 586, 18, 18, '#c5cbe0', 7); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3; line(c, `M${850 + Math.cos(a) * 20} ${586 + Math.sin(a) * 20}L${850 + Math.cos(a) * 48} ${586 + Math.sin(a) * 48}`, INK, 8); }
  shape(c, 'M626 456L850 312L1060 450L1040 486L850 368L648 492Z', '#ee1c36', 13); shape(c, 'M634 446L850 306L1060 440Q1020 446 1000 424Q960 436 936 394Q900 400 850 344Q800 398 770 390Q740 440 700 422Q680 456 634 446Z', '#fff', 11);
  shape(c, 'M786 408H914V470H786Z', '#ffe14d', 9); centred(c, 'LIFT 1', 850, 456, 46, RED, undefined, 116);
}
function ribbon(c) {
  const post = x => { shade(c, x, 884, 56); shape(c, `M${x - 17} 882V662H${x + 17}V882Z`, GOLD, 11); line(c, `M${x - 6} 672V870`, '#fff2a8', 7); oval(c, x, 648, 27, 25, GOLD, 11); shape(c, `M${x - 36} 866H${x + 36}V890H${x - 36}Z`, '#b97a12', 10); };
  post(668); post(962);
  shape(c, 'M668 690Q815 746 962 690V736Q815 794 668 736Z', RED, 11); line(c, 'M686 708Q815 758 944 708', '#ff8d92', 8);
  put(c, 815, 742, 1.15, 0, () => { shape(c, 'M-10 4L-40 78L-18 70L-4 88L6 10ZM10 4L42 76L20 70L8 90L-6 10Z', RED, 8); for (const s of [-1, 1]) shape(c, `M0 0C${s * 30} -46 ${s * 74} -36 ${s * 64} -2C${s * 72} 30 ${s * 28} 34 0 0Z`, RED, 9); oval(c, 0, 0, 17, 17, '#ff5468', 9); });
}
const chain = (c, x, y, k) => put(c, x, y, k, 0, () => { line(c, 'M-28 -6Q-24 44 0 54Q24 44 28 -6', INK, 14); line(c, 'M-28 -6Q-24 44 0 54Q24 44 28 -6', GOLD, 7); for (const [u, v] of [[-24, 18], [-13, 42], [13, 42], [24, 18]]) oval(c, u, v, 7, 7, GOLD, 4); oval(c, 0, 58, 17, 17, GOLD, 6); oval(c, 0, 58, 7, 7, '#7a35e0', 3); });
function mayor(c, x, y, k) {
  shade(c, x, y, 100);
  put(c, x, y, k, 0, () => {
    cast.person(c, { suit: '#33315a', suit2: '#33315a', pants: '#26264a', glove: '#f2b48c', boot: '#1f1b2e', hair: '#c5cbe0', mouth: 'open', hat: 'bald', arms: [[-62, -154], [62, -154]] });
    oval(c, 0, -88, 10, 12, '#7a1230', 4);
    shape(c, 'M-24 -214V-262H24V-214Z', '#2b2a44', 8); shape(c, 'M-40 -218H40V-204H-40Z', '#2b2a44', 7); flat(c, 'M-22 -230H22V-220H-22Z', RED);
    shape(c, 'M-18 -162L0 -122L18 -162Q0 -170 -18 -162Z', '#fff', 5); chain(c, 0, -156, 1);
  });
}
function trumpeter(c, x, y, k) {
  shade(c, x, y, 90);
  put(c, x, y, k, 0, () => {
    cast.person(c, { suit: '#3456d8', suit2: GOLD, pants: '#26264a', hat: 'bald', mouth: 'open', arms: [[-44, -92], [44, -104]] });
    shape(c, 'M-28 -200V-230H28V-200Z', '#3456d8', 8); shape(c, 'M-30 -200H32L40 -190H-30Z', '#1f1b2e', 6); oval(c, 0, -236, 9, 11, RED, 6);
    bar(c, 'M-48 -96L-6 -112', GOLD, 9); shape(c, 'M-10 -122L22 -138V-96L-10 -106Z', GOLD, 7);
  });
}
// the big scissors, open, the handles down; 0,0 is the screw
function scissors(c, x, y, a) {
  put(c, x, y, 1, a, () => {
    for (const s of [-1, 1]) put(c, 0, 0, 1, s * 19, () => {
      bar(c, `M0 0Q${-s * 6} 70 ${-s * 12} 100`, GOLD, 30);
      oval(c, -s * 24, 146, 44, 58, null, 0); c.lineWidth = 46; c.strokeStyle = INK; c.stroke(); c.lineWidth = 27; c.strokeStyle = GOLD; c.stroke();
      shape(c, `M${-s * 22} 10L${-s * 26} -60Q${-s * 22} -210 ${s * 8} -290Q${s * 26} -190 ${s * 22} 10Z`, GOLD, 12);
      flat(c, `M${-s * 10} -20L${-s * 12} -80Q${-s * 8} -180 ${s * 7} -250Q0 -160 ${s * 4} -20Z`, '#fff2a8');
    });
    oval(c, 0, 0, 23, 23, '#b97a12', 11); line(c, 'M-10 -10L10 10', INK, 7);
  });
}
function banner(c) {
  for (const x of [40, 960]) { bar(c, `M${x} 210V20`, '#a8683a', 16); oval(c, x, 18, 17, 17, GOLD, 8); }
  shape(c, 'M36 36Q500 -10 964 36L960 164Q500 118 40 164Z', '#7a35e0', 14); line(c, 'M56 52Q500 8 944 52M58 146Q500 102 942 146', '#ffe14d', 7);
  centred(c, 'GRAND OPENING', 500, 122, 100, '#fff', undefined, 840);
}

export default [
  { id: 'hooks1', name: 'Limbo', hint: 'How low can you go?', heads: ['How low? This low.', 'The lift wants a rematch'], draw(c) {
    slope(c, 0); fir(c, 960, 800, 1.3); fir(c, 70, 790, .9); fir(c, 310, 766, .7);
    liftCable(c, 70, 40); limboBar(c, 552, 518, 57);
    measure(c, 240, 880);
    fan(c, 134, 896, 1.75, { suit: '#12c4c9', suit2: '#ffe14d', hat: 'beanie', hatC: '#ff7a1a', tash: 1, mouth: 'open' }, [[-42, -168], [48, -186]], '#ff7a1a');
    fan(c, 902, 925, 1.8, { suit: '#c6ff2e', suit2: '#ff3fa4', pants: '#5b2a86', hair: '#b4442a', mullet: 1, mouth: 'grin' }, [[-46, -206], [42, -170]], '#12c4c9');
    // knees forward, back almost level with the snow, face up: the bar of the lift hangs right over her
    const H = isHim() ? 550 : 565, x = 396, y = 930;
    shade(c, 510, 926, 250, 30);
    her(c, { ...Skier.POSES.pose, heading: -78, skiL: 26, skiR: 26, poleL: -70, poleR: 58, hip: 74, hipX: 46, lean: 76, head: 20, look: -.5, twist: 0, stance: 18, footLx: -24, footRx: 8, flex: 1, handLx: -30, handLy: -45, handRx: 70, handRy: 40, mouth: 'open', hairX: 0, hairUp: -20 }, x, y, H);
    for (const [u, v, a] of [[318, 472, -30], [668, 458, 20]]) put(c, u, v, 1, a, () => line(c, 'M0 0v-30M26 8l12 -26', INK, 8));
  } },
  { id: 'hooks2', name: 'Catch of the day', hint: 'Something bit. It wore a hat.', heads: ['Medium size. Throw him back.', 'He took the bait. Then the hook.'], draw(c) {
    slope(c, 0); fir(c, 945, 799, 1.35); fir(c, 560, 762, .75); fir(c, 60, 791, .9);
    liftCable(c, 36, 12);
    put(c, 285, 118, .8, 0, () => catchSign(c, 0, 0));
    // the catch: hung by the collar from the scales, feet together
    shade(c, 760, 925, 130, 28);
    scales(c, 790, 170);
    
    const tx = 768, ty = 800, k = 2.45;
    put(c, tx, ty, 1, -7, () => {
      // the collar, dragged up beside the head by the hook
      shape(c, 'M20 -222C70 -246 108 -310 132 -364Q150 -392 172 -362C158 -290 138 -220 100 -184C70 -188 36 -200 20 -222Z', '#cfae7c', 12);
      line(c, 'M148 -348Q128 -270 90 -214', '#a9875a', 9);
      him(c, { ...Paparazzo.POSES.stand, hip: 43, head: -27, footLx: 10, footRx: -10, footLy: 6, footRy: 6, handLx: -35, handLy: -5, handRx: 35, handRy: -5, camX: -52, camY: -4, camRot: -38, camSize: .8, hold: 0, mouth: 'open', hatUp: 0, hatRot: -12, scarfX: 14, scarfY: 40 }, 0, 0, k);
    });
    bar(c, 'M790 256V290C790 334 876 322 876 374V418Q874 450 846 450Q820 448 822 418', '#c5cbe0', 14);
    put(c, 862, 450, 1, -14, () => { shape(c, 'M-19 -18Q0 -6 19 -20Q27 4 15 20Q0 28 -15 20Q-25 4 -19 -18Z', '#cfae7c', 9); line(c, 'M-10 -2Q0 6 10 -4', '#a9875a', 5); });
    for (const d of ['M545 690q-24 24 -12 58', 'M575 710q-10 14 -6 30']) line(c, d, INK, 7);
    // the price on the toe
    line(c, 'M735 790Q690 815 672 850', INK, 6);
    put(c, 668, 896, 1, -10, () => { shape(c, 'M-62 -34L0 -56L62 -34V50H-62Z', '#fff6dc', 10); oval(c, 0, -34, 9, 9, '#8b92b5', 6); centred(c, '62 KG', 0, 32, 46, RED, undefined, 108); });
    bucket(c, 905, 950);
    const h = isHim(), x = 320, y = 945, H = 575, q = H / 237;
    const pose = { ...Skier.POSES.pose, gear: 0, hat: 0, heading: 0, hip: 106, hipX: 0, lean: -5, head: 6, look: .3, twist: 0, stance: 19, handLx: h ? -40 : -30, handLy: h ? -10 : -6, handRx: h ? 94 : 82, handRy: h ? -46 : -48, mouth: 'open', hairUp: 2 };
    shade(c, x, y, 170, 30);
    const [rx, ry] = handAt(pose, x, y, H, pose.handRx, pose.handRy);
    rod(c, rx, ry, 940);
    her(c, pose, x, y, H);
    fist(c, rx, ry, q * .84, 0, -1, undefined, undefined, undefined, isHim() ? -40 : -15);
    // the hat
    const [px, py] = pelvis(pose, x, y, H), L = pose.lean * Math.PI / 180, n = h ? 84 : 76, nx = px + Math.sin(L) * n * q, ny = py - Math.cos(L) * n * q;
    const tilt = pose.lean * .4 + pose.head, T = tilt * Math.PI / 180, up = h ? 60 : 52;
    put(c, nx + Math.sin(T) * up * q, ny - Math.cos(T) * up * q, q * (h ? .8 : .74), tilt, () => fishHat(c));
  } },
  { id: 'hooks3', name: 'Grand opening', hint: 'Never hand over the big scissors.', heads: ['The ribbon was the other one', 'Open for eleven seconds'], draw(c) {
    slope(c, 0); fir(c, 560, 763, .8); fir(c, 640, 761, .55);
    // the lift, in the middle of falling apart
    bar(c, 'M-30 420C100 380 130 200 260 200C390 210 290 380 250 300C220 220 380 170 480 250C570 330 600 190 560 180', '#8b92b5', 8);
    bar(c, 'M1030 300C940 270 880 260 810 215C740 170 690 190 710 232C730 270 660 262 615 238', '#8b92b5', 8);
    for (const [x, y] of [[560, 180], [615, 238]]) line(c, `M${x} ${y}l-34 -18M${x} ${y}l-38 8M${x} ${y}l-24 28`, INK, 7);
    pylon(c, 365, 705, -21);
    teeBar(c, 62, 420, -52, .85); teeBar(c, 812, 262, 55, .85); chair(c, 335, 262, 24, .85); chair(c, 905, 235, -34, .85);
    whoosh(c, 170, 300, -40); whoosh(c, 300, 370, 110, 50); whoosh(c, 960, 190, -25, 44);
    put(c, 1000, 760, .82, 0, () => put(c, -1000, -760, 1, 0, () => station(c))); ribbon(c);
    // the guests of honour
    trumpeter(c, 64, 770, 1.5);
    shade(c, 215, 765, 90); put(c, 232, 770, 1.55, 0, () => cast.tuba(c, .2), -1);
    mayor(c, 130, 965, 1.6);
    // the star
    const h = isHim(), x = 420, y = 945, H = 610;
    const pose = { ...Skier.POSES.pose, gear: 0, heading: 0, hip: 106, hipX: 0, lean: -3, head: 11, look: 0, twist: 0, stance: 18, handLx: h ? -50 : -40, handLy: h ? -12 : -8, handRx: h ? 100 : 90, handRy: h ? -36 : -36, mouth: 'smile', hairUp: 4 };
    shade(c, x, y, 170, 30); 
    const [rx, ry] = handAt(pose, x, y, H, pose.handRx, pose.handRy);
    // one handle loop sits in the mitten
    const a = 25, t = (a - 19) * Math.PI / 180, lx = 24, ly = 146 - 58, sx = rx - (lx * Math.cos(t) - ly * Math.sin(t)), sy = ry - (lx * Math.sin(t) + ly * Math.cos(t));
    scissors(c, sx, sy, a);
    // what was cut: still snapping apart between the blades
    put(c, sx, sy, 1, a, () => { bar(c, 'M-112 -168Q-74 -205 -28 -178', '#8b92b5', 12); bar(c, 'M30 -184Q70 -168 92 -208', '#8b92b5', 12); for (const [u, v] of [[-28, -178], [30, -184]]) line(c, `M${u} ${v}l${-u * .5} -16M${u} ${v}l${-u * .6} 3M${u} ${v}l${-u * .4} 20`, INK, 6); });
    her(c, pose, x, y, H);
    fist(c, rx, ry, H / 237 * .84, 25, -1, undefined, undefined, undefined, -10);
    banner(c);
    for (let i = 0; i < 26; i++) put(c, (i * 173 + 40) % 1000, 185 + (i * 97) % 250, 1, i * 37, () => { c.fillStyle = ['#ff3fa4', '#12c4c9', '#c6ff2e', '#ffe14d', '#7a35e0'][i % 5]; c.fillRect(-9, -4, 18, 9); });
  } }
];
