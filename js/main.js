import { courseFor } from './course.js';
import { step, mult, lead, metres, speedAt, DT, MAX_LEAD, HEAT } from './sim.js';
import { drawScene, Effects } from './scene.js';
import { dayNumber, numberOf, courseNo, msToNext, load, save, today, record, albumOf, RULES } from './daily.js';
import { ENDINGS, FOR_STUNTS, pick, TOTAL } from './endings.js';
import { tally, bill, best as bestStunts } from './stunts.js';
import { HAZARDS } from './hazards.js';
import { say, TOP, JUMP } from './tutorial.js';
import * as gallery from './album.js';
import * as sound from './sound.js';
import { VERSION, newer, update } from './version.js';
import { tell, isHim, setWho, other, onSwitch, portrait } from './who.js';
import Skier from './skier.js';
import { remember, rivals } from './flags.js';
import { Tape, Ghost, begin as starting } from './tape.js';
import { arrived, season } from './christmas.js';
import { arrive, leave } from './move.js';
import { join } from './blurt.js';
import { computer, words, dress } from './device.js';
import { christmasURL, fonts, details, polaroid, show, share, shareLabel, holdTip, text, link, siteURL, challenge } from './share.js';

const moved = arrive(load(), save); // first of all: it puts back what the link carried, such as #christmas
Skier.star.hat = arrived(); // before anything is drawn
const $ = id => document.getElementById(id), stage = $('stage'), cv = $('view'), ctx = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, num = n => Math.floor(n).toLocaleString('en-US');
const WIDE = 390, HIGH = .32; // world units across the screen, and how far down it she stands
let day, course, store = moved, s, fx = new Effects(), state = 'start', W = 1, H = 1, scale = 1, cx = 0, cy = 0;
let last = 0, acc = 0, forced = null, caughtT = 0, shake = 0, glare = 0, camX = 0, photo = null, endAt = 0;
const input = { aim: 0, jump: false, hold: false };
const COUNTED = new Set(FOR_STUNTS.map(e => e.stunt)); // the stunts there are photos for
let tape, line = 0; // the recording of this run, and the step she crossed the start line on
let flags = []; // where earlier runs, and a friend's, came to an end
// lesson: where in the tutorial the next run starts, or null for an ordinary run. Anyone who has played before has learned it.
if (store.learned === undefined) store.learned = store.ring = !!(store.allTime || store.tries || Object.keys(albumOf(store)).length);
let lesson = store.learned ? null : TOP, ringTip = false, choosing = !store.learned && !store.who; // the very first thing: who is going skiing?

function newDay() { const d = dayNumber(); if (d !== day) { day = d; course = courseFor(d); } today(store, d); }
function reset() { newDay(); s = starting(course, lesson); tape = new Tape(lesson); line = lesson === null ? 1 : 0; ringTip = false; fx = new Effects(); caughtT = shake = glare = 0; camX = 0; acc = 0; input.aim = 0; input.jump = false; flags = lesson === null ? rivals(store, challenge()) : []; }

// Some browsers (DuckDuckGo on Android) ask the page to stay clear of the clock and the battery even though the page starts
// below their own address bar. If at least an address bar's height is missing from the screen, the top is clear already.
const notch = document.createElement('div'); notch.style.cssText = 'position:absolute;visibility:hidden;height:env(safe-area-inset-top)'; stage.append(notch);
function topInset() {
  const ask = notch.offsetHeight, sides = [screen.width, screen.height], full = innerHeight > innerWidth ? Math.max(...sides) : Math.min(...sides), clear = ask > 0 && full - innerHeight > ask + 40;
  document.documentElement.style.setProperty('--top', clear ? '0px' : `${ask}px`); return clear ? 0 : ask;
}
const HUD = 96, TALL = 131; // the counters at the top, in css px, and how tall she is with one line of words above her, in world units
let ceil = 0;
function resize() {
  const d = Math.min(devicePixelRatio || 1, 2); W = stage.clientWidth; H = stage.clientHeight; cv.width = Math.round(W * d); cv.height = Math.round(H * d);
  scale = Math.min(W / WIDE, H / 660) * d; cx = cv.width / 2; ceil = (topInset() + HUD) * d; const tall = TALL + (Skier.star.hat ? 8 : 0);
  // never behind the counters, and with room for two lines of words above her head where the screen is tall enough
  cy = Math.max(cv.height * HIGH, ceil + tall * scale, Math.min(cv.height * .37, ceil + tall * scale + 24 * scale)); $('say').style.top = `${(cy + 46 * scale) / d}px`; paint(1);
}

