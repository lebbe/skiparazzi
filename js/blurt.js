// Accounts and high scores are kept by blurt.trade, the same for every game there. The windows and the rest of the code are loaded from there too, so a game only says what was scored and which lists it has.
// The game must work without it: offline, at another address, or when blurt.trade is down, join() gives null.
const here = globalThis.location?.hostname || '', LOCAL = here === 'localhost', SITE = LOCAL ? 'http://localhost:3000' : 'https://blurt.trade';
export async function join(game, options) {
  if (!LOCAL && !here.endsWith('.blurt.trade')) return null;
  try { const { connect } = await import(`${SITE}/static/games.js`); return await connect(game, options); } catch { return null; }
}
// What the button on the end screen says. places: what onPlaces() was told
export function standing(user, places) {
  const p = places?.find(q => q.improved && q.mine) || places?.find(q => q.mine); if (!user) return 'Log in to join the high scores';
  return !p ? 'High scores' : p.improved ? `You are no. ${p.mine.rank.toLocaleString('en-US')} in the world!` : `High scores: you are no. ${p.mine.rank.toLocaleString('en-US')}`;
}
