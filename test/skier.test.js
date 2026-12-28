import test from 'node:test';
import assert from 'node:assert/strict';
import Skier from '../js/skier.js';

test('the arms stay quiet from one turn to the next, and only the legs work', () => {
  for (const tuck of [0, 1]) {
    const all = [-1, -.7, -.35, 0, .35, .7, 1].map(steer => Skier.live({ steer, tuck, low: 0 })), span = f => { const v = all.map(f); return Math.max(...v) - Math.min(...v); };
    assert.ok(span(o => o.handRx - o.handLx) < 1, 'the hands keep their distance'); assert.ok(all.every(o => Math.abs(o.handLy - o.handRy) < 1), 'and are level');
    assert.ok(span(o => o.handLy - o.hip) < 12, 'and at the same height'); assert.ok(span(o => o.heading) > 140);
  }
});
