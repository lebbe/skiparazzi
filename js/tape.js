// A run as it was played: what the thumb did, step by step. blurt.trade keeps the scores, and plays the tape itself to
// see that the score is real (src/game-rules there holds a copy of the rules). So change nothing in the rules, or in here,
// without raising RULES in daily.js and handing blurt.trade the new copy: `npm run game-rules` over there.
//
// The bytes: version, where the run began, the score (4), the number of steps (4), and then two for each stretch where the
// thumb did the same: how far it steered, and what it held or let go with how many steps that lasted.
import { create, step } from './sim.js';
import { courseFor } from './course.js';
import { withLesson, TOP, JUMP } from './tutorial.js';

const VERSION = 1, HEAD = 10, FROM = [null, TOP, JUMP], LONGEST = 64, FINE = 127;
export const MOST = 15000; // steps: four minutes, more than any run takes, tutorial included

export const toText = bytes => { let s = ''; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, ''); };
export const toBytes = text => Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
const number = (v, at) => ((v[at] << 24) | (v[at + 1] << 16) | (v[at + 2] << 8) | v[at + 3]) >>> 0;
const four = n => [n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255];

// Puts a run at its beginning. from: where in the tutorial, or null for the start line
export function begin(course, from) {
  const s = create(from === null ? course : withLesson(course)); if (from !== null) { s.y = s.py = from; s.chaser = from - 620; } return s;
}
export class Tape {
  constructor(from = null) { this.from = Math.max(0, FROM.indexOf(from)); this.list = []; this.n = 0; }
  // Takes down what the thumb does, and gives back the same, rounded as the tape has it. The game must play on that, or the two drift apart
  add(input) {
    const aim = Math.round(Math.max(-1, Math.min(1, input.aim)) * FINE), does = (input.jump ? 1 : 0) | (input.hold ? 2 : 0), l = this.list, last = l.length - 1; this.n++;
    if (last > 0 && l[last - 1] === aim + FINE && l[last] >> 6 === does && (l[last] & 63) < LONGEST - 1) l[last]++; else if (this.n <= MOST) l.push(aim + FINE, does << 6);
    return { aim: aim / FINE, jump: !!input.jump, hold: !!input.hold };
  }
  text(score) { return this.n && this.n <= MOST ? toText([VERSION, this.from, ...four(Math.floor(score)), ...four(this.n), ...this.list]) : null; }
}

// Her way down, for drawing her as a ghost: ten places a second from the start line on
const EVERY = 6, MODES = { ski: 0, air: 1, drag: 3, lick: 3 }, SIZE = 7;
const spot = s => { const x = Math.round(s.x) + 32768, y = Math.max(0, Math.min(65535, Math.round(s.y))); return [x >> 8, x & 255, y >> 8, y & 255, Math.min(255, Math.round(s.z)), Math.round(s.steer * 100) + 128, (MODES[s.mode] ?? 2) | (s.tuck > .5 ? 4 : 0)]; };

// Plays a tape. Throws if it is no tape. said: the score the game wrote on it. whole: the run ended just where the tape does
export function replay({ tape, board }) {
  const v = toBytes(tape), day = +/^day-(\d{1,6})$/.exec(board)[1], steps = number(v, 6); if (v[0] !== VERSION || v[1] >= FROM.length || v.length <= HEAD || v.length % 2 || steps > MOST) throw new Error('Not a tape');
  const s = begin(courseFor(day), FROM[v[1]]), track = []; let n = 0, line = -1;
  for (let i = HEAD; i < v.length; i += 2) {
    const aim = (v[i] - FINE) / FINE, jump = !!(v[i + 1] & 64), hold = !!(v[i + 1] & 128); if (aim > 1) throw new Error('Not a tape');
    for (let k = v[i + 1] & 63; k >= 0; k--) {
      if (++n > steps || s.mode === 'caught') throw new Error('The tape is longer than the run'); step(s, { aim, jump, hold });
      if (line < 0 && s.y >= 0) line = n; if (line >= 0 && ((n - line) % EVERY === 0 || s.mode === 'caught')) track.push(...spot(s));
    }
  }
  if (n !== steps) throw new Error('The tape is shorter than the run');
  return { score: Math.floor(s.score), said: number(v, 2), steps, track: toText(track) };
}

// Where a ghost is t steps after the start line, or null when its run is over
export class Ghost {
  constructor({ track, ...who }) { Object.assign(this, who); this.v = toBytes(track); this.n = Math.floor(this.v.length / SIZE); }
  at(t) {
    const q = Math.max(0, t) / EVERY, i = Math.floor(q), k = q - i; if (i >= this.n - 1) return null; const a = this.spot(i), b = this.spot(i + 1), m = (p, r) => p + (r - p) * k;
    return { x: m(a.x, b.x), y: m(a.y, b.y), z: m(a.z, b.z), steer: m(a.steer, b.steer), mode: a.mode, tuck: a.tuck };
  }
  spot(i) { const v = this.v, o = i * SIZE; return { x: (v[o] << 8 | v[o + 1]) - 32768, y: v[o + 2] << 8 | v[o + 3], z: v[o + 4], steer: (v[o + 5] - 128) / 100, mode: ['ski', 'air', 'down', 'held'][v[o + 6] & 3], tuck: v[o + 6] & 4 ? 1 : 0 }; }
}
