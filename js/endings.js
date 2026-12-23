// Every last picture there is. What brought her down decides which ones she can get.
import Skier from './skier.js';
import Paparazzo from './paparazzo.js';
import * as cast from './cast.js';
import { INK, shape, flat, line, oval, put, limb, words } from './art.js';

// Everything here is drawn on a 1000 x 1000 picture.
const her = (c, pose, x, y, h, a = 0) => put(c, x, y, 1, a, () => Skier.draw(c, { ...Skier.POSES.pose, ...pose }, 0, 0, h, { line: 4.4 }));
const him = (c, pose, x, y, k, flip = 1) => put(c, x, y, 1, 0, () => Paparazzo.draw(c, { ...Paparazzo.POSES.stand, ...pose }, 0, 0, k, { line: 4.4 }), flip);

// ---- the bottom of a crevasse ----
function cave(c, { floor = 800, wall = '#2c2f86', deep = '#1a1b58', glow = '#5f7fe0', ground = '#c9dcff' } = {}) {
  c.fillStyle = deep; c.fillRect(0, 0, 1000, 1000); oval(c, 500, 480, 470, 430, wall, 0); oval(c, 500, 500, 330, 330, glow, 0);
  c.globalAlpha = .4; flat(c, `M430 0H570L740 ${floor}H260Z`, '#dff1ff'); c.globalAlpha = 1;
  flat(c, `M0 ${floor}Q240 ${floor - 46} 500 ${floor}T1000 ${floor - 10}V1000H0Z`, ground); flat(c, `M0 ${floor + 80}Q300 ${floor + 30} 620 ${floor + 90}T1000 ${floor + 60}V1000H0Z`, '#aec6f5');
  for (const [x, w, h] of [[40, 90, 260], [150, 70, 150], [250, 50, 90], [760, 60, 110], [860, 80, 190], [965, 90, 290]]) { shape(c, `M${x - w} -20L${x} ${h}L${x + w} -20Z`, '#8fc7f2', 10); flat(c, `M${x - w * .5} -20L${x - 4} ${h * .8}L${x - 6} -20Z`, '#dff4ff'); }
}
const beanie = (c, f, y = 0) => { shape(c, `M-46 ${y}C-48 ${y - 62} 48 ${y - 62} 46 ${y}Z`, f, 10); shape(c, `M-52 ${y - 8}H52V${y + 12}H-52Z`, '#fff', 9); oval(c, 0, y - 56, 15, 15, '#fff', 9); };

function skeleton(c, { hat = '#ee1c36', swim = '#12c4c9', bikini = 0, arms = [[-92, -170], [96, -300]], hair = 0, ski = '#ffd84a', glasses = 0 }) {
  const B = '#fff8e6';
  for (const s of [-1, 1]) { put(c, s * 42, -6, 1, s * 5, () => { limb(c, [[-88, 4], [96, 4]], ski, 15, 11); }); limb(c, [[s * 20, -168], [s * 46, -92], [s * 40, -16]], B, 13); oval(c, s * 46, -92, 13, 12, B, 7); }
  limb(c, [[0, -320], [0, -180]], B, 15);
  for (const y of [-292, -264, -238]) line(c, `M${-50 + (y + 292) * .3} ${y}Q0 ${y + 26} ${50 - (y + 292) * .3} ${y}`, INK, 20), line(c, `M${-50 + (y + 292) * .3} ${y}Q0 ${y + 26} ${50 - (y + 292) * .3} ${y}`, B, 10);
  if (bikini) { for (const s of [-1, 1]) shape(c, `M${s * 4} -262L${s * 24} -304L${s * 52} -262Q${s * 28} -246 ${s * 4} -262Z`, swim, 8); shape(c, 'M-46 -188H46L10 -148H-10Z', swim, 9); }
  else { shape(c, 'M-44 -196H44L52 -132H8L0 -158L-8 -132H-52Z', swim, 9); flat(c, 'M-26 -190h12l-4 50h-14zM20 -190h12l8 50h-14z', '#ffffff88'); }
  arms.forEach(([x, y], i) => { const s = i ? 1 : -1; limb(c, [[s * 46, -300], [(s * 46 + x) / 2 + s * 26, (y - 300) / 2 + 20], [x, y]], B, 12); oval(c, x, y, 13, 13, B, 8); });
  put(c, 0, -376, 1, 0, () => {
    if (hair) shape(c, 'M-44 -20C-86 6 -80 60 -92 84C-66 82 -52 60 -48 20ZM44 -20C86 6 80 60 92 84C66 82 52 60 48 20Z', '#ffd84a', 9);
    shape(c, 'M-46 -8C-50 -62 50 -62 46 -8C46 14 32 18 28 26V46H-28V26C-32 18 -46 14 -46 -8Z', B, 11);
    if (glasses) { shape(c, 'M-44 -20H44Q46 8 18 8Q6 8 0 -4Q-6 8 -18 8Q-46 8 -44 -20Z', '#ff8a1f', 8); line(c, 'M-26 0L-18 -14', '#fff', 6); } else for (const s of [-1, 1]) { oval(c, s * 19, -4, 13, 15, INK, 0); oval(c, s * 19 + 3, -6, 4, 4, '#fff', 0); }
    flat(c, 'M0 10L7 22H-7Z', INK); line(c, 'M-24 33H24M-12 26V44M0 26V44M12 26V44', INK, 4); beanie(c, hat, -36);
  });
}
function bat(c, x, y, k, { hang = 1, mood = 0 } = {}) {
  put(c, x, y, k, 0, () => {
    if (hang) {
      line(c, 'M-12 0V-22M12 0V-22', INK, 10);
      shape(c, 'M0 -6C52 -4 58 70 34 128C20 108 8 116 0 132C-8 116 -20 108 -34 128C-58 70 -52 -4 0 -6Z', '#6a4a92', 10); line(c, 'M0 6V112', INK, 5);
      shape(c, 'M-28 170L-34 206L-6 188ZM28 170L34 206L6 188Z', '#6a4a92', 9); oval(c, 0, 152, 38, 36, '#8a66b8', 10);
      for (const s of [-1, 1]) { if (mood) line(c, `M${s * 22} 152q${-s * 8} -8 ${-s * 15} 0`, INK, 6); else { oval(c, s * 14, 154, 11, 12, '#fff', 5); oval(c, s * 11, 156, 4.5, 5.5, INK, 0); } } line(c, 'M-11 134q11 -9 22 0', INK, 5); flat(c, 'M-8 131l4 -10 4 9zM8 131l-4 -10 -4 9z', '#fff');
    } else {
      shape(c, 'M0 0C-40 -46 -84 -46 -120 -14C-96 -16 -88 -2 -86 16C-70 4 -56 8 -50 26C-38 12 -20 14 0 34C20 14 38 12 50 26C56 8 70 4 86 16C88 -2 96 -16 120 -14C84 -46 40 -46 0 0Z', '#6a4a92', 10); shape(c, 'M-20 -14L-24 -44L-4 -26ZM20 -14L24 -44L4 -26Z', '#6a4a92', 8); oval(c, 0, 0, 27, 27, '#8a66b8', 9); for (const s of [-1, 1]) { oval(c, s * 10, -3, 7, 8, '#fff', 4); oval(c, s * 9, -2, 3, 4, INK, 0); } line(c, 'M-8 12q8 7 16 0', INK, 4);
    }
  });
}
function nisse(c, x, y, k, i) { // a small cave dweller with a hat over his eyes
  const coat = ['#2f8f83', '#4b57c4', '#b5743c', '#7a4fb0', '#c94f6d', '#4d8a3d', '#5c6b8a'][i], tall = [150, 190, 120, 170, 210, 135, 160][i], wide = [1, .9, 1.15, 1, .85, 1.2, .95][i], lean = [-14, 10, 4, -8, 14, -4, 18][i], up = i % 3 !== 1;
  put(c, x, y, k, 0, () => {
    c.scale(wide, 1); for (const s of [-1, 1]) oval(c, s * 28, -10, 30, 15, '#5b3a2a', 9);
    shape(c, 'M-52 -14C-62 -96 -34 -122 0 -122C34 -122 62 -96 52 -14Z', coat, 11);
    for (const s of [-1, 1]) { const u = up || s > 0; limb(c, [[s * 42, -92], [s * 74, u ? -112 : -66], [s * (u ? 82 : 58), u ? -164 : -34]], coat, 21, 11); oval(c, s * (u ? 82 : 58), u ? -174 : -28, 15, 15, '#ffe14d', 9); }
    shape(c, `M-46 -126C-54 -60 -26 -${i % 2 ? 26 : 44} 0 -${i % 2 ? 14 : 34}C26 -${i % 2 ? 26 : 44} 54 -60 46 -126Z`, ['#ffffff', '#e9e2d2', '#d9a35f', '#ffffff', '#cfd6e6', '#ffffff', '#b98a5a'][i], 10);
    flat(c, 'M-15 -92Q0 -72 15 -92Q0 -84 -15 -92Z', '#7a1230');
    shape(c, `M-58 -124C-50 -150 -34 -${100 + tall * .6} ${lean} -${126 + tall}C${lean + 24} -${100 + tall * .7} 52 -150 58 -124Q0 -104 -58 -124Z`, '#d8232f', 11); line(c, 'M-55 -122Q0 -102 55 -122', '#fff3df', 9);
    oval(c, 0, -112, 17, 15, '#f2a27e', 9);
  });
}
function troll(c) {
  shape(c, 'M-250 330C-280 60 -210 -60 0 -70C210 -60 280 60 250 330Z', '#7fa05b', 14);
  for (const s of [-1, 1]) { shape(c, `M${s * 170} -150C${s * 260} -200 ${s * 300} -150 ${s * 250} -90C${s * 220} -60 ${s * 180} -80 ${s * 165} -100Z`, '#7fa05b', 13); limb(c, [[s * 215, 60], [s * 320, 130], [s * 380, 70]], '#7fa05b', 62, 26); }
  shape(c, 'M-180 -130C-190 -300 190 -300 180 -130C190 0 110 40 0 40C-110 40 -190 0 -180 -130Z', '#93b56b', 14);
  shape(c, 'M-120 -240C-150 -330 -90 -300 -80 -350C-50 -300 -20 -370 0 -330C30 -390 50 -300 90 -340C90 -290 150 -310 120 -240Q0 -290 -120 -240Z', '#4a6b2f', 12);
  put(c, 66, -318, .62, 8, () => { shape(c, 'M-7 0h14v-16h-14z', '#7a3b2e', 9); shape(c, 'M0 -112L30 -62H18L40 -12H-40L-18 -62H-30Z', '#17a08c', 10); });
  for (const s of [-1, 1]) { oval(c, s * 62, -142, 32, 30, '#fff', 10); oval(c, s * 56, -138, 11, 13, INK, 0); line(c, `M${s * 26} -188Q${s * 66} -204 ${s * 104} -176`, '#4a6b2f', 18); }
  oval(c, 0, -76, 58, 48, '#7fa05b', 13); oval(c, -16, -92, 14, 10, '#b4d08c', 0); line(c, 'M-92 -18Q0 26 92 -18', INK, 11); shape(c, 'M34 0L42 -34L62 -8Z', '#fffbe8', 8); shape(c, 'M-52 -4L-46 -28L-30 4Z', '#fffbe8', 8);
}
const steam = c => { c.globalAlpha = .5; for (const [x, y] of [[170, 470], [380, 380], [610, 400], [850, 450]]) line(c, `M${x} ${y}q34 -40 0 -80t0 -80`, '#fff', 20); c.globalAlpha = 1; };