// ---- thumb: hold and drag to steer, let go to jump ----
let finger = null;
const px2aim = () => 1 / (92 * Math.max(.85, W / WIDE));
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('button,#gallery,#menu') || state === 'end' || state === 'caught' || choosing || finger) return;
  sound.unlock();
  if (state === 'pause') { $('pause').hidden = true; sound.rest(false); state = 'run'; last = 0; }
  if (state === 'start') begin();
  try { stage.setPointerCapture(e.pointerId); } catch { /* old browsers */ }
  finger = { id: e.pointerId, x: e.clientX, aim: s.mode === 'air' ? s.steer : input.aim };
});
stage.addEventListener('pointermove', e => {
  if (!finger || e.pointerId !== finger.id) return; const raw = finger.aim + (e.clientX - finger.x) * px2aim();
  input.aim = Math.max(-1, Math.min(1, raw)); if (raw !== input.aim) { finger.x = e.clientX; finger.aim = input.aim; } // turning back answers at once
});
const lift = (e, act) => {
  if (!finger || e.pointerId !== finger.id) return;
  if (act && state === 'run' && s.mode === 'ski') input.jump = true; finger = null;
};
stage.addEventListener('pointerup', e => lift(e, true)); stage.addEventListener('pointercancel', e => lift(e, false));
stage.addEventListener('contextmenu', e => { if (!e.target.closest('#photo,#big img')) e.preventDefault(); });
const keys = {};
addEventListener('keydown', e => {
  if (gallery.isOpen()) return;
  if (!$('bill').hidden) { if (e.key === 'Escape') history.back(); return; }
  if (e.key === 'Escape') { if (menuOpen()) history.back(); else openMenu(); return; }
  if (menuOpen()) return;
  if (e.target.closest?.('button') && (e.key === ' ' || e.key === 'Enter')) return;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault(); if (e.repeat) return; keys[e.key] = 1;
  if (e.key === ' ' || e.key === 'ArrowUp') { sound.unlock(); if (choosing) return; if (state === 'start') begin(); else if (state === 'end') again(); else if (state === 'pause') { $('pause').hidden = true; state = 'run'; last = 0; } else input.jump = true; }
});
addEventListener('keyup', e => { keys[e.key] = 0; if (e.key.startsWith('Arrow') && !keys.ArrowLeft && !keys.ArrowRight) input.aim = 0; });

function begin() {
  reset(); if (lesson === null) store.tries++; save(store); state = 'run'; last = 0; stage.classList.remove('first'); $('start').hidden = true; $('end').hidden = true; $('hud').hidden = lesson !== null; $('stop').hidden = false; $('mute').hidden = true; if (!history.state?.play) history.pushState({ play: 1 }, ''); $('version').hidden = $('update').hidden = true;
}
// The first screen of the tutorial: just her and a place to press
function teach(from) {
  lesson = from; state = 'start'; intro = 1; stage.classList.add('first'); $('start').hidden = $('mute').hidden = false; $('end').hidden = $('hud').hidden = $('say').hidden = $('stop').hidden = $('pause').hidden = true; reset(); place();
}
// Back to where it all starts. Someone still learning goes to the first press and hold.
function home() {
  if (!store.learned) return teach(TOP);
  lesson = null; state = 'start'; intro = 1; retake = null; finger = null; stage.classList.remove('first'); $('start').hidden = $('mute').hidden = $('version').hidden = false; $('end').hidden = $('hud').hidden = $('say').hidden = $('stop').hidden = $('pause').hidden = true; $('glare').style.opacity = 0;
  reset(); headline(); albumButton(); place(); check();
}

