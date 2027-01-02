// The photo album: every picture there is, with the missing ones as question marks and a hint.
import { ENDINGS, TOTAL } from './endings.js';
import { create } from './sim.js';
import { snap, polaroid, show, share, shareLabel, holdTip, text, link, siteURL } from './share.js';
import { dayNumber, courseNo } from './daily.js';
import { layers, turn } from './leap.js';
import { howTo, RULES_OF_ALBUM } from './guide.js';
import { tell, setWho, other, onSwitch, portrait } from './who.js';

const $ = id => document.getElementById(id), num = n => n.toLocaleString('en-US');
let records = {}, album = {}, keep = () => {}, watcher, shown = null;
export const isOpen = () => !$('gallery').hidden;

// A small piece of mountain to restage the moment on, since the run itself is long gone
export function stage(ending, theme = 0) {
  const t = (x, y, s, look) => ({ kind: 'tree', x, y, s, r: 9, tall: 44, look }), s = create({ things: [t(-74, 940, .9, 1), t(62, 962, .95, 0), t(-46, 900, .8, 2)], ramps: [], gaps: [], lurkers: [], theme });
  Object.assign(s, { y: 1000, py: 1000, x: 0, steer: .35, sway: .3, time: 1.3, mode: 'caught', lastMode: 'ski', by: 'chaser', tick: 1 }); for (let y = 700; y <= 1000; y += 4) s.trail.push(Math.sin((1000 - y) / 90) * -40, y, 0, .3);
  if (ending.id === 'snow') { s.lastMode = 'crash'; s.snowed = true; s.hold = 1; }
  return s;
}
// The drawing is made anew each time. A caption that has been rewritten since the photo was taken gives way to one of the new ones.
const infoOf = e => { const i = { head: e.id === 'snow' ? 'Snow woman spotted!' : 'No comment!', ...album[e.id] }; if (e.heads && !e.heads.includes(i.head)) i.head = e.heads[(i.score || 0) % e.heads.length]; return i; };

