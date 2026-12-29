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

test('the swimwear stays on the hips, in every pose there is between standing, turning, crouching, jumping and landing', () => {
  const steps = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), poses = []; let most = 0, least = 99, jump = 0;
  for (const steer of steps(-1, 1, 20)) {
    for (const low of steps(0, 1, 5)) poses.push(steps(0, 1, 20).map(tuck => ({ steer, tuck, low })));
    for (const tuck of [0, 1]) { poses.push(steps(0, .66, 40).map(at => ({ steer, tuck, at, airT: .66 }))); poses.push(steps(1, 0, 20).map(landed => ({ steer, tuck, low: 0, landed }))); }
  }
  for (const who of ['her', 'him']) for (const row of poses) { let last; for (const o of row) {
    const hem = Skier.build(Skier.live(o), { who }).hem, now = hem.flatMap(h => [h.xa, h.xb]);
    for (const x of now) { most = Math.max(most, Math.abs(x)); least = Math.min(least, Math.abs(x)); }
    if (last) now.forEach((x, i) => { jump = Math.max(jump, Math.abs(x - last[i])); }); last = now;
  } }
  assert.ok(most <= 30, `out on the thigh: ${most}`); assert.ok(least > 18, `short of the hip: ${least}`); assert.ok(jump < 10, `it jumps: ${jump}`);
});

test('the swimwear stays level on the hips when only the body leans far over, as in the snowball war', () => {
  for (const who of ['her', 'him']) for (const lean of [-33, -30, 30, 33]) {
    const { hem, tilt } = Skier.build({ ...Skier.POSES.pose, gear: 0, heading: 0, hip: 74, hipX: 0, twist: 0, stance: 36, footLx: -8, footRx: 8, knee: 16, kneeUp: 8, lean }, { who });
    assert.ok(Math.abs(tilt) < 5, `${who} leans ${lean}, and the swimwear ${tilt}`);
    for (const x of hem.flatMap(h => [h.xa, h.xb])) assert.ok(Math.abs(x) > 18 && Math.abs(x) <= 36, `${who}, lean ${lean}: ${x}`);
  }
});
