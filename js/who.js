// Her or him. One choice for the whole game: the album is shared, and every picture and text follows the one who is on.
import Skier from './skier.js';

const heard = [];
export const isHim = () => Skier.star.who === 'him';
export const other = () => isHim() ? 'her' : 'him';
export const onSwitch = fn => heard.push(fn);
export function setWho(who) { Skier.star.who = who === 'him' ? 'him' : 'her'; for (const fn of heard) fn(Skier.star.who); }

// Texts are written, and stored, as if it were her. These are the ones that change with him; all others fit both.
export const HIS = {
  'The snowwoman': 'The snowman', 'Snow woman spotted!': 'Abominable abs spotted!', 'She gave us the cold shoulder': 'He gave us the cold shoulder',
  'Ice queen meets ice': 'Ice king meets ice', 'Fly girl finally framed': 'Fly guy finally framed', 'The camera loves her': 'The camera loves him', 'Bikini blonde in piste panic': 'Hunk in trunks in piste panic',
  'Cover girl': 'Cover boy', 'She made the front page': 'He made the front page', 'SHE RAN.': 'HE RAN.',
  'Who gave her the keys?': 'Who gave him the keys?', 'She only stopped to ask the way': 'He only stopped to ask the way', 'She just needed directions': 'He refused to ask for directions',
  'Two million likes, wrong blonde': 'Two million likes, wrong blond', 'New girl is tall for her age': 'New boy is tall for his age', 'She was about to say something': 'He was about to say something',
  'She finally lost him': 'He finally shook him off', 'She didn\'t even make it to the start line': 'He didn\'t even make it to the start line', 'He ran out of film. She did not stop.': 'One ran out of film. One did not stop.'
};
export const tell = text => isHim() && HIS[text] || text;

// Head and shoulders of either of them, for the buttons
export function portrait(cv, who) {
  const c = cv.getContext('2d'), k = cv.width / 104; c.clearRect(0, 0, cv.width, cv.height); Skier.draw(c, { ...Skier.POSES.glide, gear: 0, head: who === 'him' ? -4 : 4, hairUp: 8 }, cv.width / 2, cv.height / 2 + (who === 'him' ? 217 : 206) * k, 237 * k, { line: 5, who });
}
