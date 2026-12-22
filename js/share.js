import { drawScene } from './scene.js';
import { metres } from './sim.js';
import { dayNumber } from './daily.js';
import { nameOf } from './endings.js';

const HOME = 'https://skiparazzi.blurt.trade/';
const onSite = /(^|\.)(blurt\.trade|github\.io)$/.test(location.hostname); // elsewhere, links point to HOME
export const siteURL = () => onSite ? location.origin + location.pathname : HOME;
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

// The Polaroid: the very moment she was caught, drawn large
export async function polaroid(s, day, tries, ending) {
  await Promise.all([document.fonts.load('60px "Permanent Marker"'), document.fonts.load('40px "Lilita One"'), document.fonts.load('800 30px Nunito')]).catch(() => {});
  const W = 1080, H = 1330, B = 54, A = W - B * 2, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = ending?.rare ? '#ffd84a' : '#fffdf8'; x.fillRect(0, 0, W, H);
  const shot = document.createElement('canvas'); shot.width = shot.height = A; const q = shot.getContext('2d'), scale = A / 150;
  const mode = s.mode; s.mode = s.lastMode === 'fall' ? 'crash' : s.lastMode; // the pose she had when the shutter went
  const scene = noHer => drawScene(q, s, { x: s.x, y: s.y - s.z, scale, cx: A / 2, cy: A * .8, w: A, h: A }, { photo: true, noHer, pose: s.mode === 'crash' ? {} : { mouth: 'oh' } });
  if (ending) { q.save(); q.lineCap = q.lineJoin = 'round'; q.scale(A / 1000, A / 1000); ending.draw(q, () => { q.save(); q.setTransform(1, 0, 0, 1, 0, 0); scene(true); q.restore(); }); q.restore(); } else scene(false);
  s.mode = mode;
  const g = q.createRadialGradient(A / 2, A * .5, A * .3, A / 2, A * .5, A * .78); g.addColorStop(0, 'rgba(255,250,220,.16)'); g.addColorStop(1, 'rgba(28,18,53,.42)'); q.fillStyle = g; q.fillRect(0, 0, A, A);
  x.drawImage(shot, B, B); x.strokeStyle = 'rgba(28,18,53,.25)'; x.lineWidth = 2; x.strokeRect(B, B, A, A);
  const fit = (t, size, font, max) => { do x.font = `${size}px ${font}`; while (x.measureText(t).width > max && (size -= 2) > 20); };
  x.textBaseline = 'alphabetic'; x.fillStyle = '#1c1235'; const head = ending ? ending.heads[s.tick % ending.heads.length] : headline(s); fit(head, 66, '"Permanent Marker",cursive', A); x.fillText(head, B, B + A + 84);
  const line = `#${day}   ${num(s.score)} pts   ${num(metres(s))} m   try ${tries}`; x.fillStyle = '#5a4d78'; fit(line, 44, '"Permanent Marker",cursive', A); x.fillText(line, B, B + A + 152);
  x.fillStyle = '#ee1c36'; x.font = '800 40px Nunito,sans-serif'; x.fillText(niceURL(), B, H - 48);
  x.textAlign = 'right'; x.fillStyle = '#1c1235'; x.font = '44px "Lilita One",sans-serif'; x.fillText('Skiparazzi', W - B, H - 46);
  return c;
}

const ICON = ['⬜', '⭐', '💥'];
export const link = (day, score) => `${siteURL()}#beat-${Math.floor(score)}-day-${day}`;
export function text(s, day, tries, ending) {
  const done = Math.min(10, Math.ceil(s.y / 2000));
  return `Skiparazzi #${day}\n${num(s.score)} pts · ${num(metres(s))} m · try ${tries}\n${s.log.slice(0, done).map(i => ICON[i]).join('')}${s.finished ? '🏁' : ''}${s.by === 'gap' ? '🕳️' : '📷'}\nPhoto: ${nameOf(ending, s)}${ending?.rare ? ' (rare!)' : ''}\nBeat me:`;
}
export function challenge() { const m = location.hash.match(/^#beat-(\d{1,9})-day-(\d{1,6})$/); return m && +m[2] === dayNumber() ? +m[1] : 0; }

// Returns what happened: 'shared', 'copied', 'cancelled' or 'failed'
export async function share(canvas, message, url) {
  const words = `${message} ${url}`;
  if (navigator.share) {
    try {
      const blob = canvas.blob, file = blob && new File([blob], 'skiparazzi.png', { type: 'image/png' }), data = { text: words };
      if (file && navigator.canShare?.({ files: [file], text: words })) data.files = [file];
      await navigator.share(data); return 'shared';
    } catch (e) { if (e.name === 'AbortError') return 'cancelled'; }
  }
  try { await navigator.clipboard.writeText(words); return 'copied'; } catch { return 'failed'; }
}