// ---- the terrace, late ----
function party(c) {
  c.fillStyle = '#2b1b5e'; c.fillRect(0, 0, 1000, 1000); const f = ['#ff3fa4', '#12c4c9', '#c6ff2e', '#ff7a1a', '#7a5cff']; c.globalAlpha = .34; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; c.fillStyle = f[i % 5]; c.beginPath(); c.moveTo(500, 90); c.lineTo(500 + Math.cos(a) * 1400, 90 + Math.sin(a) * 1400); c.lineTo(500 + Math.cos(a + .3) * 1400, 90 + Math.sin(a + .3) * 1400); c.fill(); } c.globalAlpha = 1;
  flat(c, 'M0 760H1000V1000H0Z', '#8a5236'); for (let y = 800; y < 1000; y += 48) line(c, `M0 ${y}H1000`, '#6d3e27', 6); line(c, 'M500 0V34', INK, 10); oval(c, 500, 92, 62, 62, '#c5cbe0', 12); for (let i = 0; i < 14; i++) { c.fillStyle = i % 3 ? '#fff' : f[i % 5]; c.fillRect(456 + (i % 5) * 19, 58 + Math.floor(i / 5) * 24, 13, 15); }
  for (let i = 0; i < 9; i++) oval(c, 60 + i * 110, 30 + Math.sin(i / 8 * Math.PI) * 60, 13, 17, f[i % 5], 6);
}
function slope(c, steep = 1) { c.fillStyle = '#8fd4ff'; c.fillRect(0, 0, 1000, 1000); oval(c, 120, 130, 74, 74, '#ffe14d', 0); shape(c, 'M-40 520L180 260L330 430L520 210L700 440L860 300L1040 480V1040H-40Z', '#b9d4f7', 11); flat(c, 'M520 210L600 312L540 330L500 296L452 296ZM180 260L236 324L180 346L132 318Z', '#fff'); shape(c, steep ? 'M-40 860L1040 420V1040H-40Z' : 'M-40 780Q500 700 1040 780V1040H-40Z', '#f7fbff', 13); }
function corduroy(c) { c.fillStyle = '#eef4ff'; c.fillRect(0, 0, 1000, 1000); for (let x = 16; x < 1000; x += 44) line(c, `M${x} 0V1000`, '#cfdcf6', 9); }
function gangWall(c) { c.globalAlpha = .9; flat(c, 'M0 0H1000V150L820 230L640 120L470 250L300 140L130 240L0 160Z', '#ff3fa4'); flat(c, 'M0 0H1000V70L820 150L640 40L470 170L300 60L130 160L0 80Z', '#12c4c9'); c.globalAlpha = 1; }

// ---- up on the slope, over a picture of the real place ----
function moose(c) {
  for (const s of [-1, 1]) shape(c, `M${s * 80} -330C${s * 130} -400 ${s * 150} -420 ${s * 190} -420C${s * 180} -470 ${s * 196} -520 ${s * 224} -528C${s * 232} -490 ${s * 240} -470 ${s * 262} -470C${s * 270} -510 ${s * 300} -540 ${s * 330} -536C${s * 322} -500 ${s * 330} -470 ${s * 350} -456C${s * 370} -480 ${s * 400} -480 ${s * 412} -462C${s * 392} -380 ${s * 300} -320 ${s * 200} -330C${s * 160} -334 ${s * 130} -320 ${s * 110} -290Z`, '#e3c08a', 14);
  for (const s of [-1, 1]) { shape(c, `M${s * 120} -270C${s * 190} -330 ${s * 250} -310 ${s * 262} -280C${s * 230} -240 ${s * 170} -220 ${s * 122} -226Z`, '#7b4c31', 13); }
  shape(c, 'M-128 -260C-120 -370 120 -370 128 -260C136 -160 120 -120 150 -20C170 80 90 130 0 130C-90 130 -170 80 -150 -20C-120 -120 -136 -160 -128 -260Z', '#8f5a3a', 15);
  shape(c, 'M-148 -10C-150 -80 150 -80 148 -10C170 86 90 126 0 126C-90 126 -170 86 -148 -10Z', '#c48f66', 0);
  for (const s of [-1, 1]) { oval(c, s * 62, -238, 38, 42, '#fff', 11); oval(c, s * 48, s < 0 ? -226 : -250, 14, 16, INK, 0); oval(c, s * 66, 0, 22, 28, '#4d2b1c', 0, s * .3); }
  line(c, 'M-106 62Q0 104 106 62', INK, 12); shape(c, 'M10 84C6 150 26 190 58 186C92 180 88 120 74 76Z', '#ff6f86', 12); line(c, 'M44 92L52 146', '#d13a58', 8); shape(c, 'M-30 -350C-50 -400 -10 -390 -8 -420C10 -390 40 -410 34 -350Z', '#5b3522', 11);
}
function ufo(c, x, y) {
  put(c, x, y, 1, -5, () => {
    shape(c, 'M-110 -30C-110 -150 110 -150 110 -30Z', '#bdf0ff', 13); flat(c, 'M-76 -46C-74 -96 -50 -112 -30 -116C-50 -92 -54 -70 -54 -44Z', '#fff');
    shape(c, 'M-26 -34C-60 -100 60 -100 26 -34Z', '#7fd35a', 9); for (const s of [-1, 1]) oval(c, s * 15, -64, 9, 13, INK, 0, s * .4); shape(c, 'M18 -46h40v28h-40z', '#3b3a55', 8); oval(c, 38, -32, 9, 9, '#bdf0ff', 5);
    shape(c, 'M-240 10C-220 -50 220 -50 240 10C220 62 -220 62 -240 10Z', '#c5cbe0', 14); flat(c, 'M-236 14C-160 40 160 40 236 14C216 60 -216 60 -236 14Z', '#8b92b5'); for (let i = -2; i <= 2; i++) oval(c, i * 84, 16 - Math.abs(i) * 5, 17, 14, ['#ffe14d', '#ee1c36', '#12c4c9', '#ee1c36', '#ffe14d'][i + 2], 8);
  });
}

