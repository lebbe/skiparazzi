// Flags on the mountain: where she fell last, how far she has come today, and how far a friend came.
//
// A mark is where a run ended: { x, y, score }, in world units. A rival is a mark with a flag to plant.
// A link can also end with the id of the run itself, as blurt.trade keeps it. Then the friend is there as a ghost too (see tape.js).
import { EDGE } from './sim.js';

const INK = '#1c1235', KINDS = {
  last: { word: 'LAST TRY', cloth: '#ffffff', ink: INK, past: 'PAST LAST TRY!' },
  far: { word: 'FURTHEST', cloth: '#ffe14d', ink: INK, past: 'FURTHEST TODAY!' },
  friend: { word: 'FRIEND', cloth: '#ee1c36', ink: '#ffffff', past: 'PAST YOUR FRIEND!' }
};
const FAR = 400, LIP = 14; // closer to the start than this a flag says nothing. LIP: how far before a crevasse it stands

// Where a run ended. A flag can't stand in a crevasse, so it goes on the edge she came from.
export function markOf(s) {
  const g = s.by === 'gap' && s.course.gaps.findLast(q => q.y <= s.y + 1);
  return { x: Math.round(s.x), y: Math.round(g ? g.y - LIP : s.y), score: Math.floor(s.score) };
}
// fell: false when she left halfway. That counts for how far she came, but she did not fall there.
export function remember(store, s, fell = true) {
  const m = markOf(s), k = store.marks ||= {}; if (fell) k.last = m; if (!k.far || m.y > k.far.y) k.far = m;
}
export function rivals(store, friend) {
  const { last, far } = store.marks || {}, l = [];
  if (last && last.y !== far?.y) l.push({ kind: 'last', ...last }); if (far) l.push({ kind: 'far', ...far }); if (friend?.y) l.push({ kind: 'friend', ...friend });
  return l.filter(q => q.y > FAR).sort((a, b) => a.y - b.y).map(q => ({ ...q, ...KINDS[q.kind], passed: 0 }));
}

// #beat-10688-day-3-at-17380-288-run-0123456789abcdef01: the score, the course, the place (x counted from the left edge) and the run.
// The first links had no place, and a run is only kept for those who are logged in.
export const beat = (day, { score, x, y, run }) => `#beat-${Math.floor(score)}-day-${day}` + (y > 0 ? `-at-${Math.round(y)}-${Math.round(x) + EDGE}` : '') + (run ? `-run-${run}` : '');
export function dare(hash, day) {
  const m = hash.match(/^#beat-(\d{1,9})-day-(\d{1,6})(?:-at-(\d{1,5})-(\d{1,3}))?(?:-run-([0-9a-f]{18}))?(?:-[\w-]*)?$/); if (!m || +m[2] !== day) return null;
  const y = +m[3] || 0, x = +m[4] - EDGE; return { score: +m[1], ...(y > 0 && Math.abs(x) <= EDGE ? { x, y } : {}), ...(m[5] && { run: m[5] }) };
}

// Drawn among everything else that stands up, but nothing to steer around: she skis straight through.
export function drawFlag(c, q, now, shade) {
  c.save(); c.translate(q.x, q.y); c.scale(.8, .8); c.font = '17px "Lilita One",sans-serif';
  c.fillStyle = shade; c.beginPath(); c.ellipse(5, 1, 13, 3.5, 0, 0, 7); c.fill(); if (q.passed) c.rotate(Math.sin(q.passed * 16) * .22 * Math.max(0, 1 - q.passed)); // it shakes as she goes by
  c.lineCap = c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -92); c.stroke(); c.strokeStyle = '#ffffff'; c.lineWidth = 2.6; c.stroke();
  const len = c.measureText(q.word).width + 24, side = q.x > 0 ? -1 : 1, b = Math.sin(now * 5 + q.x) * 3; c.beginPath(); c.moveTo(0, -92); c.quadraticCurveTo(side * len / 2, -92 - b * 2, side * len, -90 + b); c.lineTo(side * (len - 9), -78 + b); c.lineTo(side * len, -66 + b); c.quadraticCurveTo(side * len / 2, -68 - b * 2, 0, -66); c.closePath();
  c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.fillStyle = q.cloth; c.fill(); c.fillStyle = q.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(q.word, side * (len - 6) / 2, -78.5); c.restore();
}