// ---- the menu during a run ----
// The phone's back button follows the screens: start > run > menu > album. So the buttons go back through history too, and then act.
let then = null; const menuOpen = () => !$('menu').hidden, back = (steps, act) => { then = act; history.go(-steps); };
function openMenu() {
  if (state !== 'run' && state !== 'pause' || menuOpen()) return;
  state = 'pause'; finger = null; input.jump = false; sound.glide(0, 0, false); $('pause').hidden = true; $('menu').hidden = false; menuText(); history.pushState({ play: 1, menu: 1 }, '');
}
function menuText() {
  const b = k => $('menu').querySelector(`[data-do=${k}]`); b('xmas').hidden = !season(); b('xmas').textContent = 'Copy Christmas link'; b('album').textContent = `Photo album ${Object.keys(albumOf(store)).length}/${TOTAL}`; b('who').lastElementChild.textContent = other() === 'him' ? 'Switch to him' : 'Switch to her'; portrait(b('who').firstElementChild, other());
  b('sound').textContent = { all: 'Sound and music on', fx: 'Sound on, music off', off: 'Sound off' }[store.sound];
}
// Leaving a run halfway gives no photo, but the points she has are hers
const quit = act => back(1, () => { if (lesson === null) { remember(store, s, false); bestStunts(store, s); record(store, Math.floor(s.score)); save(store); enlist(Math.floor(s.score), day); } act(); });
const MENU = {
  xmas: async () => { const b = $('menu').querySelector('[data-do=xmas]'), url = christmasURL(); try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied!'; } catch { prompt('Copy the link:', url); } },
  go: () => history.back(), album: () => gallery.open(albumOf(store), () => save(store), store.stunts), who: () => { setWho(other()); menuText(); }, sound: () => { $('mute').onclick(); menuText(); },
  restart: () => quit(() => lesson === null ? begin() : teach(TOP)), learn: () => quit(() => teach(TOP)), home: () => { const run = lesson === null && s; back(2, () => { if (run) { remember(store, run, false); bestStunts(store, run); record(store, Math.floor(run.score)); save(store); enlist(Math.floor(run.score), day); } home(); }); }
};
$('menu').onclick = e => { const b = e.target.closest('button'); if (b) MENU[b.dataset.do](); };
$('stop').onclick = openMenu;
$('home').onclick = () => back(1, home);
addEventListener('popstate', e => {
  if (!$('bill').hidden) { $('bill').hidden = true; return; }
  if (then) { const act = then; then = null; $('menu').hidden = true; act(); return; }
  if (e.state?.menu || e.state?.album) return; // something on top was closed
  if (menuOpen()) { $('menu').hidden = true; $('pause').hidden = false; if (e.state?.play) return; }
  if (e.state?.play || state === 'start') return;
  if (state === 'end') home(); else { history.pushState({ play: 1 }, ''); openMenu(); }
});
function again() { if (performance.now() - endAt < 450) return; if (lesson !== null) teach(JUMP); else begin(); }
// Tells a new player what to do, and hands over to the ordinary game at the start line
function guide() {
  if (lesson !== null && s.y > -300 && s.mode !== 'fall' && !store.learned) { store.learned = true; save(store); }
  if (lesson !== null && s.y >= 0) { lesson = null; line = s.tick; flags = rivals(store, challenge()); store.tries++; save(store); $('hud').hidden = false; }
  const q = s.course.lesson && say(s, input.hold) || (ringTip ? { text: 'Jump when the ring closes!' } : null), box = $('say'); box.hidden = !q; if (!q) return;
  const cls = q.arrow ? (q.arrow < 0 ? 'l' : 'r') : q.now ? 'now' : ''; if (box.className !== cls) box.className = cls; const [b, n] = [box.querySelector('b'), box.querySelector('strong')], c = q.count ? String(q.count) : ''; const t = words(q.text); if (b.textContent !== t) b.textContent = t; if (n.textContent !== c) { n.textContent = c; if (c) sound.play({ type: 'count' }); }
}

// Passing a flag is worth a cheer, but no points: the same run must give everyone the same score
function passing(dt) {
  for (const q of flags) if (q.passed) q.passed += dt; else if (s.y > q.y && s.mode !== 'crash' && s.mode !== 'fall') { q.passed = dt; fx.word(q.past, 0, 0, q.kind === 'friend' ? '#ff8d92' : q.kind === 'far' ? '#ffe14d' : '#ffffff', q.kind === 'last' ? 20 : 25); if (q.kind !== 'last') { sound.play({ type: 'pop' }); buzz(30); } }
}
// ---- high scores, kept by blurt.trade: a new list every day, since the course is new ----
let blurt = null;
const lists = d => Array.from({ length: Math.max(1, numberOf(d)) }, (_, ago) => ({ id: `day-${d - ago}`, label: `Course${courseNo(d - ago)}, ${['today', 'yesterday'][ago] || `${ago} days ago`}` }));
function rank(label = blurt?.label) { $('ranks2').hidden = !blurt || lesson !== null; $('ranks2').textContent = label; $('ranks2').classList.toggle('hot', /!$/.test(label)); }
// The recording goes along, so that blurt.trade can see that the score is real
function enlist(score, d) { rank(); const text = tape.text(score); blurt?.submit({ [`day-${d}`]: score }, undefined, text ? { tape: text } : undefined); }
// The run is kept there, so a challenge can show a friend the run itself. The answer may come before or after the photo is ready
let there = null;
function attach() { const a = photo?.info; if (there && a && a.day === there.day && a.score === there.score) { a.run = there.id; save(store); photo.url = link(a.day, a); } }
function kept(places) {
  const run = places.find(p => p.board === `day-${day}`)?.run; if (run) { there = { ...run, day }; attach(); }
  if (state === 'end') blurt.ask(); leader(true);
}

// ---- ghosts: a friend who sent a link, and, for those who want it, whoever leads today ----
const ghosts = { friend: null, leader: null }, sought = {};
async function seek(kind, key, which) { // asks once for each run
  if (!blurt || sought[kind] === key) return; sought[kind] = key; ghosts[kind] = null; const g = await blurt.ghost(which); if (sought[kind] !== key) return;
  try { ghosts[kind] = g && new Ghost(g); } catch { /* a run from a newer game */ } racing();
}
function friend() { const id = challenge()?.run; if (id) seek('friend', id, { id }); else ghosts.friend = sought.friend = null; }
let asked = 0;
function leader(again) { // not more often than twice a minute, unless the day is new
  if (!store.race) { ghosts.leader = sought.leader = null; return; }
  const board = `day-${day}`; if (again && Date.now() - asked > 3e4 || !String(sought.leader).startsWith(`${board} `)) { asked = Date.now(); const old = ghosts.leader; seek('leader', `${board} ${asked}`, { board }); ghosts.leader = old?.board === board ? old : null; }
}
function racing() {
  if (ghosts.leader) ghosts.leader.board ||= `day-${day}`; const g = ghosts.leader, b = $('race'); b.hidden = !blurt; b.setAttribute('aria-pressed', !!store.race);
  b.textContent = !store.race ? 'Race the leader' : g ? `Racing ${g.username}, ${num(g.score)}` : 'Racing the leader: nobody yet';
}
$('race').onclick = () => { sound.unlock(); store.race = !store.race; save(store); leader(); racing(); };
// Where they are at this moment of the run
function around(k = 1) {
  if (!line || state !== 'run' && state !== 'pause') return []; const t = s.tick - 1 + k - line, l = []; for (const [kind, colour] of [['friend', '#ff8d92'], ['leader', '#ffe14d']]) { const g = ghosts[kind], p = g && !(kind === 'leader' && g.id === ghosts.friend?.id) && g.at(t); if (p) l.push({ ...p, name: g.username, colour }); } return l;
}
$('ranks1').onclick = $('ranks2').onclick = () => blurt.scores(lists(day));
const buzz = p => { if (!calm && !store.muted) navigator.vibrate?.(p); };
function react(e) {
  sound.play(e);
  const big = { ramp: 1, pop: 1, finish: 1, blur: 1, dog: 1, all: 1 }[e.type];
  if (e.pts) { if (e.type === 'star') fx.sparks(e.x, e.y - e.z - 12); else if (e.type !== 'all' || !fx.sparks(e.x, e.y - 30)) fx.word([e.label, COUNTED.has(e.stunt) && tally(e.stunt, e.n, albumOf(store)), `+${num(e.pts)}`].filter(Boolean).join(' '), 0, 0, big ? '#ffe14d' : '#ffffff', big ? 25 : 20); }
  if (e.type === 'land') { fx.snow(e.x, e.y, e.big ? 16 : 7, e.big ? 130 : 80); if (e.big) shake = .5; }
  if (e.type === 'hop' || e.type === 'ramp' || e.type === 'pop') fx.snow(e.x, e.y, 6);
  if (e.type === 'hooked') { fx.word('GOING UP!', 0, 0, '#ff8d92', 25); fx.snow(e.x, e.y, 12); shake = .7; buzz(50); }
  if (e.type === 'back') { glare = calm ? .3 : .8; input.aim = 0; if (finger) finger.aim = 0; camX = 0; fx = new Effects(); }
  if (e.type === 'spot' && !store.ring) { ringTip = true; store.ring = true; save(store); } if (e.type === 'flash') ringTip = false;
  if (e.type === 'cover') { fx.snow(e.x, e.y - 20, 22, 130); shake = Math.max(shake, .5); }
  if (e.type === 'shake') fx.snow(e.x, e.y - 40, 34, 190);
  if (e.type === 'crash') { fx.snow(e.x, e.y, 18, 170); fx.gear(e.x, e.y); shake = 1; buzz(60); }
  if (e.type === 'fall') { buzz(40); fx.word('OOPS!', 0, 0, '#ff8d92', 25); }
  if (e.type === 'flash' && e.far < 260) glare = calm ? .25 : .7;
  if (e.type === 'caught') { if (e.by === 'gap') fx.w.length = 0; if (e.by === 'flash') fx.word('CAUGHT ON CAMERA!', 0, 0, '#ff8d92', 25); if (e.by === 'live') fx.word('YOU ARE LIVE!', 0, 0, '#ff8d92', 25); state = 'caught'; caughtT = 0; glare = e.by === 'gap' ? .3 : calm ? .3 : .9; $('hud').hidden = true; finger = null; buzz([30, 50, 90]); finish(); }
}
let retake = null; // draws the last photo again when she and he change places
async function finish() {
  $('say').hidden = $('stop').hidden = true; $('mute').hidden = false; const missed = lesson !== null; $('again').textContent = missed ? 'Try again' : 'Ski again';
  const run = s, tries = missed ? 0 : store.tries, old = store.best, score = Math.floor(run.score), best = !missed && record(store, score); if (!missed) { remember(store, run); bestStunts(store, run); }
  const album = albumOf(store), ending = forced || missed && ENDINGS.find(e => e.cause === 'tutorial') || pick(run, album, store.lastPhoto), fresh = !album[ending.id], info = details(run, day, tries, ending);
  if (fresh || score > (album[ending.id].score || 0)) album[ending.id] = info; album[ending.id].seen = fresh ? 0 : 1; if (!missed) store.lastPhoto = ending.id; save(store); if (missed) rank(); else enlist(score, day);
  const c = await polaroid(run, info, ending); if (s !== run) return;
  retake = async () => { const d = await polaroid(run, info, ending); if (s !== run) return; d.info = info; d.words = photo.words; d.url = photo.url; photo = d; show($('photo'), d); $('album').textContent = $('album').textContent.replace(/(^|! )[^!]*\. See all/, `$1${tell(ending.name)}. See all`); };
  photo = c; photo.info = info; photo.words = text(info); photo.url = missed ? siteURL() : link(day, info); if (!missed) attach(); show($('photo'), c); const count = Object.keys(album).length;
  $('album').textContent = `${fresh && (ending.rare || ending.bonus && !ending.stunt) ? 'Rare photo! ' : fresh ? 'New photo! ' : ''}${tell(ending.name)}. See all ${count} of ${TOTAL}`; $('photo').alt = `Polaroid of the skier: ${tell(ending.name)}. ${num(score)} points, ${num(metres(run))} metres${tries ? `, try ${tries}` : ''}.`;
  const dare = challenge()?.score || 0, v = $('verdict'); v.children[0].textContent = dare && score > dare ? `You beat your friend's ${num(dare)}!` : best ? (old ? 'New best today!' : 'First score of the day!') : `${num(store.best - score)} short of your best`;
  v.children[1].textContent = dare && score <= dare ? `Friend: ${num(dare)}. Your best: ${num(store.best)}.` : best && old ? `Up from ${num(old)}` : `Best today: ${num(store.best)} on try ${store.bestTry}`;
  $('tricks').hidden = missed || !Object.keys(run.sums).length;
  if (missed) { v.children[0].textContent = 'So close to the start!'; v.children[1].textContent = 'Let go just before the edge'; }
  setTimeout(() => { if (s !== run) return; state = 'end'; endAt = performance.now(); $('share').textContent = shareLabel; $('end').hidden = false; $('version').hidden = false; albumButton(); clock(); check(); blurt?.ask(); }, 1300);
}
function headline() { // what the start screen says about today
  friend(); leader(); racing();
  const d = challenge(); $('dare').hidden = !d; if (d) $('dare').textContent = `Can you beat me? ${num(d.score)} pts${d.y ? `, ${num(d.y / 10)} m` : ''}`;
  $('today').textContent = `Today: ${course.today.map(k => HAZARDS[k].name).join(', ')}`;
  $('day').textContent = `Course${courseNo(day)}, ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}${store.best ? `. Best ${num(store.best)}` : ''}`;
}
// What the points came from, on the end screen
$('tricks').onclick = () => {
  const { rows, way, plain, total } = bill(s), line = (tag, cells) => { const tr = document.createElement('tr'); cells.forEach((t, i) => { const q = document.createElement(i ? tag : 'th'); q.textContent = t; tr.append(q); }); return tr; };
  $('bill').querySelector('thead').replaceChildren(line('th', ['', 'Times', 'Points', 'Multiplied']));
  $('bill').querySelector('tbody').replaceChildren(...rows.map(r => line('td', [r.name, num(r.n), num(r.pts), num(r.all)])), line('td', ['Distance', `${num(metres(s))} m`, num(way), num(way)]));
  $('bill').querySelector('tfoot').replaceChildren(line('td', ['Total', '', num(plain), num(total)])); $('bill').hidden = false; $('bill').scrollTop = 0; history.pushState({ play: 1, bill: 1 }, '');
};
$('bill').onclick = e => { if (e.target === $('bill') || e.target.closest('button')) history.back(); };
function clock() { if (state !== 'end') return; const m = msToNext(), p = n => String(Math.floor(n)).padStart(2, '0'); $('next').textContent = `Course${courseNo(day)}${store.streak > 1 ? `, day ${store.streak} in a row` : ''}. Next one in ${p(m / 36e5)}:${p(m / 6e4 % 60)}:${p(m / 1e3 % 60)}`; }
setInterval(clock, 1000);
const albumButton = () => { $('open').textContent = `Photo album ${Object.keys(albumOf(store)).length}/${TOTAL}`; };
$('open').onclick = $('album').onclick = () => { sound.unlock(); gallery.open(albumOf(store), () => save(store), store.stunts); };
// Who is skiing
onSwitch(who => { store.who = who; save(store); portrait($('switch').firstElementChild, other()); $('switch').setAttribute('aria-label', other() === 'him' ? 'Play as him' : 'Play as her'); if (state === 'start') { place(); paint(1); } if (state === 'end') retake?.(); if (state === 'pause') { paint(1); if (menuOpen()) menuText(); } });
$('switch').onclick = () => { sound.unlock(); setWho(other()); };
for (const b of document.querySelectorAll('#choose button')) b.onclick = () => { sound.unlock(); sound.play({ type: 'pop' }); choosing = false; stage.classList.remove('choosing'); setWho(b.dataset.who); teach(TOP); };
function twins(time) { // the two of them, waiting to be picked
  for (const b of document.querySelectorAll('#choose button')) {
    const cv = b.firstElementChild, d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d), him = b.dataset.who === 'him'; if (!w) continue; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const c = cv.getContext('2d'), size = Math.min(h / 285, w / 158) * 237, q = calm ? 0 : time / 1000, o = { ...Skier.POSES.pose, gear: 0, hairUp: 8 + Math.sin(q * 2.3) * 5, hip: 108 + Math.sin(q * 4) * 1.5, handRy: -126 + Math.sin(q * 5 + (him ? 1 : 0)) * 7 };
    c.clearRect(0, 0, w, h); Skier.draw(c, him ? o : Skier.mirror({ ...o, hairX: 2 }), w / 2 - (him ? 0 : size * .03), h - size * .1, size, { line: 4.6, who: b.dataset.who });
  }
}
$('learn').onclick = () => { sound.unlock(); teach(TOP); };
$('again').onclick = () => { sound.unlock(); again(); };
$('share').onclick = async e => { const b = e.currentTarget, r = await share(photo, photo.words, photo.url); if (r !== 'cancelled') { b.textContent = { shared: 'Shared!', copied: 'Text copied', failed: computer ? 'Right-click the photo to save' : 'Hold the photo to save' }[r]; setTimeout(() => { b.textContent = shareLabel; }, 2200); } };
// the button goes round: everything, no music, silence
if (!store.sound) store.sound = store.muted ? 'off' : 'all';
const speaker = () => {
  store.muted = store.sound === 'off'; sound.mute(store.muted); sound.wantMusic(store.sound === 'all');
  $('mute').innerHTML = `<svg viewBox="0 0 28 28" fill="none" stroke="#1c1235" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${store.sound === 'all' ? '<path d="M9.5 21V7l13-3v14" /><ellipse cx="6.800" cy="21" rx="3.200" ry="2.600" fill="#fff"/><ellipse cx="19.800" cy="18" rx="3.200" ry="2.600" fill="#fff"/>' : `<path d="M4 10.5v7h5l7 6v-19l-7 6z" fill="#fff"/>${store.muted ? '<path d="M20.5 11l5 6M25.500 11l-5 6"/>' : '<path d="M20 10q3 4 0 8M23.500 7q5.500 7 0 14"/>'}`}</svg>`;
  $('mute').setAttribute('aria-label', { all: 'Sound and music on', fx: 'Sound on, music off', off: 'Sound off' }[store.sound]);
};
$('mute').onclick = () => { store.sound = { all: 'fx', fx: 'off', off: 'all' }[store.sound]; save(store); sound.unlock(); speaker(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { sound.rest(true); if (state === 'run') { state = 'pause'; finger = null; $('pause').hidden = false; } } else if (state !== 'pause') { sound.rest(false); last = 0; } });

