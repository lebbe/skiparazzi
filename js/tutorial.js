// The very first run starts far above the start line, on a stretch made for learning: steer left, steer right, let go to jump.
// It lies at negative y, so skiing out of it leads straight into today's course. Nothing here gives points or metres.
import { speedAt } from './sim.js';

export const TOP = -3180, JUMP = -1000, EDGE_Y = -360, GAP = 46;
const LEFT = -3020, WALL = [-2400, -2220], RIGHT = -2120, GROOMERS = -1290;

export function withLesson(course) {
  const trees = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) trees.push({ kind: 'tree', x: -14 + i * 38 + (r % 2) * 16, y: WALL[0] + r * 58 + (i % 3) * 7, s: .72 + ((i * 7 + r * 3) % 4) * .08, r: 9, tall: 44, look: (i + r) % 3 });
  trees.sort((a, b) => a.y - b.y);
  return { ...course, lesson: true, things: [...trees, ...course.things], gaps: [{ x: 0, y: EDGE_Y, len: GAP, wob: 2, grace: 22 }, ...course.gaps],
    hazards: [{ kind: 'groomer', lesson: 1, y: GROOMERS, x: -140, len: 60, side: 1 }, ...course.hazards] };
}
// After a fall in the snow the same exercise comes again
export const restart = y => y < RIGHT ? LEFT : y < JUMP ? RIGHT : JUMP;

// What to say right now: {text, arrow -1 or 1, count}
export function say(s, holding) {
  const y = s.y; if (y > 500) return null;
  if (s.mode === 'crash') return { text: 'Oops! Once more' };
  if (s.mode === 'fall') return { text: 'Too late!' };
  if (y > EDGE_Y + GAP) return y < 0 ? { text: s.mode === 'air' ? 'Perfect!' : holding ? 'Perfect!' : 'Press again to steer' } : { text: 'Now outrun the paparazzo!' };
  if (s.mode === 'air') return { text: y > EDGE_Y - 90 ? 'Perfect!' : 'Hold on, not yet!' };
  if (!holding) return { text: 'Press and hold again' };
  if (y < LEFT) return { text: 'Good! Keep holding' };
  if (y < WALL[1] + 60) return s.x < -62 ? { text: 'Nice! Stay there' } : { text: 'Drag your finger left', arrow: -1 };
  if (y < RIGHT) return { text: 'Nice!' };
  if (y < GROOMERS + 90) return s.x > 44 ? { text: 'Great! Stay there' } : { text: 'Drag your finger right', arrow: 1 };
  const t = (EDGE_Y - y) / speedAt(y);
  if (t > 2.76) return Math.abs(s.x) > 110 ? { text: 'Now back to the middle', arrow: -Math.sign(s.x) } : { text: 'Get ready to jump' };
  return t > .36 ? { text: 'Release your finger in', count: Math.min(3, Math.ceil((t - .36) / .8)) } : { text: 'Release!', now: true };
}
