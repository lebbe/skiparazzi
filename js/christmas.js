// The Christmas link. christmas/index.html is a page of its own, because the sites that show a preview read the picture from
// the page itself. It sends people on to the game with #christmas, which is used once: refresh, and the hats are gone.
export const season = (d = new Date()) => d.getMonth() === 11; // December only, every year
export const isChristmasLink = hash => hash === '#christmas';
export function arrived() {
  if (!isChristmasLink(location.hash)) return false;
  history.replaceState(null, '', location.pathname + location.search); return season();
}