// id, name, cause (what brought her down), hint (shown until it is found), heads (headlines), draw(c, scene): scene() paints the real place without her.
// The first two have no staging: they show the very moment she was caught.
export const ENDINGS = [
  { id: 'plain', name: 'Caught in the act', cause: 'slope', hint: 'Just ski. He will find you.' },
  { id: 'snow', name: 'The snowwoman', cause: 'snow', hint: 'Meet a tree, then meet him.' },
  { id: 'bones', cause: 'gap', hint: 'They all missed the jump.', name: 'The old hands', heads: ['New arrival! Only the 4th this century', 'Previous players say hi'], draw(c) {
    cave(c); line(c, 'M120 330H300M130 300V360M160 300V360M190 300V360M220 300V360M110 375L240 285M262 300V360', '#dfe9ff', 9);
    put(c, 190, 850, 1.03, -4, () => skeleton(c, { hat: '#ee1c36', arms: [[-104, -330], [70, -214]] })); put(c, 830, 838, 1, 4, () => skeleton(c, { hat: '#12c4c9', swim: '#ee1c36', bikini: 1, hair: 1, glasses: 1, ski: '#ff8ac4', arms: [[-94, -250], [98, -350]] })); put(c, 640, 770, .74, 2, () => skeleton(c, { hat: '#ffd21f', swim: '#7a4fb0', ski: '#a9fff2', arms: [[-100, -360], [100, -360]] }));
    her(c, { ...Skier.POSES.crash, gear: 0, stars: 1 }, 470, 900, 600); } },
  { id: 'bats', cause: 'gap', hint: 'Mind your head down there.', name: 'Hanging out', heads: ['Hanging with the locals', 'Upside down in bat town'], draw(c) {
    cave(c, { floor: 900, wall: '#3b2a76', deep: '#1c1446', glow: '#7a5fd0', ground: '#b9b2ee' }); shape(c, 'M-20 -20H1020V92Q900 140 780 104T520 118T240 104T-20 124Z', '#5b4aa0', 12);
    bat(c, 120, 128, 1.5, { mood: 1 }); bat(c, 268, 116, 1.15); bat(c, 730, 116, 1.25); bat(c, 890, 126, 1.6, { mood: 1 }); bat(c, 170, 610, 1.05, { hang: 0 }); bat(c, 830, 680, 1.3, { hang: 0 }); bat(c, 700, 480, .7, { hang: 0 });
    const h = 760, k = h / 237, o = { ...Skier.POSES.glide, gear: 0, hip: 104, rot: 180, handLx: 9, handLy: -46, handRx: -9, handRy: -40, hairUp: 104, hairX: 0, mouth: 'smile', stance: 12 }; her(c, o, 500, 118 + 208 * k - 2 * k, h); } },
  { id: 'nisser', cause: 'gap', hint: 'Seven of them, very deep.', name: 'Seven new friends', heads: ['Seven fans. No signal.', 'Finally, a decent audience'], draw(c) {
    cave(c, { floor: 780, wall: '#5a3b7a', deep: '#2b1b4d', glow: '#ffb95e', ground: '#e8d6ff' });
    for (const [x, y, k, i] of [[250, 730, .95, 4], [760, 735, 1, 1], [110, 800, 1.1, 0], [895, 805, 1.1, 3]]) nisse(c, x, y, k, i);
    her(c, { ...Skier.POSES.pose, gear: 0, heading: 0, handLx: -76, handLy: -92, handRx: 62, handRy: -118 }, 500, 880, 690);
    for (const [x, y, k, i] of [[215, 940, 1.2, 5], [800, 945, 1.2, 6], [505, 985, .95, 2]]) nisse(c, x, y, k, i); } },
  { id: 'spa', cause: 'gap', hint: 'Warm water, green host.', name: 'The troll spa', heads: ['Star spotted at exclusive spa', 'Five stars. One troll.'], draw(c) {
    cave(c, { floor: 640, wall: '#2f6f7d', deep: '#143a4a', glow: '#7fe0c8', ground: '#d5f5ee' }); put(c, 640, 560, 1.02, 0, () => troll(c)); her(c, { ...Skier.POSES.glide, gear: 0, handLx: -70, handLy: -60, handRx: 62, handRy: -62, head: 6, hairUp: 10 }, 265, 1090, 760);
    shape(c, 'M-40 720Q120 676 300 704T660 700T1040 712V1040H-40Z', '#35b7c9', 14); flat(c, 'M0 790Q200 750 420 786T1000 776V1000H0Z', '#2797b0'); for (const [x, y, w] of [[90, 760, 90], [430, 744, 120], [780, 770, 130], [230, 880, 120], [640, 900, 150]]) line(c, `M${x} ${y}q${w / 4} -16 ${w / 2} 0t${w / 2} 0`, '#a9f0f5', 9);
    put(c, 500, 820, 1.25, -6, () => { shape(c, 'M-60 0C-84 -34 -60 -52 -40 -34C-20 -24 0 -30 6 -44C-6 -90 60 -96 56 -50C84 -30 70 22 10 24C-30 26 -52 18 -60 0Z', '#ffe14d', 10); shape(c, 'M54 -62L88 -56L56 -44Z', '#ff8c2b', 8); oval(c, 36, -66, 6, 7, INK, 0); line(c, 'M-26 -10q18 18 38 0', '#d9a800', 7); }); steam(c); } },
  { id: 'roommate', cause: 'gap', hint: 'Someone fell in before you.', name: 'He got here first', heads: ['He has been down here since Tuesday', 'Awkward silence, day 1'], draw(c) {
    cave(c); for (let i = 0; i < 4; i++) line(c, `M${640 + i * 70} 250v64m14 -64v64m14 -64v64m14 -64v64M${630 + i * 70} 306l64 -48`, '#e6efff', 7);
    c.textAlign = 'center'; words(c, 'HELP', 740, 205, 92, '#e6efff', '"Permanent Marker",cursive'); him(c, { ...Paparazzo.POSES.pants, hatUp: 0, hatRot: -14, handRx: 40, handRy: -30, handLx: -50, handLy: -96, mouth: 'grin' }, 735, 905, 2.75, -1);
    her(c, { ...Skier.POSES.glide, gear: 0, look: -1, head: -8, twist: -.4, handLx: -30, handLy: -10, handRx: 30, handRy: -10, mouth: 'grit', hipX: -5 }, 310, 915, 680); } },

  { id: 'moose', cause: 'slope', hint: 'A local with big ears.', name: 'Photobombed', heads: ['Local steals the show', 'Who invited him?'], draw(c, scene) { scene(); her(c, { ...Skier.POSES.glide, mouth: 'oh', look: .8 }, 215, 900, 700); put(c, 735, 905, .98, -6, () => moose(c)); } },
  { id: 'selfie', cause: 'slope', hint: 'He wants to be in it too.', name: 'The selfie', heads: ['Just one for my mum', 'He said it was for work'], draw(c, scene) {
    scene(); her(c, { ...Skier.POSES.glide, gear: 0, mouth: 'grit', head: -9, look: -.9, hairUp: 12, handLx: -40, handLy: -20 }, 330, 1390, 1200); him(c, { ...Paparazzo.POSES.stand, camY: -20, mouth: 'grin', head: -9, handRx: 60, handRy: -70, handLx: -46, handLy: -20, hatRot: -14 }, 730, 1240, 5);
    limb(c, [[900, 830], [985, 720], [1010, 520]], '#cfae7c', 110, 26); } },
  { id: 'cover', cause: 'slope', hint: 'Front page material.', name: 'Cover girl', heads: ['Out now, wherever snow is sold', 'She made the front page'], draw(c) {
    c.fillStyle = '#ff5f8f'; c.fillRect(0, 0, 1000, 1000); oval(c, 520, 560, 430, 430, '#ffd84a', 0); for (let i = 0; i < 24; i++) put(c, 520, 560, 1, i * 15, () => { c.fillStyle = '#ffffff55'; c.fillRect(-9, -900, 18, 440); });
    c.textAlign = 'center'; words(c, 'PISTE', 500, 262, 300, '#fff'); her(c, { ...Skier.POSES.pose, handRx: 66, handRy: -112 }, 560, 1080, 880);
    c.textAlign = 'left'; words(c, 'SHE RAN.', 42, 430, 74, '#ffe14d', undefined, 330); words(c, 'AGAIN.', 42, 506, 74, '#ffe14d', undefined, 330); words(c, '10 trees', 42, 690, 52, '#fff', undefined, 300); words(c, 'to avoid', 42, 744, 52, '#fff', undefined, 300); c.textAlign = 'right'; words(c, 'Crash', 962, 610, 60, '#fff', undefined, 280); words(c, 'in style', 962, 672, 60, '#fff', undefined, 280);
    c.fillStyle = '#fff'; c.fillRect(42, 850, 170, 108); c.fillStyle = INK; for (let i = 0; i < 24; i++) if (i % 3) c.fillRect(54 + i * 6.200, 862, i % 4 ? 3 : 5, 84); } },
  { id: 'thumb', cause: 'slope', hint: 'Not his best work.', name: 'His finest work', heads: ['His finest work yet', 'Fired by Monday'], draw(c, scene) {
    scene(); her(c, { ...Skier.POSES.pose }, 560, 950, 800); c.save(); c.translate(120, 1010); c.rotate(24 * Math.PI / 180);
    shape(c, 'M-240 260C-260 -160 -250 -520 -20 -540C200 -530 230 -200 210 260Z', '#f0b48c', 16); flat(c, 'M120 -470C200 -380 226 -160 206 260H110C140 0 160 -260 120 -470Z', '#d98d6a'); shape(c, 'M-150 -330C-150 -500 100 -500 104 -330C106 -230 60 -200 -24 -200C-110 -200 -150 -230 -150 -330Z', '#ffd9c2', 11); line(c, 'M-110 -350C-104 -430 -60 -450 -20 -452', '#fff', 17); line(c, 'M-150 -90Q-20 -40 120 -90M-140 -40Q-20 10 116 -40', '#d98d6a', 11); c.restore(); } },
  { id: 'dance', cause: 'bar', name: 'Table dance', hint: 'Dancing where people eat.', heads: ['The table has filed a complaint', 'It is only half past eleven'], draw(c) {
    party(c); put(c, 175, 900, 1.9, -4, () => cast.person(c, { ...cast.GANG[0], arms: [[-50, -210], [62, -120]] })); cast.mug(c, 82, 500, 1.9, -12); put(c, 855, 905, 1.9, 4, () => cast.person(c, { suit: '#12c4c9', suit2: '#ff7a1a', hat: 'beanie', hatC: '#ee1c36', tash: 1, arms: [[-62, -120], [52, -214]], mouth: 'open' })); cast.mug(c, 952, 498, 1.9, 12);
    put(c, 512, 985, 2.5, 0, () => cast.table(c, 2)); her(c, { ...Skier.POSES.trick, gear: 0, hip: 112, footLx: -14, footLy: -6, footRx: 14, footRy: -20, hairUp: 58, mouth: 'open' }, 512, 868, 640); } },
  { id: 'fondue', cause: 'bar', name: 'Fondue accident', hint: 'Something smells of cheese.', heads: ['Waiter, there is a star in my fondue', 'Very gouda. Sorry.'], draw(c) {
    party(c); put(c, 160, 760, 1.75, 0, () => cast.person(c, { suit: '#c6ff2e', suit2: '#7a35e0', hat: 'band', hatC: '#ff3fa4', mouth: 'open', arms: [[-60, -96], [70, -150]] })); put(c, 850, 760, 1.75, 0, () => cast.person(c, { ...cast.GANG[1], mouth: 'open', arms: [[-72, -160], [60, -96]] }));
    her(c, { ...Skier.POSES.jump, gear: 0, hairUp: 20, mouth: 'oh', footLx: 0, footRx: 0, footLy: -60, footRy: -60 }, 500, 1000, 780); shape(c, 'M190 640H810C826 860 720 985 500 985C280 985 174 860 190 640Z', '#d5333f', 16); flat(c, 'M700 680H790C796 840 720 950 600 968C680 900 706 800 700 680Z', '#a81f33'); line(c, 'M808 700H930', INK, 58); line(c, 'M808 700H930', '#8a5236', 34);
    shape(c, 'M176 640C176 590 330 568 500 568S824 590 824 640C824 670 780 664 772 700C764 740 736 736 734 696C730 668 690 676 684 712C676 780 640 776 640 716C638 678 400 678 390 710C384 760 350 752 350 706C348 676 300 676 292 730C284 786 252 776 254 712C254 670 176 690 176 640Z', '#ffd23c', 14); flat(c, 'M230 630C260 604 380 594 470 592C380 606 300 616 250 640Z', '#fff2a8');
    for (const [x, y, a] of [[395, 600, -28], [640, 606, 24]]) put(c, x, y, 1.5, a, () => { line(c, 'M0 10V-150', INK, 14); line(c, 'M0 10V-150', '#c5cbe0', 6); shape(c, 'M-22 -16H22V24H-22Z', '#e2a75a', 8); }); for (const [x, y] of [[430, 470], [562, 500]]) shape(c, `M${x} ${y}q-16 -34 4 -52q26 14 16 52q-2 26 -10 26t-10 -26z`, '#ffd23c', 7); } },
  { id: 'sing', cause: 'bar', name: 'Sing-along', hint: 'He knows all the words.', heads: ['The troll knows all the words', 'Terrible. Encore!'], draw(c) {
    party(c); put(c, 690, 700, .98, 0, () => troll(c)); put(c, 160, 900, 2, 0, () => cast.tuba(c)); her(c, { ...Skier.POSES.pose, gear: 0, mouth: 'open', heading: 0, handLx: -72, handLy: -60, handRx: 66, handRy: -106 }, 425, 930, 600); cast.mug(c, 590, 432, 1.7, 8); cast.mug(c, 945, 600, 2.6, 14);
    for (const [x, y, k, f] of [[330, 150, 1.5, '#ffe14d'], [560, 100, 1.1, '#ff3fa4'], [900, 170, 1.4, '#c6ff2e'], [110, 330, 1.2, '#12c4c9']]) put(c, x, y, k, 8, () => { line(c, 'M14 20V-50L52 -60V8', INK, 20); oval(c, 0, 22, 17, 13, f, 9); oval(c, 38, 10, 17, 13, f, 9); line(c, 'M14 20V-50L52 -60V8', f, 7); }); shape(c, 'M-20 890H1020V1020H-20Z', '#d99a62', 12); for (const x of [80, 880, 660]) cast.mug(c, x, 965, 1.8, x % 7 - 3); } },

  { id: 'mohawk', cause: 'boarders', name: 'New haircut', hint: 'A gang, and a pair of clippers.', heads: ['It is not a phase, Mum', 'New look, same bruises'], draw(c, scene) {
    scene(); gangWall(c); put(c, 170, 930, 2, -4, () => cast.person(c, { ...cast.GANG[0], arms: [[-56, -90], [70, -168]] })); put(c, 850, 930, 2, 4, () => cast.person(c, { ...cast.GANG[2], mouth: 'grin', arms: [[-72, -160], [56, -90]] })); her(c, { ...Skier.POSES.glide, gear: 0, mohawk: 1, mouth: 'smile', handLx: -84, handLy: -78, handRx: 58, handRy: -14 }, 510, 960, 760); } },
  { id: 'pipe', cause: 'boarders', name: 'Stuck in the halfpipe', hint: 'Boots up in the halfpipe.', heads: ['Nailed it. Literally.', 'Judges: 9.5, 9.5, ouch'], draw(c) {
    c.fillStyle = '#8fd4ff'; c.fillRect(0, 0, 1000, 1000); oval(c, 800, 170, 90, 90, '#ffe14d', 0); shape(c, 'M-40 360H190C230 760 400 820 520 820S800 760 830 360H1040V1040H-40Z', '#f7fbff', 14); flat(c, 'M190 360C230 760 400 820 520 820S800 760 830 360H780C750 690 640 760 520 760S270 690 240 360Z', '#cfdcf6');
    her(c, { ...Skier.POSES.trick, rot: 180, gear: 1, hairUp: 20, hip: 104, mouth: 'oh' }, 520, 850, 570); shape(c, 'M240 1020C240 800 300 700 380 690C400 610 470 620 500 590C560 560 610 600 640 650C720 650 760 760 800 1020Z', '#fff', 12); flat(c, 'M300 1000C330 850 420 800 520 800S720 850 740 1000Z', '#e6eefc'); for (const [x, y, r] of [[300, 610, 14], [735, 590, 18], [250, 690, 9], [790, 700, 11]]) oval(c, x, y, r, r, '#fff', 7);
    put(c, 112, 366, 1.35, 0, () => cast.person(c, { ...cast.GANG[1], arms: [[-58, -90], [84, -120]], mouth: 'open', shades: '' })); put(c, 915, 366, 1.35, 0, () => cast.person(c, { ...cast.GANG[0], arms: [[-70, -190], [58, -90]] })); put(c, 800, 240, 1, 0, () => { }); put(c, 905, 95, 1, 8, () => { shape(c, 'M-62 -44H62V44H-62Z', '#fff', 10); words(c, '9.5', -54, 26, 66, '#ee1c36'); }); } },
  { id: 'boss', cause: 'boarders', name: 'The new leader', hint: 'They needed someone in charge.', heads: ['Under new management', 'Nobody messes with the Powder Posse'], draw(c, scene) {
    scene(); gangWall(c); put(c, 250, 830, 1.8, 0, () => cast.person(c, { ...cast.GANG[1], arms: [[-46, -100], [20, -126]] })); put(c, 775, 830, 1.8, 0, () => cast.person(c, { ...cast.GANG[0], arms: [[-20, -126], [46, -100]] })); put(c, 885, 965, 1.9, 5, () => cast.person(c, { ...cast.GANG[2], hip: [0, -60], arms: [[-52, -74], [62, -150]] }));
    put(c, 150, 965, 2, 0, () => cast.boombox(c)); her(c, { ...Skier.POSES.glide, gear: 0, handLx: 14, handLy: -46, handRx: -14, handRy: -38, mouth: 'grit', head: -5, stance: 24, hairUp: 6 }, 515, 985, 850); put(c, 515, 985 - 850 * .985, 1, -8, () => { shape(c, 'M-104 96C-112 -34 104 -34 102 96Q0 60 -104 96Z', '#c6ff2e', 13); shape(c, 'M92 80C160 66 196 96 188 118C150 126 120 116 90 114Z', '#c6ff2e', 12); words(c, 'BOSS', -72, 58, 58, '#ff3fa4'); }); } },

  { id: 'treesuit', cause: 'disguise', name: 'Branch manager', hint: 'That tree has feet.', heads: ['Local tree arrested', 'His bark was worse'], draw(c, scene) {
    scene(); put(c, 690, 940, 3.3, 5, () => cast.costume(c, 1, .01, 0, 0, 1)); her(c, { ...Skier.POSES.glide, gear: 0, mouth: 'open', look: .8, handLx: -44, handLy: -8, handRx: 78, handRy: -66, head: 4 }, 265, 950, 740); words(c, '?!', 380, 210, 150, '#ffe14d'); } },
  { id: 'twoinone', cause: 'disguise', name: 'Two in one', hint: 'One snowman, four legs.', heads: ['It takes two to be this stupid', 'Front half resigned'], draw(c, scene) {
    scene(); put(c, 350, 930, 3, -7, () => { for (const s of [-1, 1]) { limb(c, [[s * 26, -40], [s * 34, -8]], '#4d4866', 13, 11); oval(c, s * 42, -6, 17, 9, '#352c4c', 8); } cast.costume(c, 2, .01, 0, 0, 1); });
    him(c, { ...Paparazzo.POSES.pants, handLy: -96, handRy: -40, handRx: 50, mouth: 'open' }, 780, 960, 2.6, -1); her(c, { ...Skier.POSES.crash, gear: 0, stars: 0, mouth: 'open', puff: 0 }, 580, 1010, 380); } },
  { id: 'moosekiss', cause: 'disguise', name: 'True love', hint: 'Someone fell for the costume.', heads: ['Wedding planned for spring', 'He did say he loved nature'], draw(c, scene) {
    scene(); put(c, 270, 950, 3.3, 8, () => cast.costume(c, 1, .01, 0, 0, 1)); put(c, 675, 520, .98, 52, () => moose(c)); for (const [x, y, k] of [[430, 210, 1.5], [545, 110, 1], [330, 90, .8], [610, 260, .7]]) put(c, x, y, k, -8, () => shape(c, 'M0 34C-60 -6 -34 -50 0 -20C34 -50 60 -6 0 34Z', '#ee1c36', 10)); her(c, { ...Skier.POSES.pose, gear: 0, mouth: 'open' }, 850, 1000, 400); } },

  { id: 'domino', cause: 'plow', name: 'Domino day', hint: 'One goes down, they all go down.', heads: ['Six skiers, one instructor, zero brakes', 'The domino effect, explained'], draw(c, scene) {
    scene(); [[95, 10], [215, 26], [335, 42], [455, 56]].forEach(([x, a], i) => put(c, x, 890 + i * 10, 1.6, a, () => cast.plough(c, i, i))); her(c, { ...Skier.POSES.jump, handLx: -70, handLy: -90, gear: 0, hairUp: 40, mouth: 'oh' }, 540, 900, 440, 62); shape(c, 'M500 1030C540 930 620 950 690 915C760 880 850 910 880 930C960 920 1010 960 1020 1030Z', '#fff', 11); } },
  { id: 'group', cause: 'plow', name: 'Group photo', hint: 'Say cheese. All of you.', heads: ['Everybody blinked', 'Coach party finds celebrity'], draw(c, scene) {
    scene(); shape(c, 'M120 90H880V230H120Z', '#d9975a', 13); for (const x of [190, 810]) line(c, `M${x} 230V520`, INK, 34), line(c, `M${x} 230V520`, '#a8683a', 17); c.textAlign = 'center'; words(c, 'WELCOME TO THE PISTE', 500, 186, 66, '#ffe14d', undefined, 700); c.textAlign = 'left';
    [[165, 2, 0], [335, 3, 5], [690, 0, -5], [860, 4, 0]].forEach(([x, i, a]) => put(c, x, 900, 2, a, () => cast.person(c, { ...cast.TOURISTS[i], shades: '', eyes: 0, mouth: 'grin', arms: [[-56, -84], [i === 4 ? 62 : 52, i % 2 ? -88 : -190]] }))); her(c, { ...Skier.POSES.glide, gear: 0, mouth: 'grit', head: -4 }, 510, 960, 680); } },
  { id: 'guide', cause: 'plow', name: 'The guided tour', hint: 'Follow the umbrella.', heads: ['And on your left: snow', 'She only stopped to ask the way'], draw(c, scene) {
    scene(); [[660, 700, 1.15, 3], [770, 745, 1.3, 2], [560, 790, 1.45, 4], [870, 850, 1.65, 1], [660, 920, 1.85, 0]].forEach(([x, y, k, i]) => put(c, x, y, k, 0, () => { cast.person(c, { ...cast.TOURISTS[i], arms: [[-26, -148], [26, -148]], mouth: 'smile' }); cast.camera(c, 0, -160, .8, i === 3 ? .7 : 0); }));
    put(c, 432, 128, .95, 4, () => { line(c, 'M0 0V300', INK, 22); line(c, 'M0 0V300', '#e8bd86', 10); shape(c, 'M-170 10C-160 -150 160 -150 170 10Q120 -26 85 10Q42 -26 0 10Q-42 -26 -85 10Q-120 -26 -170 10Z', '#ff3fa4', 14); flat(c, 'M-85 10C-80 -60 -40 -100 0 -110C40 -100 80 -60 85 10Q42 -26 0 10Q-42 -26 -85 10Z', '#ffe14d'); }); her(c, { ...Skier.POSES.pose, gear: 0, mouth: 'open', handRx: 62, handRy: -118, heading: 0, look: .6 }, 250, 970, 700); } },

  { id: 'backwards', cause: 'hooks', name: 'Wrong way up', hint: 'Up is also a direction.', heads: ['Fastest ascent ever recorded', 'Lift pass not included'], draw(c) {
    slope(c); put(c, 640, 640, 2.7, -30, () => cast.hook(c)); her(c, { ...Skier.POSES.crash, puff: 0, stars: 0, gear: 1, skiL: -14, skiR: 20, pitchL: 30, pitchR: 20, hairUp: 70, mouth: 'open', handLx: -66, handLy: -110, handRx: 64, handRy: -100 }, 520, 700, 620, -30); for (const [x, y] of [[210, 850], [310, 790], [150, 760], [260, 900]]) oval(c, x, y, 24 + x % 17, 20 + x % 13, '#fff', 9); him(c, { ...Paparazzo.POSES.snap, flash: 0 }, 130, 640, 1.2); } },
  { id: 'stranger', cause: 'hooks', name: 'Awkward lift ride', hint: 'Twelve minutes with a stranger.', heads: ['He has been talking since pylon 2', 'So, do you ski here often?'], draw(c) {
    slope(c, 0); put(c, 500, 720, 2.9, 0, () => cast.hook(c)); her(c, { ...Skier.POSES.glide, mouth: 'grit', look: -.9, head: -7, lean: -3 }, 320, 930, 760); put(c, 690, 935, 2.6, 3, () => cast.person(c, { suit: '#ff7a1a', suit2: '#12c4c9', pants: '#ff7a1a', hair: '#8a5a2a', mullet: 1, tash: 1, mouth: 'grin', hat: 'band', hatC: '#c6ff2e', head: -8, arms: [[-54, -128], [58, -100]] })); shape(c, 'M640 60C520 60 470 110 480 170C490 226 560 240 610 236L640 290L668 236C830 246 930 220 930 150C930 80 800 60 640 60Z', '#fff', 12); c.textAlign = 'center'; words(c, 'blah blah wax', 706, 142, 58, '#fff', undefined, 390); words(c, 'blah blah edges', 706, 204, 50, '#fff', undefined, 390); } },
  { id: 'wedgie', cause: 'hooks', name: 'Hung out to dry', hint: 'The lift got him instead.', heads: ['Suspended without pay', 'Best lift ever'], draw(c) {
    slope(c, 0); line(c, 'M-20 60L1020 10', INK, 12); put(c, 640, 330, 1.45, 0, () => { line(c, 'M0 -230V10', INK, 20); line(c, 'M0 -230V10', '#c5cbe0', 9); }); him(c, { ...Paparazzo.POSES.pants, footLy: -14, footRy: -4, hip: 70, lean: 13, handLy: -60, handRy: -52, hatUp: 60, hatRot: 30 }, 625, 745, 2.7); shape(c, 'M582 330C560 372 610 398 640 372V336Z', '#c5cbe0', 9); her(c, { ...Skier.POSES.pose, gear: 0, mouth: 'open', heading: 0, look: .8, handRx: 74, handRy: -88 }, 240, 960, 730); } },

  { id: 'lick', cause: 'dog', name: 'Best friends', hint: 'Wet, warm and very happy.', heads: ['Rescued. Repeatedly.', 'Slobber alert on the red run'], draw(c, scene) {
    scene(); her(c, { ...Skier.POSES.crash, gear: 0, stars: 0, mouth: 'open', head: 6, look: -.5, handRx: 62, handRy: -60, handLx: -40, handLy: 0 }, 735, 960, 700); put(c, 165, 930, 2.9, -4, () => cast.dog(c, { sit: 1, look: -16 })); for (const [x, y, r] of [[500, 330, 15], [545, 270, 10], [470, 250, 8], [575, 350, 8]]) oval(c, x, y, r, r * 1.3, '#a9e6ff', 6); } },
  { id: 'thief', cause: 'dog', name: 'The retriever', hint: 'Fetch! No, not those.', heads: ['He thought they were sticks', 'Suspect has four legs and a barrel'], draw(c, scene) {
    scene(); her(c, { ...Skier.POSES.jump, gear: 0, footLy: 0, footRy: 0, mouth: 'open', hairUp: 30 }, 215, 740, 540); put(c, 590, 930, 2.5, -3, () => cast.dog(c, { run: .1, tongue: 0 })); for (const [y, a, f] of [[655, 5, '#12c4c9'], [690, -2, '#12c4c9']]) put(c, 842, y, .8, a, () => { shape(c, 'M-250 -17H190Q240 -12 246 0Q240 14 190 17H-250Z', f, 12); flat(c, 'M176 -17H190Q240 -12 246 0Q240 14 190 17H176Z', '#ee1c36'); }); for (const [x, y] of [[210, 900], [130, 940], [280, 945]]) oval(c, x, y, 34, 24, '#fff', 9); } },
  { id: 'dogcam', cause: 'dog', name: 'Dog cam', hint: 'Who is holding the camera?', heads: ['Photo: Barry (4)', 'He asked for treats, not money'], draw(c, scene) {
    c.save(); c.translate(500, 500); c.rotate(-.16); c.scale(1.2, 1.2); c.translate(-500, -500); scene(); her(c, { ...Skier.POSES.pose, mouth: 'open' }, 255, 900, 560); him(c, { ...Paparazzo.POSES.pants, bare: 0, hip: 26, hatUp: 10, mouth: 'open' }, 125, 560, 1.1); c.restore();
    shape(c, 'M360 1060C330 700 420 420 620 340C820 300 1010 420 1060 640V1060Z', '#fff7ea', 18); shape(c, 'M420 480C330 480 250 620 270 820C330 860 420 820 470 700Z', '#5b3522', 16); flat(c, 'M700 330C860 310 1000 400 1060 620V760C900 760 760 620 700 330Z', '#a9622f'); for (const x of [590, 850]) { oval(c, x, 560, 44, 52, '#fff', 12); oval(c, x - 10, 575, 20, 26, INK, 0); oval(c, x - 16, 565, 7, 7, '#fff', 0); } oval(c, 700, 760, 120, 92, INK, 0); oval(c, 660, 720, 34, 20, '#6b6a8c', 0, -.3); line(c, 'M700 850V910Q600 980 500 910M700 910Q800 980 920 900', INK, 14); shape(c, 'M650 945C640 1040 700 1070 760 1040C800 1000 780 950 770 930Z', '#ff6f86', 13); } },

  { id: 'pancake', cause: 'groomer', name: 'Flat out', hint: 'Freshly groomed. All of it.', heads: ['Freshly groomed, slightly surprised', 'Pressed for time'], draw(c) {
    corduroy(c); put(c, 770, 262, 1.05, 0, () => cast.groomer(c, .2)); her(c, { ...Skier.POSES.trick, mouth: 'oh', hairUp: 70, heading: 0 }, 470, 880, 700); c.globalAlpha = .55; for (let x = 60; x < 900; x += 44) line(c, `M${x} 330V1000`, '#cfdcf6', 9); c.globalAlpha = 1; for (let y = 380; y < 990; y += 62) line(c, `M190 ${y}h70M700 ${y}h70`, '#a9bfe8', 15); } },
  { id: 'driver', cause: 'groomer', name: 'Taking the wheel', hint: 'Who gave her the keys?', heads: ['Now he runs', 'Piste control under new control'], draw(c) {
    slope(c, 0); put(c, 560, 800, 3.1, 0, () => { cast.groomer(c, .3, 0); }); c.save(); c.beginPath(); c.moveTo(405, 440); c.lineTo(425, 232); c.lineTo(695, 232); c.lineTo(715, 440); c.closePath(); c.clip(); her(c, { ...Skier.POSES.glide, gear: 0, mouth: 'open', hairUp: 10 }, 560, 800, 600); c.restore(); line(c, 'M480 436Q560 396 640 436', INK, 22); him(c, { ...Paparazzo.POSES.chase, skis: 0, scarfX: 60, heading: 0 }, 170, 985, 1.9, -1); for (const [x, y] of [[300, 960], [345, 925], [60, 950]]) oval(c, x, y, 30, 22, '#fff', 9); } },
  { id: 'art', cause: 'groomer', name: 'Ruined corduroy', hint: 'He had just finished that.', heads: ['Four hours of work. Four seconds.', 'Modern art, says local critic'], draw(c) {
    corduroy(c); line(c, 'M120 -20C520 80 80 240 420 320S880 380 640 540S180 620 420 760S700 800 660 900', '#9fb6e6', 62); line(c, 'M120 -20C520 80 80 240 420 320S880 380 640 540S180 620 420 760S700 800 660 900', '#f7fbff', 40); her(c, { ...Skier.POSES.brake, mouth: 'smile' }, 660, 905, 400);
    put(c, 200, 960, 2.2, 0, () => cast.person(c, { suit: '#ee1c36', suit2: '#ffe14d', pants: '#ee1c36', hat: 'tyrol', tash: 1, mouth: 'open', arms: [[-66, -206], [66, -206]], feet: [[-28, 0], [28, 0]] })); words(c, '#!%@!', 60, 440, 100, '#ffe14d'); put(c, 850, 236, .95, 0, () => cast.groomer(c, .1, 0)); } },

  { id: 'ice', cause: 'cannon', name: 'Ice sculpture', hint: 'Hold that pose. Permanently.', heads: ['Second prize. Robbed.', 'Do not lick the art'], draw(c, scene) {
    scene(); shape(c, 'M250 880H750L790 1010H210Z', '#d9975a', 14); her(c, { ...Skier.POSES.pose, gear: 0, mouth: 'oh', heading: 0 }, 500, 880, 690); c.globalAlpha = .62; shape(c, 'M300 170L470 110L690 150L730 420L705 880H295L262 520Z', '#9fe3ff', 14); c.globalAlpha = 1; line(c, 'M300 170L470 110L690 150L730 420L705 880H295L262 520Z', INK, 13); flat(c, 'M330 200L420 168L360 520L318 500Z', '#ffffffaa'); flat(c, 'M640 190L668 194L690 420L664 640Z', '#ffffff88'); for (const [x, h] of [[330, 70], [420, 110], [560, 60], [660, 95]]) shape(c, `M${x - 18} 880L${x} ${880 + h}L${x + 18} 880Z`, '#c9f0ff', 8);
    put(c, 800, 640, 1.25, 8, () => { shape(c, 'M-34 40L-52 130L-20 112L0 138L20 112L52 130L34 40Z', '#3456d8', 9); let d = ''; for (let i = 0; i < 24; i++) { const r = i % 2 ? 62 : 76, a = i * Math.PI / 12; d += `${i ? 'L' : 'M'}${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`; } shape(c, d + 'Z', '#5b82ff', 10); oval(c, 0, 0, 46, 46, '#fff', 0); c.textAlign = 'center'; words(c, '2nd', 0, 17, 46, '#ffe14d'); c.textAlign = 'left'; }); put(c, 125, 960, 1.9, 0, () => cast.person(c, { suit: '#7a35e0', suit2: '#ffe14d', hat: 'beanie', hatC: '#ff3fa4', mouth: 'open', arms: [[-50, -90], [66, -176]] })); } },
  { id: 'globe', cause: 'cannon', name: 'Souvenir', hint: 'Shake well.', heads: ['Shake well before crashing', 'Gift shop exclusive, 49.90'], draw(c) {
    c.fillStyle = '#ff9ac4'; c.fillRect(0, 0, 1000, 1000); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) oval(c, 90 + x * 180 + (y % 2) * 90, 90 + y * 170, 14, 14, '#ffc2dc', 0); flat(c, 'M0 840H1000V1000H0Z', '#b35b2e'); c.save(); c.beginPath(); c.arc(500, 440, 350, 0, 7); c.fillStyle = '#8fd4ff'; c.fill(); c.clip(); flat(c, 'M100 620Q500 540 900 640V900H100Z', '#fff');
    for (const [x, k] of [[260, 1.7], [760, 2.1]]) put(c, x, 660, k, 0, () => { flat(c, 'M-7 0h14v-16h-14z', '#7a3b2e'); shape(c, 'M0 -112L30 -62H18L40 -12H-40L-18 -62H-30Z', '#17a08c', 8); flat(c, 'M0 -112L17 -84Q0 -72 -17 -84Z', '#fff'); }); her(c, { ...Skier.POSES.jump, mouth: 'oh', hairUp: 74 }, 505, 725, 480); for (let i = 0; i < 46; i++) oval(c, 170 + (i * 157) % 670, 110 + (i * i * 37 + i * 61) % 640, 7 + i % 6, 7 + i % 6, '#fff', 0); c.restore();
    oval(c, 500, 440, 350, 350, null, 20); c.globalAlpha = .7; line(c, 'M232 330C262 240 330 180 410 156', '#fff', 30); c.globalAlpha = 1; shape(c, 'M270 730H730L790 900H210Z', '#ee1c36', 16); shape(c, 'M330 780H670V864H330Z', '#ffe14d', 9); c.textAlign = 'center'; words(c, 'GREETINGS', 500, 842, 54, '#fff', undefined, 310); c.textAlign = 'left'; } },
  { id: 'valley', cause: 'cannon', name: 'Next valley', hint: 'Further than planned.', heads: ['Wrong valley, great landing', 'The cows have questions'], draw(c) {
    c.fillStyle = '#8fd4ff'; c.fillRect(0, 0, 1000, 1000); shape(c, 'M-40 460L200 190L380 420L560 230L780 460L1040 300V700H-40Z', '#b9d4f7', 11); flat(c, 'M200 190L268 278L200 300L142 256ZM560 230L632 306L556 322L500 296Z', '#fff'); shape(c, 'M-40 660Q400 560 1040 640V1040H-40Z', '#7ccf6a', 13); shape(c, 'M560 780V470L720 350L890 470V780Z', '#b5512f', 15); shape(c, 'M530 480L720 326L920 480L894 512L720 380L556 512Z', '#5b3522', 13);
    let d = ''; for (let i = 0; i < 22; i++) { const r = i % 2 ? 78 : 112, a = i * Math.PI / 11; d += `${i ? 'L' : 'M'}${(724 + r * Math.sin(a)).toFixed(0)} ${(620 - r * Math.cos(a)).toFixed(0)}`; } shape(c, d + 'Z', '#2b1410', 9); c.save(); c.beginPath(); c.rect(560, 420, 330, 330); c.clip(); her(c, { ...Skier.POSES.crash, gear: 0, puff: 0, hairUp: 40 }, 724, 730, 300); c.restore();
    put(c, 260, 900, 1.5, 0, () => { for (const x of [-90, -50, 60, 100]) limb(c, [[x, -90], [x, -8]], '#fff', 22, 14); shape(c, 'M-130 -180C-150 -80 -100 -70 0 -70C110 -70 150 -90 130 -180Q0 -210 -130 -180Z', '#fff', 11); flat(c, 'M-100 -178C-110 -120 -60 -110 -40 -140C-30 -170 -60 -186 -100 -178ZM40 -186C30 -130 90 -120 110 -150C120 -176 80 -188 40 -186Z', INK); put(c, 140, -200, 1, 8, () => { for (const s of [-1, 1]) { shape(c, `M${s * 34} -20C${s * 60} -36 ${s * 76} -20 ${s * 70} -6C${s * 56} 2 ${s * 40} -4 ${s * 32} -8Z`, '#fff', 8); shape(c, `M${s * 22} -36Q${s * 26} -62 ${s * 42} -64Q${s * 40} -44 ${s * 34} -32Z`, '#e8d6a8', 7); } shape(c, 'M-36 -20C-34 -50 34 -50 36 -20C38 20 34 60 0 60C-34 60 -38 20 -36 -20Z', '#fff', 10); shape(c, 'M-34 34C-34 14 34 14 34 34C38 62 20 70 0 70C-20 70 -38 62 -34 34Z', '#ffb3b8', 8); for (const s of [-1, 1]) { oval(c, s * 15, -8, 9, 11, '#fff', 5); oval(c, s * 17, -8, 4, 5, INK, 0); oval(c, s * 13, 42, 5, 6, INK, 0); } }); });
    put(c, 480, 960, 1, -4, () => { line(c, 'M0 20V-90', INK, 30); line(c, 'M0 20V-90', '#a8683a', 14); shape(c, 'M-170 -190H130L180 -145L130 -100H-170Z', '#ffe14d', 11); words(c, 'SKI RESORT 14 KM', -152, -126, 50, '#fff', undefined, 280); }); } },

  { id: 'ufo', cause: 'any', hint: 'Look up. Rarely.', name: 'Close encounter', rare: 1, heads: ['Out of this world exclusive!', 'She finally lost him'], draw(c, scene) {
    scene(); c.globalAlpha = .66; c.fillStyle = '#140f45'; c.fillRect(0, 0, 1000, 1000); c.globalAlpha = 1; for (let i = 0; i < 40; i++) oval(c, (i * 397) % 1000, (i * i * 53 + i * 91) % 540, 2 + i % 4, 2 + i % 4, '#fff', 0);
    c.globalAlpha = .5; flat(c, 'M360 190H640L860 960H140Z', '#c8ffb0'); c.globalAlpha = .45; flat(c, 'M430 190H570L700 960H300Z', '#f4ffd9'); c.globalAlpha = 1; oval(c, 500, 950, 330, 34, '#e9ffd0', 0);
    her(c, { ...Skier.POSES.trick, mouth: 'oh', hairUp: 88 }, 490, 850, 500, -9); ufo(c, 500, 175); him(c, { ...Paparazzo.POSES.pants, bare: 0, hip: 26, hatUp: 60, camY: -34, mouth: 'open' }, 865, 985, 1.7, -1); } },
  { id: 'falsestart', cause: 'tutorial', frame: '#7fe9dc', name: 'Did not start', hint: 'Only in the tutorial. Be late.', heads: ['She didn\'t even make it to the start line', 'Race over before it began'], draw(c) {
    cave(c, { floor: 850, wall: '#2c6a8f', deep: '#153b58', glow: '#8fe0f0', ground: '#dff4ff' });
    c.fillStyle = '#8fd4ff'; c.fillRect(0, 0, 1000, 300); flat(c, 'M300 290H700L760 850H240Z', '#8fe0f0'); shape(c, 'M-30 270Q160 236 322 276L300 380L262 350L236 470L180 372L128 520L70 390L-30 450Z', '#fff', 13); shape(c, 'M1030 262Q850 232 678 276L706 390L742 352L772 480L830 370L880 500L940 384L1030 440Z', '#fff', 13);
    for (const x of [262, 738]) line(c, `M${x} 262V40`, INK, 34), line(c, `M${x} 262V40`, '#ee1c36', 17); shape(c, 'M236 26H764V136H236Z', '#ee1c36', 13); c.textAlign = 'center'; words(c, 'START', 500, 116, 96, '#fff'); c.textAlign = 'left';
    him(c, { ...Paparazzo.POSES.stand, head: 14, camY: -34, mouth: 'open', hatRot: 10 }, 118, 268, 1.12); put(c, 868, 266, .98, 0, () => cast.dog(c, { sit: 1, look: 22 }), -1);
    put(c, 795, 900, 1, 5, () => { line(c, 'M0 60V-250', INK, 34); line(c, 'M0 60V-250', '#a8683a', 17); shape(c, 'M-104 -330H104V-226H-104Z', '#ffe14d', 11); words(c, 'START', -80, -258, 54, '#fff'); shape(c, 'M0 -424L52 -352H20V-330H-20V-352H-52Z', '#ffe14d', 11); shape(c, 'M-96 -196H96V-112H-96Z', '#fff', 11); words(c, '8 m', -46, -136, 52, '#ee1c36'); });
    her(c, { ...Skier.POSES.crash, gear: 0, stars: 1, mouth: 'oh' }, 430, 930, 610); put(c, 205, 850, 1.3, -10, () => { shape(c, 'M-52 -52H52V52H-52Z', '#fff', 10); words(c, 'L', -22, 34, 92, '#ee1c36'); }); } },
  { id: 'superstar', cause: 'stars', bonus: 1, frame: '#ffd84a', name: 'Superstar', hint: 'Every single star on the course.', heads: ['A star is born. All forty of them.', 'He ran out of film. She did not stop.'], draw(c) {
    const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#22134f'); g.addColorStop(1, '#a13a9a'); c.fillStyle = g; c.fillRect(0, 0, 1000, 1000); c.globalAlpha = .28; for (const [x, a] of [[120, 24], [880, -24], [330, 9], [670, -9]]) put(c, x, 1000, 1, a, () => flat(c, 'M-22 0L-120 -1300H120L22 0Z', '#fff3b0')); c.globalAlpha = 1;
    flat(c, 'M0 800H1000V1000H0Z', '#e9e4ff'); shape(c, 'M372 780H628L860 1020H140Z', '#d8232f', 13); flat(c, 'M392 786H414L222 1000H186ZM608 786H586L778 1000H814Z', '#ffd84a');
    const star = (x, y, k, a, w = 9) => put(c, x, y, k, a, () => { shape(c, 'M0 -20L5.900 -7L20 -6L9 4L12.500 18L0 10.500L-12.500 18L-9 4L-20 -6L-5.900 -7Z', '#ffd21f', w / k + 1); flat(c, 'M0 -14L3 -5L-3 -3L-12 -4L-4.500 -6Z', '#fff2a8'); });
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, far = i % 2 ? 1 : .8; star(500 + Math.cos(a) * 440 * far, 420 + Math.sin(a) * 372 * far, i % 2 ? 1.75 : 1.25, i * 31); }
    him(c, { ...Paparazzo.POSES.pants, mouth: 'open', hatUp: 16, handLy: -96, handRy: -92 }, 170, 945, 1.75); put(c, 858, 930, 1.75, 0, () => cast.person(c, { ...cast.GANG[1], arms: [[-64, -186], [62, -180]], mouth: 'open' }));
    c.lineCap = 'butt'; line(c, 'M196 806C290 850 250 930 340 922S420 984 330 992H40', INK, 62); line(c, 'M196 806C290 850 250 930 340 922S420 984 330 992H40', '#4a3b34', 50); c.setLineDash([9, 9]); line(c, 'M196 806C290 850 250 930 340 922S420 984 330 992H40', '#fff', 42); c.setLineDash([]); line(c, 'M196 806C290 850 250 930 340 922S420 984 330 992H40', '#4a3b34', 28); c.setLineDash([26, 8]); line(c, 'M196 806C290 850 250 930 340 922S420 984 330 992H40', '#e2a75a', 20); c.setLineDash([]); c.lineCap = 'round';
    her(c, { ...Skier.POSES.pose, gear: 0, heading: 0, mouth: 'open', handLx: -72, handLy: -96, handRx: 70, handRy: -112 }, 500, 905, 690); star(302, 402, 3.2, -10); star(706, 354, 3.2, 12); } },
  { id: 'apresski', cause: 'beers', bonus: 1, frame: '#ffb52e', name: 'Apres ski bar', hint: 'Every beer, on a day with a bar.', heads: ['Last orders? Never heard of it', 'Same again for the whole mountain'], draw(c) {
    c.fillStyle = '#8a4b2c'; c.fillRect(0, 0, 1000, 1000); for (let y = 0; y < 720; y += 72) { line(c, `M0 ${y}H1000`, '#6b3720', 7); for (let x = (y / 72 % 2) * 170; x < 1000; x += 340) line(c, `M${x} ${y}v72`, '#6b3720', 5); }
    shape(c, 'M52 206H300V456H52Z', '#1f2a6b', 26); flat(c, 'M52 456V380L120 296L176 362L226 310L300 398V456Z', '#dfe9ff'); oval(c, 246, 256, 20, 20, '#fff2a8', 0); for (const [x, y] of [[90, 240], [150, 270], [190, 232], [110, 300]]) oval(c, x, y, 4, 4, '#fff', 0); line(c, 'M176 206V456M52 331H300', '#5b2f1a', 13);
    shape(c, 'M690 300H964V318H690ZM690 420H964V438H690Z', '#d9975a', 9); ['#2f8f5a', '#ee1c36', '#12c4c9', '#ffd21f', '#7a4fb0', '#ff7a1a', '#2f8f5a', '#ff3fa4', '#4b57c4', '#ffd21f'].forEach((f, i) => put(c, 720 + (i % 5) * 54, i < 5 ? 300 : 420, 1, 0, () => { shape(c, 'M-15 0V-46Q-15 -58 -6 -62V-86H6V-62Q15 -58 15 -46V0Z', f, 8); flat(c, 'M-15 -36H15V-16H-15Z', '#fff6e0'); }));
    shape(c, 'M150 36H850V166H150Z', '#2b1b5e', 15); c.textAlign = 'center'; c.save(); c.shadowColor = '#ff3fa4'; c.shadowBlur = 26; c.globalAlpha = 1; c.fillStyle = '#ff8ac4'; c.font = '92px "Lilita One",sans-serif'; c.fillText('APRES SKI BAR', 500, 133, 640); c.restore(); c.textAlign = 'left';
    for (let i = 0; i < 14; i++) { const x = 20 + i * 74, y = 196 + Math.sin(i / 13 * Math.PI) * 26; if (i < 13) line(c, `M${x} ${y}L${x + 74} ${196 + Math.sin((i + 1) / 13 * Math.PI) * 26}`, INK, 5); oval(c, x, y + 14, 12, 15, ['#ffe14d', '#ff3fa4', '#12c4c9', '#c6ff2e'][i % 4], 6); }
    const dude = (o, x, y, k, hand, flip = 1) => { put(c, x, y, k, 0, () => cast.person(c, o), flip); cast.mug(c, x + hand[0] * k * flip, y + hand[1] * k + 18 * k, k * .95, flip * 8); };
    dude({ ...cast.GANG[1], mouth: 'open', arms: [[-58, -80], [62, -176]] }, 305, 880, 1.85, [62, -176]); dude({ suit: '#12c4c9', suit2: '#ff7a1a', hat: 'beanie', hatC: '#ee1c36', tash: 1, mouth: 'open', arms: [[-58, -80], [58, -186]] }, 705, 880, 1.85, [58, -186], -1);
    dude({ ...cast.GANG[0], mouth: 'open', arms: [[-60, -78], [58, -196]] }, 95, 960, 2.1, [58, -196]); dude({ ...cast.GANG[2], mouth: 'open', arms: [[-60, -78], [58, -190]] }, 905, 960, 2.1, [58, -190], -1);
    her(c, { ...Skier.POSES.pose, gear: 0, mouth: 'open', heading: 0, handLx: -40, handLy: -8, handRx: 66, handRy: -106 }, 510, 985, 680); cast.mug(c, 696, 442, 3.1, 8);
    shape(c, 'M-20 846H1020V1020H-20Z', '#b5673a', 14); shape(c, 'M-20 832H1020V876H-20Z', '#e2a75a', 12); for (const x of [150, 430, 720]) line(c, `M${x} 890V1000`, '#8a4b2c', 9); for (const [x, k] of [[60, 1.7], [250, 1.5], [345, 1.9], [640, 1.6], [770, 1.9], [955, 1.6]]) cast.mug(c, x, 850, k, (x * 7) % 9 - 4);
    for (let i = 0; i < 12; i++) oval(c, 560 + (i * 67) % 230, 210 + (i * 41) % 150, 5 + i % 3 * 2, 5 + i % 3 * 2, '#fff', 4); } },
  { id: 'chic', cause: 'togo', bonus: 1, name: 'Apres chic', hint: 'Leave the bar with half the beers.', heads: ['One for the road. And one for the lift.', 'This season: steel, foam, no regrets'], draw(c) {
    const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#3fb4e8'); g.addColorStop(1, '#ffe3f0'); c.fillStyle = g; c.fillRect(0, 0, 1000, 1000); shape(c, 'M-20 700L150 400L250 520L420 330L590 560L760 380L1020 690V760H-20Z', '#7f8fd6', 12); flat(c, 'M150 400L204 465L168 492L140 462L92 502ZM420 330L486 420L440 458L404 424L352 462L330 432ZM760 380L836 464L790 492L752 462L690 480L684 456Z', '#fff');
    flat(c, 'M0 700Q240 640 500 690T1000 670V1000H0Z', '#fff'); flat(c, 'M0 820Q300 770 620 830T1000 810V1000H0Z', '#dfe3ff');
    c.textAlign = 'center'; c.lineJoin = 'round'; c.font = '172px "Lilita One",sans-serif'; c.lineWidth = 26; c.strokeStyle = INK; c.strokeText('APRES CHIC', 500, 170, 930); words(c, 'APRES CHIC', 500, 170, 172, '#ff5fa2', undefined, 930); c.textAlign = 'left';
    her(c, { ...Skier.POSES.pose, gear: 0, heading: 0, mouth: 'smile', handLx: -40, handLy: -8, handRx: 60, handRy: -110 }, 330, 975, 700);
    for (const x of [550, 690]) line(c, `M${x} 880L${x + (x < 600 ? -14 : 14)} 1010`, INK, 42), line(c, `M${x} 880L${x + (x < 600 ? -14 : 14)} 1010`, '#a8683a', 24); shape(c, 'M500 858H740L752 896H488Z', '#d9975a', 13); line(c, 'M520 874H720', '#a8683a', 5);
    put(c, 612, 858, 1, 0, () => { // the flask: steel, with a narrow neck and a handle
      line(c, 'M50 -178H104V-52H50', INK, 38); line(c, 'M50 -178H104V-52H50', '#33415e', 20);
      shape(c, 'M-34 -302H34V-250H-34Z', '#eef2fa', 12); for (const y of [-288, -272]) line(c, `M-32 ${y}H32`, '#8b95ad', 6);
      shape(c, 'M-34 -254H34C36 -236 62 -230 62 -204V-6Q62 0 54 0H-54Q-62 0 -62 -6V-204C-62 -230 -36 -236 -34 -254Z', '#c3ccdd', 13); flat(c, 'M-55 -198H55V-30H-55Z', '#d8232f'); line(c, 'M-58 -198H58M-58 -30H58', INK, 7);
      flat(c, 'M-55 -128H55V-112H-55ZM-55 -104H55V-96H-55Z', '#ffe14d'); flat(c, 'M-42 -190H-24V-38H-42Z', '#ffffff66'); flat(c, 'M34 -194H55V-34H34Z', '#1c123522');
    });
    line(c, 'M604 436C618 450 612 490 612 556', INK, 40); line(c, 'M604 436C618 450 612 490 612 556', '#ffb52e', 26); line(c, 'M610 466V540', '#ffe08a', 7); shape(c, 'M572 566C562 544 586 534 598 546C606 532 626 536 630 546C648 538 662 556 650 570C656 596 634 600 632 580C620 588 600 586 590 578C586 588 576 584 572 566Z', '#fff', 9);
    put(c, 500, 392, 3.2, 112, () => cast.mug(c, 0, 0, 1), -1); put(c, 876, 915, 1.05, 0, () => cast.dog(c, { sit: 1, look: -14 }), -1); } },
  { id: 'podium', cause: 'finish', name: 'On the podium', hint: 'Reach the finish. Really.', heads: ['First, last and only finisher', 'Gold! And a lifetime supply of cheese'], draw(c, scene) {
    scene(); for (let i = 0; i < 60; i++) put(c, (i * 173) % 1000, (i * i * 29 + i * 47) % 620, 1, i * 37, () => { c.fillStyle = ['#ff3fa4', '#12c4c9', '#c6ff2e', '#ffe14d', '#7a35e0'][i % 5]; c.fillRect(-10, -5, 20, 10); });
    shape(c, 'M60 790H360V1020H60Z', '#c5cbe0', 13); shape(c, 'M640 830H940V1020H640Z', '#d9975a', 13); shape(c, 'M345 690H655V1020H345Z', '#ffd23c', 14); words(c, '1', 462, 880, 160, '#fff'); words(c, '2', 172, 940, 120, '#fff'); words(c, '3', 756, 965, 110, '#fff');
    put(c, 210, 792, 1.7, 0, () => cast.dog(c, { sit: 1 })); him(c, { ...Paparazzo.POSES.pants, mouth: 'open', hatUp: 6, handLy: -40, handRy: -40, handLx: -40, handRx: 40 }, 790, 832, 1.9); her(c, { ...Skier.POSES.pose, gear: 0, mouth: 'open', heading: 0, handRx: 58, handRy: -120 }, 490, 705, 560);
    put(c, 603, 105, 1.25, 8, () => { line(c, 'M0 70V104', INK, 26); line(c, 'M0 70V104', '#ffcf3f', 13); line(c, 'M-46 0C-90 -4 -84 52 -34 46M46 0C90 -4 84 52 34 46', INK, 24); line(c, 'M-46 0C-90 -4 -84 52 -34 46M46 0C90 -4 84 52 34 46', '#ffcf3f', 11); shape(c, 'M-50 -28H50C52 40 30 72 0 74C-30 72 -52 40 -50 -28Z', '#ffcf3f', 11); shape(c, 'M-36 102H36V122H-36Z', '#b97a12', 9); flat(c, 'M-34 -14H-18C-18 20 -10 40 0 54C-22 46 -34 20 -34 -14Z', '#fff2a8'); }); } },
  { id: 'corrupt', cause: 'any', rare: 1, name: 'Photo.bmp', hint: 'Have you tried turning it off?', heads: ['Please insert disk 2 of 7', 'It worked on his computer'], draw(c, scene) {
    scene(); her(c, { ...Skier.POSES.pose }, 480, 960, 820); const k = c.canvas.width / 1000; for (let i = 0; i < 15; i++) { const y = 60 + (i * 137) % 880, h = 18 + (i * 53) % 54, dx = ((i * 97) % 260) - 130; c.drawImage(c.canvas, 0, y * k, 1000 * k, h * k, dx, y, 1000, h); } c.globalAlpha = .8; for (let i = 0; i < 26; i++) { c.fillStyle = ['#00ffcc', '#ff00c8', '#c6ff2e', '#0033ff', '#000'][i % 5]; c.fillRect((i * 211) % 960, (i * i * 71) % 940, 40 + (i * 37) % 130, 14 + (i * 13) % 26); } c.globalAlpha = 1;
    const box = (x, y, w, h, t, a, b) => { c.fillStyle = INK; c.fillRect(x - 6, y - 6, w + 12, h + 12); c.fillStyle = '#c9c9d6'; c.fillRect(x, y, w, h); c.fillStyle = '#fff'; c.fillRect(x, y, w, 7); c.fillRect(x, y, 7, h); c.fillStyle = '#6a3fd0'; c.fillRect(x + 12, y + 14, w - 24, 52); c.fillStyle = '#fff'; c.font = '800 32px Nunito,sans-serif'; c.fillText(t, x + 26, y + 51); c.fillStyle = INK; c.font = '800 34px Nunito,sans-serif'; c.fillText(a, x + 150, y + 130); c.fillText(b, x + 150, y + 176); oval(c, x + 78, y + 142, 42, 42, '#ee1c36', 8); line(c, `M${x + 62} ${y + 126}l32 32m0 -32l-32 32`, '#fff', 12); };
    box(90, 150, 640, 230, 'photo.bmp', 'This picture has fallen', 'and cannot get up.'); box(210, 470, 700, 330, 'photo.bmp', 'Not enough memory to', 'show this much blonde.'); c.fillStyle = '#e4e4ee'; c.fillRect(330, 700, 200, 66); c.fillRect(590, 700, 200, 66); c.lineWidth = 7; c.strokeStyle = INK; c.strokeRect(330, 700, 200, 66); c.strokeRect(590, 700, 200, 66); c.fillStyle = INK; c.font = '800 34px Nunito,sans-serif'; c.fillText('OK', 404, 745); c.fillText('Also OK', 626, 745); } },
  { id: 'boyband', cause: 'any', rare: 1, name: 'The Flash Boys', hint: 'Matching white suits. Four of them.', heads: ['Number one in eleven ski resorts', 'Their hit: Quit Playing Cards With My Skis'], draw(c) {
    const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#2743c9'); g.addColorStop(1, '#a9e6ff'); c.fillStyle = g; c.fillRect(0, 0, 1000, 1000); c.globalAlpha = .45; for (const x of [120, 370, 620, 870]) flat(c, `M${x} -20L${x - 190} 1000H${x + 190}Z`, '#fff'); c.globalAlpha = 1; flat(c, 'M0 850Q500 790 1000 850V1000H0Z', '#dff4ff');
    [[118, 2.25, -4], [300, 2.3, 5], [705, 2.3, -5], [885, 2.25, 4]].forEach(([x, k, a], i) => put(c, x, 880, k, a, () => cast.person(c, { suit: '#ffffff', suit2: '#dfe9ff', pants: '#ffffff', glove: '#f0b48c', skin: '#f0b48c', boot: '#c5cbe0', hair: ['#4a2c2a', '#e8c04a', '#4a2c2a', '#b4442a'][i], tash: 1, mullet: i % 2, shades: i === 2 ? '#7a35e0' : '', hat: i === 3 ? 'band' : '', hatC: '#dfe9ff', mouth: i % 2 ? 'grin' : 'flat', head: a, arms: [[[-18, -128], [62, -88]], [[-60, -90], [20, -126]], [[-22, -122], [66, -176]], [[-60, -88], [22, -122]]][i] })));
    her(c, { ...Skier.POSES.pose, gear: 0, heading: 0, mouth: 'open', handRx: 70, handRy: -92 }, 500, 965, 660); c.textAlign = 'center'; words(c, 'THE FLASH BOYS', 500, 165, 118, '#fff', undefined, 900); c.textAlign = 'left'; } },
  { id: 'party', cause: 'all', rare: 1, name: 'Class of 95', hint: 'Find all the others first.', heads: ['Everyone made it. Even him.', 'That is a wrap. See you tomorrow!'], draw(c) {
    party(c); put(c, 800, 560, .74, 0, () => troll(c)); put(c, 190, 480, .62, 6, () => moose(c)); put(c, 60, 730, 1.15, 0, () => skeleton(c, { hat: '#ee1c36', arms: [[-60, -200], [96, -340]] })); put(c, 415, 690, 1.5, 0, () => cast.person(c, { suit: '#ee1c36', suit2: '#ffe14d', hat: 'tyrol', tash: 1, mouth: 'open', arms: [[-60, -190], [60, -96]] })); put(c, 580, 690, 1.5, 0, () => cast.person(c, { ...cast.GANG[0], arms: [[-60, -96], [60, -194]] }));
    put(c, 250, 820, 1.55, 0, () => cast.tuba(c)); put(c, 935, 830, 1.6, 0, () => cast.person(c, { ...cast.TOURISTS[0], arms: [[-64, -190], [50, -90]], mouth: 'grin' })); put(c, 700, 820, 1.55, 0, () => cast.person(c, { ...cast.GANG[2], arms: [[-62, -186], [62, -150]] })); him(c, { ...Paparazzo.POSES.gotcha }, 815, 960, 1.9); nisse(c, 130, 965, 1.2, 0); nisse(c, 335, 985, 1.05, 3); put(c, 655, 985, 1.35, 0, () => cast.dog(c, { sit: 1 })); her(c, { ...Skier.POSES.trick, gear: 0, hip: 100, footLx: -10, footLy: 0, footRx: 10, footRy: -16, hairUp: 52, mouth: 'open' }, 480, 960, 610); bat(c, 420, 210, .7, { hang: 0 }); bat(c, 640, 250, .55, { hang: 0 }); put(c, 875, 130, .5, 0, () => ufo(c, 0, 0)); } }
];
export const byId = Object.fromEntries(ENDINGS.map(e => [e.id, e]));
export const TOTAL = ENDINGS.length;

