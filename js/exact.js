// Sines and the like that give exactly the same answer in every browser and on the server.
// Math.sin, exp, hypot and ** may differ in the last digit from one browser to the next, and one digit can become a crash further down.
// Only + - * / and Math.sqrt are exact everywhere, so everything the rules need is made of those. Same file in Tea Break.
const HALF = 1.5707963267948966, HI = 1.57079632673412561417, LO = 6.07710050650619224932e-11; // a quarter of a turn, also in two parts

const sine = r => { const q = r * r; let t = r, sum = r; for (let n = 2; n < 20; n += 2) { t *= -q / (n * (n + 1)); sum += t; } return sum; };
const cosine = r => { const q = r * r; let t = 1, sum = 1; for (let n = 1; n < 20; n += 2) { t *= -q / (n * (n + 1)); sum += t; } return sum; };
function turn(x, ahead) { // ahead: quarters of a turn. A cosine is a sine one quarter ahead
  const n = Math.floor(x / HALF + .5), r = (x - n * HI) - n * LO, k = (((n + ahead) % 4) + 4) % 4, v = k % 2 ? cosine(r) : sine(r);
  return k > 1 ? -v : v;
}
export const sin = x => turn(x, 0), cos = x => turn(x, 1);
export const hypot = (x, y) => Math.sqrt(x * x + y * y);
export function exp(x) { // halved until it is small, then squared back up
  let n = 0, t = 1, sum = 1; while (Math.abs(x) > .25) { x /= 2; n++; }
  for (let i = 1; i < 16; i++) { t *= x / i; sum += t; } while (n--) sum *= sum; return sum;
}
export function atan2(y, x) {
  if (!x && !y) return 0; if (x < 0) return atan2(y, -x) * -1 + (y < 0 ? -2 : 2) * HALF; if (Math.abs(y) > x) return (y < 0 ? -1 : 1) * HALF - atan2(x, y < 0 ? -y : y) * (y < 0 ? -1 : 1);
  let v = y / x; for (let i = 0; i < 2; i++) v /= 1 + Math.sqrt(1 + v * v);
  const q = v * v; let t = v, sum = v; for (let n = 3; n < 30; n += 2) { t *= -q; sum += t / n; } return sum * 4;
}
