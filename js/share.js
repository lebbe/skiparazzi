import { beat, dare, markOf } from './flags.js';
import { drawScene } from './scene.js';
import { metres } from './sim.js';
import { dayNumber, courseNo } from './daily.js';
import { mug } from './cast.js';
import { flat } from './art.js';
import { tell } from './who.js';
import { HOME } from './move.js';

const onSite = /(^|\.)(blurt\.trade|github\.io)$/.test(location.hostname); // elsewhere, links point to HOME
export const siteURL = () => onSite ? location.origin + location.pathname : HOME;
export const christmasURL = () => siteURL().replace(/[^/]*$/, '') + 'christmas/';
export const niceURL = () => siteURL().replace(/^https:\/\/|\/$/g, '');
const num = n => Math.floor(n).toLocaleString('en-US');

export function headline(s) {
  const m = num(metres(s)), last = s.lastMode, list = s.finished
    ? ['Finished first. Then got finished.', 'Crossed the line, crossed the press', 'Winner! No further questions!']
    : s.snowed ? ['Snow woman spotted!', 'She gave us the cold shoulder', 'There\'s snow escape!']
    : last === 'crash' || last === 'fall' ? ['Ice queen meets ice', `Down and out at ${m} m`, 'Face plant exclusive!']
      : last === 'air' ? ['Caught in mid-air!', 'Fly girl finally framed', 'High society!']
        : s.by === 'flash' ? ['Smile! Oh, too late.', `Snapped at ${m} m!`, 'The camera loves her', 'Ambush in the pines!'] : [`Caught after ${m} m!`, 'No comment!', 'Bikini blonde in piste panic'];
  return list[s.tick % list.length];
}

const localDate = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
// What is written on the frame. This is also what the album remembers.
export function details(s, day, tries, ending) {
  return { day, tries, ...markOf(s), m: metres(s), stars: s.stars, of: s.course.stars, beers: s.beers, ofBeers: s.course.beers, theme: s.course.theme, on: localDate(),
    head: ending.heads ? ending.heads[s.tick % ending.heads.length] : headline(s) };
}

// The square picture itself, at any size
export function snap(s, ending, A, on) { // on: the date in the corner, or null for the bare scene
  const shot = document.createElement('canvas'); shot.width = shot.height = A; const q = shot.getContext('2d'), scale = A / 150;
  const mode = s.mode; s.mode = s.lastMode === 'fall' ? 'crash' : s.lastMode; // the pose she had when the shutter went
  const scene = noHer => drawScene(q, s, { x: s.x, y: s.y - s.z, scale, cx: A / 2, cy: A * .8, w: A, h: A }, { photo: true, noHer, pose: s.mode === 'crash' ? {} : { mouth: 'oh' } });
  if (ending.draw) { q.save(); q.lineCap = q.lineJoin = 'round'; q.scale(A / 1000, A / 1000); ending.draw(q, () => { q.save(); q.setTransform(1, 0, 0, 1, 0, 0); scene(true); q.restore(); }); q.restore(); } else scene(false);
  s.mode = mode; if (on !== null) develop(q, A, on); return shot;
}
// What the camera adds: dark corners, and the date
function develop(q, A, on) {
  const g = q.createRadialGradient(A / 2, A * .5, A * .3, A / 2, A * .5, A * .78); g.addColorStop(0, 'rgba(255,250,220,.16)'); g.addColorStop(1, 'rgba(28,18,53,.42)'); q.fillStyle = g; q.fillRect(0, 0, A, A);
  if (on) { // nobody ever set the clock on his camera
    q.font = `700 ${A * .042}px "Courier New",monospace`; q.textAlign = 'right'; q.textBaseline = 'alphabetic'; q.shadowColor = '#ff3b00'; q.shadowBlur = A * .012; q.fillStyle = '#ffb030'; q.fillText(`'95 ${on.slice(5).replace('-', ' ')}`, A * .965, A * .965); q.shadowBlur = 0;
  }
}

// The Polaroid, ready to share
export async function polaroid(s, info, ending) {
  await fonts(); const { W, H, B } = SIZE, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), top = document.createElement('canvas'); top.width = W; top.height = H;
  x.drawImage(print(x, top.getContext('2d'), s, info, ending), B, B); x.drawImage(top, 0, 0); return c;
}
export const SIZE = { W: 1080, H: 1330, B: 54, A: 972 };
// The canvas needs the fonts at hand. A font that failed once (a tunnel, a lift) is never tried again by the browser, so ask for a fresh copy.
const FONTS = [['Permanent Marker', 'permanent-marker', '400'], ['Lilita One', 'lilita-one', '400'], ['Nunito', 'nunito-800', '800']], got = new Set();
async function font([name, file, weight]) {
  if (got.has(name)) return;
  try { if ((await document.fonts.load(`${weight} 40px "${name}"`)).length) { got.add(name); return; } } catch { /* the first try failed */ }
  for (const wait of [0, 500, 1500]) {
    await new Promise(r => setTimeout(r, wait));
    try { const f = new FontFace(name, `url(${new URL(`../fonts/${file}.woff2?${Date.now()}`, import.meta.url)})`, { weight }); await f.load(); document.fonts.add(f); got.add(name); return; } catch { /* once more */ }
  }
}
export const fonts = () => Promise.race([Promise.all(FONTS.map(font)), new Promise(r => setTimeout(r, 6000))]); // no photo waits forever
// The frame and its texts on x, what lies over the photo on top. Returns the photo that goes between them.
export function print(x, top, s, info, ending) {
  const { W, H, B, A } = SIZE;
  x.fillStyle = ending.frame || (ending.rare ? '#ffd84a' : '#fffdf8'); x.fillRect(0, 0, W, H);
  top.save(); top.translate(B, B); develop(top, A, info.on); top.restore(); top.strokeStyle = 'rgba(28,18,53,.25)'; top.lineWidth = 2; top.strokeRect(B, B, A, A);
  const fit = (t, size, font, max) => { do x.font = `${size}px ${font}`; while (x.measureText(t).width > max && (size -= 2) > 20); };
  x.textBaseline = 'alphabetic'; x.fillStyle = '#1c1235'; const head = tell(info.head); fit(head, 66, '"Permanent Marker","Lilita One",sans-serif', A); x.fillText(head, B, B + A + 84);
  if (info.day) { const line = `${courseNo(info.day) && `${courseNo(info.day).trim()}   `}${num(info.score)} pts   ${num(info.m)} m   ${info.tries ? `try ${info.tries}` : 'warm-up'}`; const took = info.tries ? loot(x, info, W - B, B + A + 152) : 0; x.fillStyle = '#5a4d78'; fit(line, 44, '"Permanent Marker","Lilita One",sans-serif', A - took - 10); x.fillText(line, B, B + A + 152); }
  x.fillStyle = '#ee1c36'; x.font = '800 40px Nunito,sans-serif'; x.fillText(niceURL(), B, H - 48);
  x.textAlign = 'right'; x.fillStyle = '#1c1235'; x.font = '44px "Lilita One",sans-serif'; x.fillText('Skiparazzi', W - B, H - 46);
  return snap(s, ending, A, null);
}