function draw() {
  const wall = $('wall'); wall.textContent = ''; watcher?.disconnect();
  watcher = new IntersectionObserver(list => { for (const q of list) if (q.isIntersecting) { watcher.unobserve(q.target); paint(q.target); } }, { root: wall, rootMargin: '200px' });
  for (const e of ENDINGS) {
    const got = album[e.id], b = document.createElement('button'), pic = document.createElement(got ? 'canvas' : 'i'); b.className = `${got ? '' : 'no'}${e.rare ? ' rare' : ''}${got && got.seen === 0 ? ' new' : ''}`; if (e.frame) b.style.background = e.frame;
    if (got) { pic.width = pic.height = 1; pic.dataset.id = e.id; b.onclick = () => enlarge(e); watcher.observe(pic); } else { pic.textContent = '?'; b.onclick = () => unknown(e); }
    b.append(pic, tell(got ? e.name : e.hint)); if (!got) { const p = document.createElement('span'); p.className = 'pill'; p.textContent = 'How?'; b.append(p); } wall.append(b);
  }
  $('tally').textContent = `${Object.keys(album).length} of ${TOTAL}`;
}
function paint(cv) {
  const e = ENDINGS.find(q => q.id === cv.dataset.id), size = Math.min(360, Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1))), p = snap(stage(e, album[e.id].theme), e, size);
  cv.width = cv.height = size; cv.getContext('2d').drawImage(p, 0, 0);
}
// The box that explains: how to get one photo, or the rules for all of them
function explain(title, lines) { const h = $('howto'); h.firstElementChild.textContent = title; h.lastElementChild.replaceChildren(...lines.map(t => { const li = document.createElement('li'); li.textContent = t; return li; })); h.hidden = false; $('big').classList.add('asking'); }
function layer(photo, e) { // what the enlarged view holds: a photo, a question mark, or only text
  const b = $('big'); b.classList.remove('asking'); b.querySelector('img').hidden = !photo; b.querySelector('.unknown').hidden = photo || !e; b.querySelector('.tip').hidden = !photo || !holdTip; $('reshare').hidden = $('ask').hidden = !photo; $('howto').hidden = true; b.querySelector('p').textContent = ''; b.scrollTop = 0;
}
function unknown(e) { shown = here = null; $('cap').hidden = true; layer(false, e); explain(tell(e.hint), howTo(e, album, dayNumber(), records)); $('big').hidden = false; history.pushState({ photo: 1 }, ''); }
$('rules').onclick = () => { shown = here = null; $('cap').hidden = true; layer(false, null); explain('How the album works', RULES_OF_ALBUM); $('big').hidden = false; history.pushState({ photo: 1 }, ''); };
// ---- one photo at a time: swipe, the arrows or the arrow keys lead to the next one she has ----
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, img = $('big').querySelector('img'), leap = $('leap'), lc = leap.getContext('2d');
let here = null, sheets = new Map(), move = null, anim = 0, turnNo = 0, swiped = 0;
const owned = () => ENDINGS.filter(e => album[e.id]), beside = (e, d) => { const l = owned(); return l.length < 2 ? null : l[(l.indexOf(e) + d + l.length) % l.length]; };
const sheet = e => { if (!sheets.has(e.id)) sheets.set(e.id, layers(stage(e, album[e.id].theme), infoOf(e), e)); return sheets.get(e.id); };
function ready(e) { // have the neighbours at hand, and forget the others
  const near = [e, beside(e, 1), beside(e, -1)].filter(Boolean); for (const id of sheets.keys()) if (!near.some(q => q.id === id)) sheets.delete(id);
  near.forEach((q, i) => setTimeout(() => { if (here === e && !$('big').hidden) sheet(q); }, 60 + i * 60));
}
function caption(e) {
  const i = infoOf(e); here = e; album[e.id].seen = 1; keep(); layer(true, e); $('cap').hidden = false; $('prev').hidden = $('nextone').hidden = owned().length < 2; img.alt = `Polaroid: ${tell(e.name)}`;
  $('big').querySelector('p').textContent = i.day ? `${tell(e.name)}. ${courseNo(i.day) && `Course${courseNo(i.day)}, `}${num(i.score)} points` : tell(e.name);
  $('ask').onclick = () => { if ($('howto').hidden) explain('How to get it', howTo(e, album, dayNumber(), records)); else { $('howto').hidden = true; $('big').classList.remove('asking'); } };
}
async function develop(e) { // the real photo, the one to save and share
  const no = ++turnNo, i = infoOf(e); shown = null; const c = await polaroid(stage(e, i.theme), i, e); if (no !== turnNo) return false; c.words = text(i); c.url = i.tries && i.day === dayNumber() ? link(i.day, i) : siteURL(); shown = c;
  await show(img, c); await img.decode().catch(() => {}); return no === turnNo;
}
async function enlarge(e) { sheets.clear(); if (!await develop(e)) return; caption(e); $('big').hidden = false; history.pushState({ photo: 1 }, ''); ready(e); }