// Which photo does a run give? One, and only one the run has qualified for:
// what stopped her decides the ordinary ones, what she achieved adds more, and now and then luck adds a rare one.
export const FEATS = ['chic', 'podium', 'apresski', 'superstar']; // photos that take skill, the finest last
const isLuck = e => e.cause === 'any', LUCKY = ENDINGS.filter(isLuck), OTHERS = ENDINGS.filter(e => !isLuck(e) && e.id !== 'party');

// Luck grows with the album: none with an empty one, certain when only the lucky ones are left. Once she has them all they are just rare.
export const luck = (album = {}) => LUCKY.every(e => album[e.id]) ? 1 / 40 : (OTHERS.filter(e => album[e.id]).length / OTHERS.length) ** 3;

export function qualified(s, album = {}, rand = Math.random) {
  const cause = s.by === 'gap' ? 'gap' : s.felled || 'slope', c = s.course || {}, all = k => c[k] > 0 && s[k] === c[k];
  let list = ENDINGS.filter(e => e.cause === cause && !e.rare); if (!list.length) list = ENDINGS.filter(e => e.cause === 'slope');
  if (c.beers && s.beers >= c.beers / 2) list.push(byId.chic);
  if (s.finished) list.push(byId.podium);
  if (all('beers')) list.push(byId.apresski);
  if (all('stars')) list.push(byId.superstar);
  if (rand() < luck(album)) { const left = LUCKY.filter(e => !album[e.id]), from = left.length ? left : LUCKY; list.push(from[Math.floor(rand() * from.length)]); }
  if (!album.party && ENDINGS.every(e => e.id === 'party' || album[e.id])) list.push(byId.party); // the very last one
  return list;
}

// Never one she already has if there is a new one. Of several new ones: the finest feat, or else the most common.
// With nothing new, the finest feat again, or else any of the others but the last one she got.
export function pick(s, album = {}, last = '', rand = Math.random) {
  const list = qualified(s, album, rand), fresh = list.filter(e => !album[e.id]);
  const feat = (fresh.length ? fresh : list).filter(e => FEATS.includes(e.id)).sort((a, b) => FEATS.indexOf(b.id) - FEATS.indexOf(a.id))[0];
  if (feat) return feat;
  if (fresh.length) { const common = fresh.filter(e => !isLuck(e)), pool = common.length ? common : fresh; return pool.find(e => e.id === 'plain') || pool[Math.floor(rand() * pool.length)]; }
  const pool = list.length > 1 ? list.filter(e => e.id !== last) : list; return pool[Math.floor(rand() * pool.length)];
}
