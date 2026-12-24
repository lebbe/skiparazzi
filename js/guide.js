// How to get each photo, in plain words. No secrets here: if it isn't true, it's a bug.
import { ENDINGS, FEATS, FOR_STUNTS, TOTAL, luck } from './endings.js';
import { STUNTS } from './stunts.js';
import { ALL, hazardsFor } from './hazards.js';
import { dayNumber } from './daily.js';
import { HEAT, SPEEDING, FINISH } from './sim.js';

const m = y => `${(y / 10).toLocaleString('en-US')} m`;
const HOW = {
  slope: 'Get caught by a paparazzo on open snow, before any of the day\'s hazards has knocked you over.',
  snow: 'Crash into a tree or a rock, and get caught before you are back on your feet.',
  gap: 'Fall into a crevasse.',
  bar: 'Crash into a table, a barrel or a tuba player at the après-ski bar, then get caught.',
  boarders: 'Get knocked over by the snowboard gang, then get caught.',
  disguise: 'Let a paparazzo dressed as a tree or a snowman take your picture.',
  plow: 'Get knocked over by the snowplough tourists, then get caught.',
  hooks: 'Get hooked by the runaway ski lift, then get caught.',
  dog: 'Let the St Bernard catch you and lick you, then get caught.',
  groomer: 'Get flattened by the snow groomer, then get caught.',
  cannon: 'Crash into the snow cannon, or into anything else while it blows you sideways. Then get caught.',
  influencer: 'Get knocked over by an influencer or her selfie stick, then get caught.',
  live: 'Ski or jump into the picture an influencer is sending live. The run ends there.',
  school: 'Crash into the ski school, then get caught.',
  sauna: 'Crash into the sauna club, their hut or their ice hole, then get caught.',
  snowball: 'Get hit in the snowball war, or crash into a fort. Then get caught.',
  speed: `Crash at full speed after ${m(SPEEDING)}, then get caught.`,
  tutorial: 'Play the tutorial and let go too late, so you fall into the crevasse.',
  stars: 'Collect all 40 stars in one run. They are all before the finish.',
  beers: 'Collect every beer in one run, on a day with the après-ski bar.',
  togo: 'Collect at least half of the beers in one run, on a day with the après-ski bar.',
  finish: `Reach the finish at ${m(FINISH)}.`,
  clean: `Reach the finish at ${m(FINISH)} without falling once. The lift counts as a fall, the dog does not.`,
  hot: `Keep x5 for ${HEAT} seconds without a break. Do something that scores at least every four seconds.`,
  any: 'Pure luck.',
  all: `Have all the other ${TOTAL - 1 - FOR_STUNTS.length} photos that are not for stunts.`
};
const percent = p => p === 0 ? '0%' : p < .01 ? 'under 1%' : `${Math.floor(p * 100)}%`;
function when(kind, day) { // the next day this hazard is out
  for (let d = day; d < day + 40; d++) if (hazardsFor(d).includes(kind)) return d === day ? 'It is on the mountain today.' : d === day + 1 ? 'Not today, but tomorrow.' : `Next time: in ${d - day} days.`;
  return '';
}
// Lines of text for one photo
export function howTo(e, album = {}, day = dayNumber(), records = {}) {
  if (e.stunt) {
    const q = STUNTS[e.stunt], n = e.step === 1 ? q.few : q.many, out = [q.how, e.step < 3 ? `Do it ${n} times in one run.` : `Do it ${n} times in one run, and reach the finish at ${m(FINISH)}. Those after the finish count too.`];
    if (ALL.includes(e.stunt)) out.push(when(e.stunt, day)); out.push(records[e.stunt] ? `Your record: ${records[e.stunt]}.` : 'You have not done it yet.'); return out;
  }
  const out = [HOW[e.cause]], kin = ENDINGS.filter(q => q.cause === e.cause), kind = ALL.includes(e.cause) ? e.cause : e.cause === 'live' ? 'influencer' : e.cause === 'beers' || e.cause === 'togo' ? 'bar' : '';
  if (kind) out.push(when(kind, day));
  if (ALL.includes(e.cause) && e.cause !== 'disguise') out.push('It must be the last thing that stopped you.');
  if (e.cause === 'any') out.push(`The chance grows with your album. Right now: ${percent(luck(album))} each run, shared by ${kin.length} lucky photos.`);
  else if (e.id === 'plain') out.push('The first one most people get.');
  else if (kin.length > 1) { const left = kin.filter(q => !album[q.id]).length; out.push(`This gives one of ${kin.length} photos${left && left < kin.length ? `. You have ${kin.length - left} of them` : ''}. New ones come first.`); }
  if (FEATS.includes(e.id)) out.push('This takes skill, so it goes before the ordinary photos.');
  return out;
}
export const RULES_OF_ALBUM = [
  'Every run gives you one photo.',
  'What stopped you, and what you managed, decide which photos you can get.',
  'A photo you don\'t have goes before one you do.',
  `The finest feat goes first: ${[...FEATS].reverse().map(id => ENDINGS.find(e => e.id === id)).filter(e => !e.stunt).map(e => e.name).join(', ')}.`,
  'Stunts have three photos each: bronze for a few in one run, silver for many, gold for many and the finish.',
  'Otherwise you get the most common one. Lucky photos come last.',
  'The very last photo comes when you have all the others. It does not wait for the stunts.'
];
