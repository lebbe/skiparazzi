import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { RULES } from '../js/daily.js';

// blurt.trade plays every run again with its own copy of these files. If they change, honest players are refused there
// until it has the new ones, so: raise RULES, run `npm run game-rules` in blurt.trade and deploy it first, then put the new fingerprint here.
const FILES = ['tape', 'sim', 'course', 'hazards', 'tutorial', 'salts', 'exact'], KNOWN = { rules: 10, print: '31e0f9a0534d2d44' };
test('the rules have not changed without a new number', () => {
  const h = createHash('sha256'); for (const f of FILES) h.update(readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8').replaceAll('\r\n', '\n'));
  assert.deepEqual({ rules: RULES, print: h.digest('hex').slice(0, 16) }, KNOWN);
});