function render() { // the photo hangs where the img is; the canvas covers the whole screen, so she can step out of it
  const d = Math.min(2, devicePixelRatio || 1), o = leap.parentElement.getBoundingClientRect(), r = img.getBoundingClientRect(), w = Math.round(o.width * d), h = Math.round(o.height * d);
  if (leap.width !== w || leap.height !== h) { leap.width = w; leap.height = h; } const to = move.t < 0 ? -1 : 1, e = beside(move.from, to);
  turn(lc, sheet(move.from), e && move.t ? sheet(e) : null, Math.abs(move.t), to, { left: (r.left - o.left) * d, top: (r.top - o.top) * d, width: r.width * d }, Math.max(w, (r.width + 30) * d));
}
function lift() { // from img to canvas
  cancelAnimationFrame(anim); if (move) return; if (!$('howto').hidden) { $('howto').hidden = true; $('big').classList.remove('asking'); }
  move = { from: here, t: 0 }; render(); leap.hidden = false; img.style.visibility = 'hidden';
}
function drop() { cancelAnimationFrame(anim); move = null; leap.hidden = true; img.style.visibility = ''; }
function settle(to, ms) { // let it slide to where it is going: 1 next, -1 previous, 0 back again
  const a = move.t, t0 = performance.now(), e = to ? beside(move.from, to) : move.from, slow = !a; if (to) { turnNo++; shown = null; caption(e); }
  const go = now => {
    const q = calm || ms <= 0 ? 1 : Math.max(0, Math.min(1, (now - t0) / ms)); move.t = a + (to - a) * (slow ? q * q * (3 - 2 * q) : 1 - (1 - q) ** 3); render();
    if (q < 1) { anim = requestAnimationFrame(go); return; } move = { from: e, t: 0 }; const mine = move; render(); ready(e); (shown ? Promise.resolve(true) : develop(e)).then( // the real photo takes a moment to make, so not while she is in the air
      ok => { if (ok && move === mine && !drag?.on) drop(); });
  };
  anim = requestAnimationFrame(go);
}
function page(d) { if (!here || $('big').hidden || !beside(here, d) || drag?.on || move && move.t) return; lift(); settle(d, 750); }
$('prev').onclick = () => page(-1); $('nextone').onclick = () => page(1);
addEventListener('keydown', e => { if (!$('big').hidden && here && !e.repeat && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); page(e.key === 'ArrowLeft' ? -1 : 1); } });
let drag = null;
$('big').addEventListener('pointerdown', e => { if (drag || !here || e.button || e.target.closest('button,#howto') || !beside(here, 1) || move && move.t) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false, v: 0, last: e.clientX, time: e.timeStamp }; });
$('big').addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x;
  if (!drag.on) { if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return; drag.on = true; drag.x = e.clientX; drag.last = e.clientX; try { $('big').setPointerCapture(e.pointerId); } catch { /* already gone */ } lift(); return; }
  const dt = e.timeStamp - drag.time; if (dt > 0) drag.v = drag.v * .4 + (e.clientX - drag.last) / dt * .6; drag.last = e.clientX; drag.time = e.timeStamp;
  move.t = Math.max(-1, Math.min(1, -dx / leap.clientWidth * 1.25)) || 0; cancelAnimationFrame(anim); anim = requestAnimationFrame(render);
});
const let_go = (e, ok) => {
  if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (!d.on) return; swiped = performance.now(); const t = move.t, side = Math.sign(t), fast = -d.v * side; // px per ms, positive when it is on its way
  cancelAnimationFrame(anim); const to = ok && t && e.timeStamp - d.time < 120 && Math.abs(fast) > .3 ? (fast > 0 ? side : 0) : ok && Math.abs(t) > .4 ? side : 0; settle(to, 180 + 420 * Math.abs(to - t));
};
$('big').addEventListener('pointerup', e => let_go(e, true)); $('big').addEventListener('pointercancel', e => let_go(e, false));

export function open(a, save, stunts = {}) {
  records = stunts; album = a; keep = save; $('big').hidden = true; $('gallery').hidden = false; draw(); history.pushState({ album: 1 }, ''); }

// The phone's back button closes one layer at a time
// Him or her: the same photos, taken again
$('swap').onclick = () => setWho(other());
onSwitch(() => { portrait($('swap').firstElementChild, other()); if (!isOpen()) return; const y = $('wall').scrollTop; draw(); $('wall').scrollTop = y; });
addEventListener('popstate', () => { if (!$('big').hidden) { $('big').hidden = true; turnNo++; drag = null; drop(); sheets.clear(); if (here) $('wall').querySelector(`[data-id=${here.id}]`)?.parentElement.scrollIntoView({ block: 'nearest' }); here = null; draw2(); } else if (isOpen()) { $('gallery').hidden = true; for (const id in album) album[id].seen = 1; keep(); } });
const draw2 = () => document.querySelectorAll('#wall .new').forEach(b => { if (album[b.firstChild.dataset.id]?.seen) b.classList.remove('new'); });
$('close').onclick = $('back').onclick = () => history.back();
$('big').onclick = e => { if (e.target === $('big') && performance.now() - swiped > 400) history.back(); };
$('reshare').onclick = async e => { if (!shown) return; const b = e.currentTarget, r = await share(shown, shown.words, shown.url); if (r !== 'cancelled') { b.textContent = { shared: 'Shared!', copied: 'Text copied', failed: 'Hold the photo to save' }[r]; setTimeout(() => { b.textContent = shareLabel; }, 2200); } };