const shown = {}, put = (id, v) => { if (shown[id] !== v) { shown[id] = v; $(id).textContent = v; } };
function hud() {
  put('score', num(s.score)); put('dist', `${num(metres(s))} m`); put('stars', `${s.stars}/${s.course.stars}`); $('beerbox').hidden = !s.course.beers; put('beers', `${s.beers}/${s.course.beers}`); const m = mult(s); $('mult').hidden = m < 2; put('mult', `x${m}`); if (m === 5 && !s.hot) { let i = $('mult').querySelector('i'); if (!i) $('mult').append(i = document.createElement('i')); i.style.transform = `scaleX(${Math.min(1, s.heat / HEAT)})`; } else $('mult').querySelector('i')?.remove();
  const rival = around().map(g => [g, Math.round((g.y - s.y) / 10)]).filter(([, m]) => Math.abs(m) > 9)[0], gap = rival ? `${rival[0].name}: ${Math.abs(rival[1])} m ${rival[1] > 0 ? 'ahead' : 'behind'}` : '';
  const l = Math.max(0, lead(s)), near = l < 260; $('lead').firstElementChild.style.transform = `scaleX(${Math.min(1, l / MAX_LEAD)})`; $('lead').classList.toggle('near', near);
  put('leadtext', near ? 'He is right behind you!' : s.finished ? 'He is getting faster' : gap || (s.y < 1800 ? 'Lead on the paparazzo' : ''));
}
// On the start screen she stands in the free space between the texts, as large as it allows, and nothing covers her.
let intro = 1, pose = { cy: 0, scale: 1 };
function place() { const r = $('her').getBoundingClientRect(), o = stage.getBoundingClientRect(), d = cv.height / (H || 1); if (!r.height) { pose = { scale: scale * 2, cy }; return; } const hat = Skier.star.hat ? 16 : 0, tall = (isHim() ? 142 : 134) + hat; pose = { scale: Math.min(scale * 2.2, (r.height - 16) * d / tall), cy: 0 }; pose.cy = (r.top - o.top + r.height / 2) * d + ((isHim() ? 34 : 30) + hat / 2) * pose.scale; if (state === 'start') paint(1); }
function paint(k) {
  if (!s) return; const v = { x: s.px + (s.x - s.px) * k, y: s.py + (s.y - s.py) * k, z: s.pz + (s.z - s.pz) * k };
  const j = calm ? 0 : shake * 5 * scale, zoom = state === 'caught' ? 1 + Math.min(.5, caughtT * .5) : 1;
  const e = intro * intro * (3 - 2 * intro), sc = scale + (pose.scale - scale) * e, top = cy + (pose.cy - cy) * e;
  drawScene(ctx, s, { x: camX, y: v.y - v.z * .25, scale: sc * zoom, cx: cx + (Math.random() - .5) * j, cy: top + (Math.random() - .5) * j, w: cv.width, h: cv.height }, { her: v, noHer: choosing, caughtT, flags, ghosts: around(k), under: (c, th) => fx.under(c, th), over: (c, th) => fx.draw(c, th, { ...v, mode: s.mode, at: s.at, airT: s.airT, airH: s.airH }, $('hud').hidden ? undefined : v.y - v.z * .25 + (ceil - top) / (sc * zoom)) });
}
function frame(now) {
  requestAnimationFrame(frame); const dt = last ? Math.min(.1, (now - last) / 1000) : 0; last = now; if (choosing) twins(now);
  if (state === 'end' || state === 'pause' || gallery.isOpen()) { sound.music(false); return; }
  if (state === 'run') {
    intro = calm ? 0 : Math.max(0, intro - dt / .7);
    if (keys.ArrowLeft || keys.ArrowRight) input.aim += ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0) - input.aim) * Math.min(1, dt * 9);
    input.hold = !!finger || !!(keys.ArrowLeft || keys.ArrowRight || keys.ArrowDown); // finger down: she crouches and goes faster. The down key does the same
    acc += dt; while (acc >= DT && state === 'run') {
      acc -= DT; step(s, tape.add(input)); input.jump = false; for (const e of s.events) react(e);
      if (s.mode === 'ski' && Math.abs(s.steer) > .45 && s.tick % 3 === 0) fx.snow(s.x - s.steer * 14, s.y + 2, 1, 70, -s.steer * 90);
    }
    passing(dt); sound.glide(s.sp / 470, s.steer, s.mode === 'ski'); hud(); if (state === 'run') guide();
  } else if (state === 'start') { s.time += dt; } else caughtT += dt;
  if (state !== 'run') sound.glide(0, 0, false);
  sound.music(state === 'run', state === 'run' ? Math.min(1, (mult(s) - 1) / 4 + (s.mode === 'air' ? .25 : 0)) : 0);
  fx.step(dt); shake = Math.max(0, shake - dt * 3); if (glare > 0) { glare = Math.max(0, glare - dt * 2.2); $('glare').style.opacity = glare; }
  camX += ((state === 'caught' ? s.x : Math.max(-190, Math.min(190, s.x))) - camX) * Math.min(1, dt * 7);
  paint(state === 'run' ? acc / DT : 1);
}