const STAR = 'M0 -20L5.900 -7L20 -6L9 4L12.500 18L0 10.500L-12.500 18L-9 4L-20 -6L-5.900 -7Z';
// "31/40" and a star, and the same for beers on days with a bar. Drawn right-aligned; returns the width it took.
function loot(x, i, right, y) {
  let at = right; x.save(); x.font = '42px "Permanent Marker","Lilita One",sans-serif'; x.lineCap = x.lineJoin = 'round';
  for (const [n, of, pic] of [[i.beers, i.ofBeers, () => mug(x, at - 24, y + 3, .95)], [i.stars, i.of, () => { x.save(); x.translate(at - 21, y - 15); x.lineWidth = 7; x.strokeStyle = '#1c1235'; x.stroke(new Path2D(STAR)); flat(x, STAR, '#ffd21f'); x.restore(); }]]) if (of) { pic(); at -= 52; x.textAlign = 'right'; x.fillStyle = '#1c1235'; x.fillText(`${n}/${of}`, at, y); at -= x.measureText(`${n}/${of}`).width + 24; }
  x.restore(); return right - at;
}

export const link = (day, run) => siteURL() + beat(day, run); // run: { score, x, y }, so a friend can see how far it went
// Short on purpose: the headline and the rest are on the picture
export const text = i => i.tries === 0 ? 'I didn\'t even make it to the start line in Skiparazzi. Can you?' : i.day ? `${num(i.score)} points${i.of ? `, ${i.stars}/${i.of} ⭐` : ''}${i.ofBeers ? ` ${i.beers}/${i.ofBeers} 🍺` : ''} in Skiparazzi${courseNo(i.day)}. ${i.day === dayNumber() ? 'Can you beat me?' : 'Try today\'s course:'}` : 'Skiparazzi, a new mountain every day:';

// Some browsers can only pass on text. There the button says so, and holding the photo does the rest.
const files = (() => { try { return !!navigator.canShare?.({ files: [new File(['x'], 'x.jpg', { type: 'image/jpeg' })] }); } catch { return false; } })();
export const shareLabel = files ? 'Share photo' : navigator.share ? 'Share score' : 'Copy score';
export const holdTip = !files && matchMedia('(pointer:coarse)').matches;
export const challenge = () => dare(location.hash, dayNumber());

const toFile = c => new Promise(r => c.toBlob(r, 'image/jpeg', .92));
// Shows a finished Polaroid. Normally its address is a short blob: one. Browsers without file sharing (DuckDuckGo on Android)
// leave saving and sharing to a finger held on the photo. They cannot download blob: addresses, and seem to crash when a
// data: address is very long. So they get a data: address, with a picture small enough to keep it short.
const SHORT = 90000;
function small(c) {
  for (const w of [860, 720, 600]) { const q = document.createElement('canvas'); q.width = w; q.height = Math.round(w * c.height / c.width); const x = q.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, q.width, q.height);
    for (const k of [.86, .76, .66]) { const u = q.toDataURL('image/jpeg', k); if (u.length < SHORT || (w === 600 && k === .66)) return u; } }
}
export async function show(img, c) {
  c.blob = await toFile(c); if (img.src.startsWith('blob:')) URL.revokeObjectURL(img.src);
  img.src = holdTip ? small(c) : URL.createObjectURL(c.blob);
}

// Returns what happened: 'shared', 'copied', 'cancelled' or 'failed'
export async function share(canvas, message, url) {
  const words = `${message} ${url}`; canvas.blob ||= await toFile(canvas);
  if (navigator.share) {
    try {
      const blob = canvas.blob, file = blob && new File([blob], 'skiparazzi.jpg', { type: 'image/jpeg' }), data = { text: words };
      if (file && navigator.canShare?.({ files: [file], text: words })) data.files = [file];
      await navigator.share(data); return 'shared';
    } catch (e) { if (e.name === 'AbortError') return 'cancelled'; }
  }
  try { await navigator.clipboard.writeText(words); return 'copied'; } catch { return 'failed'; }
}
