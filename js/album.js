// The photo album: every picture there is, with the missing ones as question marks and a hint.
import { ENDINGS, TOTAL } from './endings.js';
import { create } from './sim.js';
import { snap, polaroid, show, share, shareLabel, holdTip, text, link, siteURL } from './share.js';
import { dayNumber } from './daily.js';
import { howTo, RULES_OF_ALBUM } from './guide.js';
import { tell, setWho, other, onSwitch, portrait } from './who.js';

const $ = id => document.getElementById(id), num = n => n.toLocaleString('en-US');
let album = {}, keep = () => {}, watcher, shown = null;
export const isOpen = () => !$('gallery').hidden;

// A small piece of mountain to restage the moment on, since the run itself is long gone
export function stage(ending, theme = 0) {
  const t = (x, y, s, look) => ({ kind: 'tree', x, y, s, r: 9, tall: 44, look }), s = create({ things: [t(-74, 940, .9, 1), t(62, 962, .95, 0), t(-46, 900, .8, 2)], ramps: [], gaps: [], lurkers: [], theme });
  Object.assign(s, { y: 1000, py: 1000, x: 0, steer: .35, sway: .3, time: 1.3, mode: 'caught', lastMode: 'ski', by: 'chaser', tick: 1 }); for (let y = 700; y <= 1000; y += 4) s.trail.push(Math.sin((1000 - y) / 90) * -40, y, 0, .3);
  if (ending.id === 'snow') { s.lastMode = 'crash'; s.snowed = true; s.hold = 1; }
  return s;
}
const infoOf = e => ({ head: e.heads ? e.heads[0] : e.id === 'snow' ? 'Snow woman spotted!' : 'No comment!', ...album[e.id] });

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
function unknown(e) { shown = null; layer(false, e); explain(tell(e.hint), howTo(e, album)); $('big').hidden = false; history.pushState({ photo: 1 }, ''); }
$('rules').onclick = () => { shown = null; layer(false, null); explain('How the album works', RULES_OF_ALBUM); $('big').hidden = false; history.pushState({ photo: 1 }, ''); };
async function enlarge(e) {
  $('ask').onclick = () => { if ($('howto').hidden) explain('How to get it', howTo(e, album)); else { $('howto').hidden = true; $('big').classList.remove('asking'); } };
 
  const i = infoOf(e); album[e.id].seen = 1; keep(); shown = null; const c = await polaroid(stage(e, i.theme), i, e); c.words = text(i); c.url = i.tries && i.day === dayNumber() ? link(i.day, i.score) : siteURL(); shown = c;
  layer(true, e); const img = $('big').querySelector('img'); show(img, c); img.alt = `Polaroid: ${tell(e.name)}`;
  $('big').querySelector('p').textContent = i.day ? `${tell(e.name)}. Course #${i.day}, ${num(i.score)} points` : tell(e.name); $('big').hidden = false; history.pushState({ photo: 1 }, '');
}
export function open(a, save) { album = a; keep = save; $('big').hidden = true; $('gallery').hidden = false; draw(); history.pushState({ album: 1 }, ''); }

// The phone's back button closes one layer at a time
// Him or her: the same photos, taken again
$('swap').onclick = () => setWho(other());
onSwitch(() => { portrait($('swap').firstElementChild, other()); if (!isOpen()) return; const y = $('wall').scrollTop; draw(); $('wall').scrollTop = y; });
addEventListener('popstate', () => { if (!$('big').hidden) { $('big').hidden = true; draw2(); } else if (isOpen()) { $('gallery').hidden = true; for (const id in album) album[id].seen = 1; keep(); } });
const draw2 = () => document.querySelectorAll('#wall .new').forEach(b => { if (album[b.firstChild.dataset.id]?.seen) b.classList.remove('new'); });
$('close').onclick = $('back').onclick = () => history.back();
$('big').onclick = e => { if (e.target === $('big')) history.back(); };
$('reshare').onclick = async e => { if (!shown) return; const b = e.currentTarget, r = await share(shown, shown.words, shown.url); if (r !== 'cancelled') { b.textContent = { shared: 'Shared!', copied: 'Text copied', failed: 'Hold the photo to save' }[r]; setTimeout(() => { b.textContent = shareLabel; }, 2200); } };
