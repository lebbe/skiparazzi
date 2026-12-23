// Finds, for every day, the first draw of the course that the test skier gets down unharmed, and writes js/salts.js.
// Run `npm run salts` after any change to sim.js, course.js or hazards.js. Usage: node tools/salts.mjs [days]
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { findSalt } from '../js/course.js';

if (!isMainThread) { const out = []; for (let d = workerData.from; d <= workerData.days; d += workerData.step) out.push([d, findSalt(d)]); parentPort.postMessage(out); }
else {
  const days = +process.argv[2] || 730, n = availableParallelism(), all = Array(days);
  await Promise.all(Array.from({ length: n }, (_, i) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { from: i + 1, step: n, days } }); w.on('error', no); w.on('message', m => { for (const [d, s] of m) all[d - 1] = s; ok(); }); })));
  if (all.some(s => s < 0 || s > 35)) throw new Error('No safe course for day ' + (all.findIndex(s => s < 0 || s > 35) + 1));
  writeFileSync(new URL('../js/salts.js', import.meta.url), `// Made by tools/salts.mjs: one character per day, saying which draw of that day's course is safe.\nexport const SALTS = '${all.map(s => s.toString(36)).join('')}';\n`);
  console.log(`${days} days, ${all.filter(Boolean).length} needed another draw, worst ${Math.max(...all)}`);
}
