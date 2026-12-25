import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { season, isChristmasLink } from '../js/christmas.js';
import { dare } from '../js/flags.js';

const file = f => new URL(`../${f}`, import.meta.url);
test('hats in December only, and again the next year', () => assert.deepEqual([[2026, 10, 30], [2026, 11, 1], [2026, 11, 31], [2027, 0, 1], [2027, 5, 1], [2027, 11, 1]].map(d => season(new Date(...d))), [false, true, true, false, false, true]));
test('the Christmas link is no challenge link, and the other way round', () => { assert.ok(isChristmasLink('#christmas')); assert.ok(!isChristmasLink('#beat-9-day-3')); assert.equal(dare('#christmas', 3), null); });
test('the Christmas page has a share image that exists, and sends people on', () => {
  const page = readFileSync(file('christmas/index.html'), 'utf8'), img = page.match(/og:image" content="[^"]*\/([^"/]+)"/)[1];
  assert.ok(existsSync(file(img)), img); assert.ok(page.includes("location.replace('../#christmas')")); assert.ok(!/http-equiv/i.test(page));
});
