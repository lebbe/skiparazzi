// Three photos for whoever skis into a live stream.
import Skier from './skier.js';
import Paparazzo from './paparazzo.js';
import * as cast from './cast.js';
import { INK, shape, flat, line, oval, put, words } from './art.js';
import { her, him, slope } from './sets.js';
import { starlet, STARLETS, camera } from './starlets.js';
import { isHim } from './who.js';
import { paparazski } from './paparazski.js';

const shadow = (c, x, y, rx) => oval(c, x, y, rx, rx * .17, '#1c123526', 0);
const fir = (c, x, y, k) => put(c, x, y, k, 0, () => { shape(c, 'M-11 4V-30H11V4Z', '#8a5236', 8); shape(c, 'M0 -230L42 -160H24L62 -96H40L76 -22Q0 0 -76 -22L-40 -96H-62L-24 -160H-42Z', '#2f8f5a', 11); flat(c, 'M0 -230L42 -160H24L62 -96H40L76 -22Q48 -15 22 -13Q30 -130 0 -230Z', '#1f6e47'); flat(c, 'M0 -230L24 -188Q10 -196 0 -186Q-10 -196 -24 -188Z', '#ffffff'); });
const sparkle = (c, x, y, r, f = '#ffe14d') => put(c, x, y, r / 20, 0, () => shape(c, 'M0 -20Q3 -3 20 0Q3 3 0 20Q-3 3 -20 0Q-3 -3 0 -20Z', f, 6));
// the strip at the top of every live picture
function onAir(c, n) {
  c.beginPath(); c.roundRect(48, 44, 190, 84, 22); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#ee1c36'; c.fill(); oval(c, 84, 86, 13, 13, '#ffffff', 0); c.textAlign = 'left'; words(c, 'LIVE', 108, 107, 58);
  c.beginPath(); c.roundRect(262, 44, 330, 84, 22); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#3a2f63'; c.fill();
  shape(c, 'M284 86Q316 54 348 86Q316 118 284 86Z', '#ffffff', 6); oval(c, 316, 86, 12, 12, INK, 0); words(c, n, 366, 105, 52, '#ffffff', undefined, 210);
}
function comment(c, x, y, w, t, f, a = 0) {
  put(c, x, y, 1, a, () => { shape(c, `M26 -42H${w - 26}Q${w} -42 ${w} -16V16Q${w} 42 ${w - 26} 42H74L40 74L44 42H26Q0 42 0 16V-16Q0 -42 26 -42Z`, f, 10); c.textAlign = 'center'; c.fillStyle = INK; c.font = '46px "Lilita One",sans-serif'; c.fillText(t, w / 2, 16, w - 34); c.textAlign = 'left'; });
}

// ---- upstaged: the influencer waves, nobody looks ----
function upstaged(c) {
  slope(c, 0); fir(c, 890, 762, .8); fir(c, 60, 772, .95); fir(c, 965, 790, 1.15);
  // a glow behind the favourite
  c.save(); c.globalAlpha = .4; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; flat(c, `M345 560L${(345 + Math.cos(a) * 1100).toFixed(0)} ${(560 + Math.sin(a) * 1100).toFixed(0)}L${(345 + Math.cos(a + .2) * 1100).toFixed(0)} ${(560 + Math.sin(a + .2) * 1100).toFixed(0)}Z`, '#ffffff'); } c.restore();
  // the owner of the channel
  shadow(c, 785, 940, 125);
  put(c, 785, 936, 2.5, 0, () => starlet(c, 0, { glasses: 0, mouth: 'open', head: 8, lean: 4, arms: [[-30, -74], [62, -196]], feet: [[-20, 0], [24, 0]] }));
  for (const [x, y, a] of [[995, 360, 8], [985, 335, 42]]) put(c, x, y, 1, a, () => line(c, 'M-30 0H-6', INK, 10));
  for (const [x, y, k, f] of [[90, 330, 2, '#ff3f6c'], [160, 220, 1.3, '#ff8ab0'], [70, 500, 1.4, '#ff8ab0'], [590, 400, 1.3, '#ff3f6c'], [130, 700, 1.7, '#ff3f6c'], [560, 560, 1.1, '#ff8ab0'], [60, 850, 1.1, '#ff3f6c']]) cast.heart(c, x, y, k, f, 6);
  shadow(c, 345, 940, 190);
  her(c, { ...Skier.POSES.pose, gear: 0, heading: 0, lean: -4, head: -7, look: .3, mouth: 'smile', handLx: -62, handLy: -118, handRx: 40, handRy: -4, hairX: -10, hairUp: 14 }, 345, 936, isHim() ? 700 : 720);
  sparkle(c, 512, 440, 26); sparkle(c, 190, 610, 18, '#ffffff'); sparkle(c, 500, 800, 16);
  onAir(c, '2,000,000');
  comment(c, 640, 92, 330, 'WHO IS THAT?', '#ffffff', -2); comment(c, 566, 232, 270, 'STEP ASIDE', '#ffe14d', 2);
}

