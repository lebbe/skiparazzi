// The game moves from GitHub Pages to its own address. The album lives in the browser and belongs to the address,
// so the old address hands it over in the link. This starts by itself the day the new address answers.
import { byId } from './endings.js';
import { STUNTS } from './stunts.js';

export const HOME = 'https://skiparazzi.blurt.trade/';
const OLD = 'lebbe.github.io';

const asked = globalThis.location?.hash || ''; // before the Christmas link is used up and tidied away

const num = v => Number.isFinite(v) && v >= 0 ? v : undefined;
const short = (v, max) => typeof v === 'string' && v.length <= max ? v : undefined;
const tidy = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

// Where a run ended, see flags.js. x is counted from the middle, so it can be negative.
const mark = m => m && num(m.y) !== undefined && Number.isFinite(m.x) ? { x: m.x, y: m.y, score: num(m.score) || 0 } : undefined;
function flags(k) { const o = tidy({ last: mark(k?.last), far: mark(k?.far) }); return Object.keys(o).length ? o : undefined; }

// The link can come from anyone, so only what the game knows gets in
function photo(i) {
  const o = {}; for (const k of ['day', 'tries', 'score', 'm', 'stars', 'of', 'beers', 'ofBeers', 'seen']) o[k] = num(i[k]);
  if (mark(i)) o.x = i.x, o.y = i.y;
  return tidy({ ...o, theme: num(i.theme) ?? short(i.theme, 30), on: /^\d{4}-\d\d-\d\d$/.test(i.on) ? i.on : undefined, head: short(i.head, 100) });
}

// Adds an old store to this one. Doing it twice changes nothing, and nothing already here is lost.
export function merge(mine, theirs) {
  const out = { ...mine }, album = out.album = { ...mine.album };
  for (const id of mine.found || []) album[id] ||= {};
  delete out.found;
  for (const id of Array.isArray(theirs.found) ? theirs.found : []) if (Object.hasOwn(byId, id)) album[id] ||= {};
  for (const [id, i] of Object.entries(theirs.album || {})) if (Object.hasOwn(byId, id) && i && typeof i === 'object') {
    const p = photo(i); if (!album[id] || (p.score || 0) > (album[id].score || 0)) album[id] = p;
  }
  const day = num(theirs.day), sameRules = mine.rules === undefined || mine.rules === theirs.rules;
  const today = tidy({ day, rules: num(theirs.rules), tries: num(theirs.tries), best: num(theirs.best), bestTry: num(theirs.bestTry), streak: num(theirs.streak), marks: flags(theirs.marks) });
  if (day && !(mine.day >= day)) { delete out.marks; Object.assign(out, today); }
  else if (day && mine.day === day && sameRules) {
    out.tries = Math.max(mine.tries || 0, today.tries || 0); out.streak = Math.max(mine.streak || 1, today.streak || 1);
    if ((today.best || 0) > (mine.best || 0)) { out.best = today.best; out.bestTry = today.bestTry; }
    const a = mine.marks || {}, b = today.marks || {}, far = [a.far, b.far].filter(Boolean).sort((p, q) => q.y - p.y)[0], last = a.last || b.last;
    if (far || last) out.marks = tidy({ last, far });
  }
  if (sameRules) out.allTime = Math.max(mine.allTime || 0, num(theirs.allTime) || 0);
  for (const [id, n] of Object.entries(theirs.stunts || {})) if (Object.hasOwn(STUNTS, id) && num(n)) (out.stunts = { ...out.stunts })[id] = Math.max(out.stunts[id] || 0, n);
  for (const k of ['learned', 'ring']) if (theirs[k] === true) out[k] = true;
  if (!out.who && ['her', 'him'].includes(theirs.who)) out.who = theirs.who;
  if (!out.sound && ['all', 'fx', 'off'].includes(theirs.sound)) out.sound = theirs.sound;
  if (!out.lastPhoto && Object.hasOwn(byId, theirs.lastPhoto)) out.lastPhoto = theirs.lastPhoto;
  return out;
}

export function pack(store) {
  let s = ''; for (const b of new TextEncoder().encode(JSON.stringify(store))) s += String.fromCharCode(b);
  return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}
export function unpack(text) {
  try { const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0)))); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch { return null; }
}

// #move.<store>.<what the link had after its own #, such as a friend's challenge>
export const parcel = (store, hash = '') => `#move.${pack(store)}.${hash.replace(/^#/, '')}`;

// New address: take in what the link carries, and tidy the address bar
export function arrive(store, save) {
  const m = location.hash.match(/^#move\.([\w-]*)\.(.*)$/); if (!m) return store;
  const old = unpack(m[1]); if (old) { store = merge(store, old); save(store); }
  history.replaceState(history.state, '', location.pathname + location.search + (m[2] ? '#' + m[2] : ''));
  return store;
}

// Old address: go to the new one, once it really serves the game. `ready` says whether nothing is being played.
export async function leave(getStore, ready) {
  if (location.hostname !== OLD) return;
  try {
    const r = await fetch(`${HOME}package.json`, { cache: 'no-store', signal: AbortSignal.timeout(4000) });
    if (!r.ok || (await r.json()).name !== 'skiparazzi' || !ready()) return;
    location.replace(HOME + location.search + parcel(getStore(), location.hash || asked));
  } catch { /* not there yet, or offline: play on here */ }
}
