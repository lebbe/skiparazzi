// What she can do for points, counted through the run, and what it takes to get the photos for it.
// few and many: enough for the first and the second photo. The third takes many, and the finish. What she does after the finish counts too.
const often = { few: 5, many: 10 }, some = { few: 3, many: 6 }, rare = { few: 2, many: 3 };
// rare is also for those that come often enough, but are hard to do: the snowplough tourists, the tables, the lift hooks and the snowballs.
export const STUNTS = {
  near: { ...often, name: 'close calls', how: 'Ski past a tree or a rock with a hair to spare.' },
  tree: { ...often, name: 'tree hops', how: 'Jump right over a tree.' },
  table: { ...rare, name: 'table dances', how: 'Jump over a table at the après-ski bar.' },
  plow: { ...rare, name: 'polite overtakings', how: 'Pass close to a snowplough tourist without touching.' },
  hooks: { ...rare, name: 'dodged hooks', how: 'Pass close to a hook on the runaway ski lift.' },
  boarders: { ...some, name: 'dodged snowboarders', how: 'Pass close to one of the snowboard gang.' },
  sauna: { ...some, name: 'towels', how: 'Pass close to someone from the sauna club without touching.' },
  snowball: { ...rare, name: 'dodged snowballs', how: 'Pass close to a snowball in the snowball war.' },
  blur: { ...some, name: 'blurred photos', how: 'Be in the air when a paparazzo takes his picture from close by.' },
  far: { ...some, name: 'shots from too far', how: 'Be just out of range when a paparazzo takes his picture.' },
  ramp: { ...rare, name: 'big jumps', how: 'Ski over a ramp without jumping.' },
  pop: { ...rare, name: 'perfect pops', how: 'Let go right at the edge of a ramp.' },
  gap: { ...rare, name: 'crevasses', how: 'Jump over a crevasse.' },
  groomer: { ...rare, name: 'dodged groomers', how: 'Pass close to the snow groomer.' },
  influencer: { ...rare, name: 'dodged live streams', how: 'Pass close to an influencer without getting in the picture.' },
  dog: { ...rare, name: 'licks', how: 'Let the St Bernard catch you.' },
  school: { ...rare, name: 'pupils passed', how: 'Pass close to someone from the ski school without touching.' }
};
export const stepsOf = (k, n, finished) => { const q = STUNTS[k]; return n < q.few ? 0 : n < q.many ? 1 : finished ? 3 : 2; };
// The count to show while skiing: how many so far, and the next goal while there is one
// The count that goes with the points while skiing: how far it is to the next photo she lacks. Nothing when she has them all, or has done enough.
export function tally(k, n, album = {}) {
  const { few, many } = STUNTS[k], lacks = i => !album[k + i]; return lacks(1) && n <= few ? `${n}/${few}` : (lacks(2) || lacks(3)) && n <= many ? `${n}/${many}` : '';
}
// How the points of a run add up: every trick with its count, its points, and its points with the multiplier. The rest is distance.
export function bill(s) {
  const say = t => t.toLowerCase().replace(/!$/, '').replace(/(^|! )(.)/g, (m, a, b) => a + b.toUpperCase()), rows = Object.entries(s.sums).map(([k, t]) => ({ name: say(k), ...t })).sort((a, b) => b.all - a.all), total = Math.floor(s.score), way = total - rows.reduce((a, r) => a + r.all, 0);
  return { rows, way, plain: rows.reduce((a, r) => a + r.pts, 0) + way, total };
}
export function best(store, s) { const b = store.stunts ||= {}; for (const k in s.did) b[k] = Math.max(b[k] || 0, s.did[k]); }