// ---- filter on: it finds every face, also the ones that are no face ----
// one and the same rabbit for all: long ears, a pink nose, whiskers
const ears = c => { for (const s of [-1, 1]) { shape(c, `M${s * 8} -4C${s * 2} -60 ${s * 14} -112 ${s * 32} -108C${s * 50} -104 ${s * 42} -40 ${s * 30} 0Z`, '#ffffff', 8); flat(c, `M${s * 17} -14C${s * 14} -56 ${s * 22} -92 ${s * 31} -90C${s * 38} -84 ${s * 34} -40 ${s * 27} -12Z`, '#ffb3cf'); } };
const whiskers = c => { shape(c, 'M-9 -5H9Q13 -2 9 3L0 11L-9 3Q-13 -2 -9 -5Z', '#ff6f9f', 5); for (const s of [-1, 1]) for (const a of [-9, 3, 15]) { const d = `M${s * 25} ${a * .5 + 4}L${s * 72} ${a * 1.2}`; line(c, d, '#ffffff', 11); line(c, d, INK, 5); } };
function filter(c) {
  slope(c, 0); fir(c, 655, 762, .8);
  // the tree has a face now
  put(c, 862, 796, 2.6, 0, () => { fir(c, 0, 0, 1); c.translate(0, -72); c.scale(.74, .74); for (const s of [-1, 1]) { oval(c, s * 17, -98, 13, 16, '#ffffff', 6); oval(c, s * 15, -95, 6, 8, INK, 0); } put(c, 0, -72, .62, 0, () => whiskers(c)); line(c, 'M-10 -55Q-4 -47 0 -55Q4 -47 10 -55', INK, 5); put(c, 0, -186, .8, 0, () => ears(c)); });
  // the paparazzo, a rabbit
  shadow(c, 128, 790, 90); him(c, { ...Paparazzo.POSES.stand, mouth: 'open', hatUp: 0, handLx: -44, handLy: -60, handRx: 40, handRy: -56, camY: -10 }, 128, 786, 2.3);
  put(c, 128, 462, 1.35, 0, () => ears(c)); put(c, 128, 522, 1.1, 0, () => whiskers(c));
  // whoever pressed it
  shadow(c, 856, 962, 110); put(c, 856, 956, 1.8, 0, () => starlet(c, 1, { hat: '', glasses: 0, mouth: 'open', head: 0, arms: [[-54, -112], [44, -150]], lean: 0 }));
  put(c, 856, 585, .66, 0, () => ears(c)); put(c, 856, 638, .62, 0, () => whiskers(c));
  camera(c, 752, 736, 1.76, -14, 0, 1); oval(c, 765, 764, 18.5, 17.5, STARLETS[1].glove, 9);
  const he = isHim(), h = he ? 640 : 650, X = 455, Y = 950; shadow(c, X, Y + 4, 180);
  her(c, { ...Skier.POSES.pose, hat: 0, gear: 0, heading: 0, lean: 0, head: 0, look: 0, hipX: 0, mouth: 'smile', handLx: -46, handLy: -6, handRx: he ? 74 : 96, handRy: he ? -104 : -78, hairX: -6, hairUp: 6 }, X, Y, h);
  put(c, X, he ? 268 : 300, he ? 1.15 : 1.35, 0, () => ears(c)); put(c, X, he ? 357 : 376, 1.25, 0, () => whiskers(c));
  onAir(c, 'FILTER ON');
}

export default [
  { id: 'upstaged', cause: 'live', name: 'Upstaged', hint: 'The viewers have chosen.', heads: ['Two million viewers. All for one.', 'Who is that? More of that!'], draw(c) { upstaged(c); c.textAlign = 'left'; } },
  { id: 'filter', cause: 'live', name: 'Filter on', hint: 'Somebody pressed the wrong button.', heads: ['The filter found everyone', 'Cute ears. Nobody can switch it off.'], draw(c) { filter(c); c.textAlign = 'left'; } },
  { id: 'paparazski', cause: 'live', name: 'Perfect fit', hint: 'Blue suit, gold zip, long stick.', heads: ['Paparazski in front. Trouble behind.', 'Baggy? Never heard of it. #paparazski'], draw(c) { paparazski(c); c.textAlign = 'left'; } }
];
