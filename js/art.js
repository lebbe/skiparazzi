// Small drawing kit: thick outlines, flat colours. Shared by the game and the photos.
export const INK = '#1c1235', R = Math.PI / 180;
const kept = new Map();
export const P = d => { let p = kept.get(d); if (!p) { if (kept.size > 900) kept.clear(); kept.set(d, p = new Path2D(d)); } return p; };
export const shape = (c, d, f, w = 12) => { const p = typeof d === 'string' ? P(d) : d; if (w) { c.lineWidth = w; c.strokeStyle = INK; c.stroke(p); } if (f) { c.fillStyle = f; c.fill(p); } };
export const flat = (c, d, f) => shape(c, d, f, 0);
export const line = (c, d, s, w) => { c.lineWidth = w; c.strokeStyle = s; c.stroke(P(d)); };
export const oval = (c, x, y, rx, ry, f, w = 12, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, 7); if (w) { c.lineWidth = w; c.strokeStyle = INK; c.stroke(); } if (f) { c.fillStyle = f; c.fill(); } };
export const put = (c, x, y, k, a, fn, flip = 1) => { c.save(); c.translate(x, y); c.rotate(a * R); c.scale(k * flip, k); fn(); c.restore(); };
export const limb = (c, pts, f, w = 12, o = 10) => { const d = 'M' + pts.map(q => q.join(' ')).join('L'); line(c, d, INK, w + o); line(c, d, f, w); };
export const words = (c, t, x, y, size, f = '#fff', font = '"Lilita One",sans-serif', max = 900) => { do c.font = `${size}px ${font}`; while (c.measureText(t).width > max && --size > 12); c.lineWidth = size * .22; c.strokeStyle = INK; c.strokeText(t, x, y); c.fillStyle = f; c.fillText(t, x, y); };
