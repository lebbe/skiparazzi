import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isComputer, words, MOUSE_WORDS } from '../js/device.js';

const MOUSE = () => ({ matches: true }), TOUCH = () => ({ matches: false }), nav = (userAgent, maxTouchPoints = 0) => ({ userAgent, maxTouchPoints });
test('a computer is only what is surely a computer', () => {
  const WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)';
  for (const n of [nav(WIN), nav(WIN, 10), nav(MAC), nav('Mozilla/5.0 (X11; Linux x86_64)')]) assert.equal(isComputer(n, MOUSE), true, n.userAgent);
  for (const n of [nav(WIN, 10), nav(MAC)]) assert.equal(isComputer(n, TOUCH), false);
  for (const n of [nav(MAC, 5), nav('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 5), nav('Mozilla/5.0 (Linux; Android 15)', 5), nav(''), undefined]) assert.equal(isComputer(n, MOUSE), false);
  assert.equal(isComputer(nav(WIN), undefined), false);
});
test('the tutorial never speaks of a finger on a computer, and is unchanged on a phone', () => {
  const said = [...readFileSync(new URL('../js/tutorial.js', import.meta.url), 'utf8').matchAll(/text: [^}]*/g)].flatMap(m => [...m[0].matchAll(/'([^']+)'/g)].map(q => q[1])); assert.ok(said.length > 10);
  for (const t of said) { assert.doesNotMatch(words(t, true), /finger|thumb|touch|press|drag|tap/i); assert.equal(words(t, false), t); }
  for (const t of Object.keys(MOUSE_WORDS)) assert.ok(said.includes(t), t);
});
