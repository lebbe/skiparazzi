// Which course is it today, and what has this player done on it? Everything lives in this browser.
const EPOCH = Date.UTC(2026, 11, 22); // day 1. It decides which mountain comes when, and is stored with scores and photos, so it never moves
export const dayNumber = (d = new Date()) => Math.max(1, Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / 864e5) + 1);
// What the players see. They count from 2 January 2027 (day 12), when the high score lists began; the days before that have no number.
const BEFORE = 11;
export const numberOf = day => Math.max(0, day - BEFORE);
export const courseNo = day => numberOf(day) ? ` #${String(numberOf(day)).padStart(2, '0')}` : '';
export const msToNext = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) - d;

// The key and the course seed have been the same through every name the game has had. Change it, and everyone loses their album.
const KEY = 'skiparazzi'; export const RULES = 10; // raise RULES when scores stop being comparable: today's best starts afresh
export function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
export function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode: play on without saving */ } }

export function today(store, day) {
  if (store.day === day && store.rules !== RULES) Object.assign(store, { tries: 0, best: 0, bestTry: 0, allTime: 0, marks: null });
  store.rules = RULES;
  if (store.day !== day) {
    store.streak = store.day === day - 1 && store.tries ? (store.streak || 1) + 1 : 1;
    Object.assign(store, { day, tries: 0, best: 0, bestTry: 0, marks: null });
  }
  return store;
}
// The album: one entry per photo found, with the run that first got it. Older versions kept only a list of names.
export function albumOf(store) {
  const a = store.album ||= {}; for (const id of store.found || []) a[id] ||= {}; delete store.found; return a;
}
export function record(store, score) {
  const isBest = score > store.best;
  if (isBest) { store.best = score; store.bestTry = store.tries; }
  store.allTime = Math.max(store.allTime || 0, score);
  save(store);
  return isBest;
}
