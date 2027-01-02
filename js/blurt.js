// Accounts and high scores are kept by blurt.trade, the same for every game there. The windows, the scores on this device and the rest of the code are loaded from there too, so a game only says what was scored and which lists it has.
// The game must work without it: offline, at another address, or when blurt.trade is down, join() gives null.
const here = globalThis.location?.hostname || '', LOCAL = here === 'localhost', SITE = LOCAL ? 'http://localhost:3000' : 'https://blurt.trade';
export async function join(game, options) {
  if (!LOCAL && !here.endsWith('.blurt.trade')) return null;
  try { const { connect } = await import(`${SITE}/static/games.js`); return await connect(game, options); } catch { return null; }
}