// say which version is running, and offer the new one when there is one
$('version').textContent = `v${VERSION}`;
async function check() { const v = await newer(); if (v && (state === 'start' || state === 'end')) { $('update').textContent = `Update to v${v}`; $('update').hidden = false; } }
$('update').onclick = e => { e.currentTarget.textContent = 'Updating'; update(); };

$('share').textContent = $('reshare').textContent = shareLabel; for (const t of document.querySelectorAll('.tip')) t.hidden = !holdTip;
dress(stage); stage.classList.toggle('first', lesson !== null); stage.classList.toggle('choosing', choosing); if (!choosing) setWho(store.who); reset(); albumButton(); speaker(); check();
fonts(); /* have them ready long before the first photo */ headline(); if (history.state) history.replaceState(null, '');
addEventListener('hashchange', () => { if (state === 'start' && lesson === null) { reset(); headline(); place(); } }); // a friend's link, opened while the game is open
new ResizeObserver(resize).observe(stage); resize(); new ResizeObserver(place).observe($('her')); place(); document.fonts?.ready.then(() => paint(1)); requestAnimationFrame(frame);
join('skiparazzi', { rules: RULES, onLabel: rank, onPlaces: kept, known: { [`day-${day}`]: store.best } }).then(b => { blurt = b; $('ranks1').hidden = !b; if (b) { friend(); leader(); racing(); } });
leave(() => store, () => state === 'start' && !$('start').hidden && $('gallery').hidden);
if (new URLSearchParams(location.search).has('debug')) window.skiparazzi = { set ending(id) { forced = ENDINGS.find(e => e.id === id); }, get s() { return s; }, get fx() { return fx; }, input, get state() { return state; } };
