export const VERSION = '0.27.11'; // same as in package.json, checked by the tests

// Browsers may keep old files for a while. Ask the server which version is out, past the cache.
export async function newer() {
  try { const r = await fetch('package.json', { cache: 'no-store' }), v = r.ok && (await r.json()).version; return v && v !== VERSION ? v : ''; } catch { return ''; }
}
// Fetch every file afresh, then start again
export async function update() {
  const mine = performance.getEntriesByType('resource').map(e => e.name).filter(u => u.startsWith(location.origin) && /\.(js|css)$/.test(u));
  await Promise.allSettled([location.href.split('#')[0], ...mine].map(u => fetch(u, { cache: 'reload' })));
  location.reload();
}
