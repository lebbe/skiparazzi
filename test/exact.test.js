import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sin, cos, exp, hypot, atan2 } from '../js/exact.js';

const near = (a, b, what) => assert.ok(Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(b)), `${what}: ${a} is not ${b}`);
test('the exact sums agree with the browser\'s own', () => {
  for (let x = -400; x < 400; x += .0371) { near(sin(x), Math.sin(x), `sin ${x}`); near(cos(x), Math.cos(x), `cos ${x}`); }
  for (let x = -6; x < 3; x += .0071) near(exp(x), Math.exp(x), `exp ${x}`);
  for (let a = -3.1; a < 3.14; a += .0113) for (const r of [.01, 1, 400]) near(atan2(r * Math.sin(a), r * Math.cos(a)), Math.atan2(r * Math.sin(a), r * Math.cos(a)), `atan2 ${a}`);
  for (const [y, x] of [[0, 1], [0, -1], [1, 0], [-1, 0], [0, 0]]) near(atan2(y, x), Math.atan2(y, x), `atan2 ${y} ${x}`); near(hypot(3, -4), 5, 'hypot');
});
// A new Math.sin here would work on this machine and still get honest players refused on another
const RULES = ['exact', 'sim', 'course', 'hazards', 'tutorial', 'tape', 'salts'];
test('the rules use nothing that differs between browsers', () => {
  for (const f of RULES) {
    const code = readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8').replace(/\/\/.*/g, '');
    assert.doesNotMatch(code, /Math\.(?!imul|floor|ceil|round|abs|min|max|sign|sqrt|trunc|PI\b)\w+|\*\*|\bDate\b|performance|toLocale/, f);
  }
});
