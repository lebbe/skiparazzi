/* Skiparazzi – the paparazzo. Same units and renderers as skier.js (load that first); he is about 165 units tall.
   Body numbers are relative to the hem of his coat, which floats `hip` units above the snow. */
import Skier from './skier.js';

const Paparazzo = ((S) => {
  const C = {
    line: '#1c1235', coat: '#cfae7c', coatShade: '#a9875a', coatLight: '#e4cb9f', hat: '#7a5c4c', hatShade: '#594139', band: '#2f2540',
    scarf: '#6d8060', scarfShade: '#4f6147', skin: '#f0b48c', skinShade: '#d98d6a', nose: '#ea8d74', tash: '#4a2c2a', brow: '#4a2c2a',
    leg: '#4d4866', boot: '#352c4c', glove: '#736c8f', gloveLight: '#9a93b8', cam: '#3b3a55', camLight: '#6b6a8c', metal: '#c5cbe0',
    glass: '#231a44', glassMid: '#3f62c9', glint: '#bdf0ff', ski: '#b8743f', skiLight: '#e0a468', white: '#ffffff', flash: '#fff29a', red: '#ee1c36', snow: '#ffffff', snowShade: '#cfd8ee'
  };
  const R = Math.PI / 180, G = .58, n = v => Math.round(v * 100) / 100, { circ, cap } = S;
  const BASE = {
    heading: 0, hip: 25, hipX: 0, lean: 0, head: 0, headY: 0, stance: 17, footLx: 0, footLy: 0, footRx: 0, footRy: 0, skis: 0, skiL: 0, skiR: 0, pitch: 0,
    camX: 0, camY: -40, camRot: 0, camSize: 1, handLx: -28, handLy: -40, handRx: 28, handRy: -40, hatUp: 0, hatRot: -5, scarfX: 26, scarfY: 12,
    flash: 0, glint: 0, mouth: 'shut', photo: 0, hold: 1, puff: 0, bare: 0
  };
  const P = o => Object.assign({}, BASE, o);
  const POSES = {
    stand: P({}),
    lurk: P({ hip: 20, lean: 17, head: -6, camX: 3, camY: -104, camRot: -9, handLx: -27, handLy: -96, handRx: 32, handRy: -101, hatUp: 17, hatRot: -13, scarfX: -20, scarfY: 16, glint: 1 }),
    snap: P({ hip: 38, lean: -5, camX: 0, camY: -106, camRot: 4, camSize: 1.08, handLx: -33, handLy: -106, handRx: 33, handRy: -103, footLx: -20, footLy: -5, footRx: 22, footRy: -11, hatUp: 34, hatRot: 13, scarfX: 54, scarfY: -22, flash: 1, mouth: 'grin' }),
    chase: P({ hip: 26, lean: 9, hipX: -3, head: -7, skis: 1, stance: 19, skiL: 9, skiR: -9, camX: 13, camY: -30, camRot: 17, handLx: -58, handLy: -96, handRx: 54, handRy: -78, hatUp: 13, hatRot: -17, scarfX: -64, scarfY: -22, mouth: 'open', hold: 0 }),
    // jump clear of his flash and this happens
    pants: P({ hip: 64, lean: 0, head: -4, stance: 15, camX: -8, camY: -34, camRot: 24, handLx: -56, handLy: -88, handRx: 56, handRy: -86, hatUp: 30, hatRot: -16, scarfX: 30, scarfY: 14, mouth: 'open', hold: 0, bare: 1 }),
    gotcha: P({ hip: 26, lean: -6, head: 5, camX: -6, camY: -33, camRot: -8, handLx: -33, handLy: -30, handRx: 50, handRy: -112, hatRot: -9, scarfX: 24, scarfY: 14, mouth: 'grin', photo: 1, hold: 0 })
  };
  function mix(a, b, t) { const o = {}; for (const k in BASE) o[k] = typeof BASE[k] === 'number' ? a[k] + (b[k] - a[k]) * t : (t < .5 ? a[k] : b[k]); return o; }

  function build(pose, opt = {}) {
    const p = Object.assign({}, BASE, pose), W = opt.line || 4.6, small = !!opt.small, out = [];
    let M = [1, 0, 0, 1, 0, 0];
    const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
    const at = (x, y, deg, fn, k = 1) => { const q = M, c = Math.cos(deg * R) * k, s = Math.sin(deg * R) * k; M = mul(M, [c, s, -s, c, x, y]); fn(); M = q; };
    const add = (d, f, s, w) => out.push({ d, f: f || null, s: s || null, w: w || 0, m: M });
    const fill = (d, f) => add(d, f), ink = (d, w = W * .6, s = C.line) => add(d, null, s, w);
    const det = (d, f, s, w) => { if (!small) add(d, f, s, w); };
    const group = list => { for (const [d] of list) add(d, C.line, C.line, W * 2); for (const [d, f] of list) fill(d, f); };
    const star = (r, q, m, o = 0) => { let d = ''; for (let i = 0; i < m * 2; i++) { const l = i % 2 ? r * q : r * (i % 4 ? .78 : 1), t = i * Math.PI / m + o; d += (i ? 'L' : 'M') + n(l * Math.sin(t)) + ' ' + n(-l * Math.cos(t)); } return d + 'Z'; };

    const a = p.heading * R, feet = [-1, 1].map(s => ({
      s, x: s * p.stance * Math.cos(a) + (s < 0 ? p.footLx : p.footRx), y: -s * p.stance * Math.sin(a) * G + (s < 0 ? p.footLy : p.footRy), h: (p.heading + (s < 0 ? p.skiL : p.skiR)) * R
    })).sort((q, r) => q.y - r.y);
    if (p.skis) for (const f of feet) { // far too short skis
      const s = Math.sin(f.h), c = Math.cos(f.h), w = 8, g = (u, v, z = 0) => `${n(f.x + u * s + v * c)} ${n(f.y - 1 + u * c * G - v * s * G - z)}`;
      const d = `M${g(-30, -w)}Q${g(-37, 0)} ${g(-30, w)}L${g(36, w)}Q${g(52, w - 1, 4)} ${g(56, 0, 9)}Q${g(52, -w + 1, 4)} ${g(36, -w)}Z`;
      add(d, C.line, C.line, W * 2); fill(d, C.ski); det(`M${g(-24, 0)}L${g(40, 0)}`, null, C.skiLight, 3.4);
    }
    const bx = p.hipX, by = -p.hip;
    if (p.bare) { // heart-print boxers, trousers round his ankles
      for (const f of feet) group([[cap(bx + f.s * 13, by, 8, f.x, f.y - 12, 6.5), C.skin]]);
      for (const f of feet) det(`M${n(f.x - 3)} ${n(f.y - 24)}l-3 2M${n(f.x + 3)} ${n(f.y - 28)}l3 2`, null, C.tash, 1.8);
      group([[`M${n(bx - 30)} ${n(by - 8)}H${n(bx + 30)}L${n(bx + 33)} ${n(by + 32)}Q${n(bx + 17)} ${n(by + 37)} ${n(bx + 3)} ${n(by + 33)}L${n(bx)} ${n(by + 24)}L${n(bx - 3)} ${n(by + 33)}Q${n(bx - 17)} ${n(by + 37)} ${n(bx - 33)} ${n(by + 32)}Z`, C.white]]);
      for (const [x, y, k] of [[-19, 22, 1.25], [19, 22, 1.25], [0, 15, .8]]) fill(`M${n(bx + x)} ${n(by + y + 6 * k)}C${n(bx + x - 10 * k)} ${n(by + y - 1 * k)} ${n(bx + x - 5 * k)} ${n(by + y - 7 * k)} ${n(bx + x)} ${n(by + y - 2 * k)}C${n(bx + x + 5 * k)} ${n(by + y - 7 * k)} ${n(bx + x + 10 * k)} ${n(by + y - 1 * k)} ${n(bx + x)} ${n(by + y + 6 * k)}Z`, C.red);
      group(feet.map(f => [`M${n(f.x - 14)} ${n(f.y - 4)}Q${n(f.x - 18)} ${n(f.y - 11)} ${n(f.x - 12)} ${n(f.y - 14)}Q${n(f.x - 13)} ${n(f.y - 20)} ${n(f.x)} ${n(f.y - 19)}Q${n(f.x + 13)} ${n(f.y - 20)} ${n(f.x + 12)} ${n(f.y - 14)}Q${n(f.x + 18)} ${n(f.y - 11)} ${n(f.x + 14)} ${n(f.y - 4)}Z`, C.leg]));
      for (const f of feet) { det(`M${n(f.x - 11)} ${n(f.y - 12)}Q${n(f.x)} ${n(f.y - 8)} ${n(f.x + 11)} ${n(f.y - 12)}`, null, C.boot, 2.6); group([[cap(f.x - 2, f.y - 2, 7, f.x + f.s * 7, f.y - 1, 7), C.boot]]); }
    } else for (const f of feet) {
      const kx = bx + f.s * 15, s = Math.sin(f.h), c = Math.cos(f.h);
      group([[cap(kx, by - 8, 11, f.x, f.y - 11, 8.5), C.leg]]);
      group([[cap(f.x - s * 4, f.y - 8, 9, f.x + s * 9 + (p.skis ? 0 : f.s * 5), f.y - 6 + c * 4, 9), C.boot]]);
      det(`M${n(f.x - 4)} ${n(f.y - 12)}h8`, null, C.gloveLight, 2.6);
    }

    at(bx, by, p.lean, () => {
      if (p.flash > .02) at(p.camX, p.camY - 30, 0, () => { add(star(98 * p.flash, .45, 9), C.flash, '#ffd23c', 3); fill(star(70 * p.flash, .5, 9, .17), C.white); });
      // scarf tails blow behind him
      const sx = p.scarfX, sy = p.scarfY, k = sx < 0 ? -1 : 1, tail = (x, y, w) => `M${n(k * 8)} -78C${n(sx * .4)} ${n(-86 + y * .2)} ${n(sx + k * 8 + x)} ${n(-74 + y * .4)} ${n(sx + k * 24 + x)} ${n(-70 + y)}L${n(sx + k * 17 + x)} ${n(-70 + y + w)}C${n(sx + x)} ${n(-60 + y * .5)} ${n(sx * .4)} ${n(-66 + y * .2)} ${n(k * 6)} -62Z`;
      group([[tail(-k * 6, sy + 15, 13), C.scarfShade], [tail(4 * k, sy, 14), C.scarf]]);

      // trench coat
      const coat = 'M0 -80C16 -81 28 -76 34 -62C42 -45 47 -22 45 0C44 7 22 10 0 10C-22 10 -44 7 -45 0C-47 -22 -42 -45 -34 -62C-28 -76 -16 -81 0 -80Z';
      add(coat, C.line, C.line, W * 2); fill(coat, C.coat);
      det('M34 -62C42 -45 47 -22 45 0C44 5 34 8 22 9C33 -12 33 -40 24 -73C29 -71 32 -67 34 -62Z', C.coatShade);
      det('M-29 -62C-36 -47 -40 -30 -40 -14', null, C.coatLight, 4);
      ink('M2 -62C5 -40 5 -14 3 9', W * .55);
      fill('M-43.5 -31Q0 -20 43.5 -31L45 -19Q0 -8 -45 -19Z', C.coatShade); ink('M-43.5 -31Q0 -20 43.5 -31M-45 -19Q0 -8 45 -19', W * .55);
      det('M-7 -28h16v15h-16Z', C.metal, C.line, 2.6); det('M-9 -47a2.8 2.8 0 1 0 .1 0ZM14 -47a2.8 2.8 0 1 0 .1 0ZM-9 -4a2.8 2.8 0 1 0 .1 0ZM14 -4a2.8 2.8 0 1 0 .1 0Z', C.line);
      const lap = 'M-4 -58L-25 -52L-20 -73ZM8 -58L27 -52L21 -73Z'; fill(lap, C.coatLight); ink(lap, W * .5);

      // head
      at(0, -92 + p.headY, p.head, () => {
        const face = 'M-23 -6C-23 -24 23 -24 23 -6C25 9 18 24 0 24C-18 24 -25 9 -23 -6Z';
        group([[circ(-23, 1, 6, 7), C.skinShade], [circ(23, 1, 6, 7), C.skinShade], [face, C.skin]]);
        det('M23 -6C25 9 18 24 0 24C12 19 17 8 15 -16C20 -14 23 -11 23 -6Z', C.skinShade);
        for (const s of [-1, 1]) { fill(circ(s * 8.5, -4, 5.6, 6.4), C.white); ink(circ(s * 8.5, -4, 5.6, 6.4), 2); fill(circ(s * 8.5 + 1.2, -3, 2.6, 3.2), C.line); ink(`M${s * 3} -10.5L${s * 15} ${p.mouth === 'open' ? -16 : -13.5}`, 4.4, C.brow); }
        if (p.mouth === 'open') { add('M-9 12Q0 8 9 12Q9 23 0 23Q-9 23 -9 12Z', '#5a1330', C.line, 2.4); det(circ(0, 20, 4, 2), '#e0687a'); }
        else if (p.mouth === 'grin') { add('M-12 11Q0 15 12 11Q10 21 0 21Q-10 21 -12 11Z', C.white, C.line, 2.4); det('M-4.5 13v7M4.5 13v7', null, C.line, 1.3); }
        const tash = 'M0 7C-5 3 -12 5 -14 10C-16 13 -20 12 -21 9C-22 18 -8 19 0 12C8 19 22 18 21 9C20 12 16 13 14 10C12 5 5 3 0 7Z';
        add(tash, C.tash, C.line, 2.2);
        add(circ(0, 2, 7, 6), C.nose, C.line, W * .55); det(circ(-2, .4, 2, 1.6), '#ffc2ab');
        // hat
        at(0, -19 - p.hatUp, p.hatRot, () => {
          const crown = 'M-20 0C-21 -14 -20 -27 -12 -29C-6 -30 -4 -25 0 -25C4 -25 6 -30 12 -29C20 -27 21 -14 20 0Z', brim = 'M-35 -1C-30 -7 -16 -6 0 -6C16 -6 30 -7 35 -1C37 5 18 8 0 8C-18 8 -37 5 -35 -1Z';
          group([[crown, C.hat], [brim, C.hat]]); det('M20 -2C21 -14 20 -27 12 -29C10 -29.5 8 -29 7 -28C13 -20 13 -10 12 -2Z', C.hatShade);
          fill('M-20.4 -6Q0 -1 20.4 -6L20.6 -13Q0 -8 -20.6 -13Z', C.band); ink('M-35 -1C-30 -7 -16 -6 0 -6C16 -6 30 -7 35 -1', W * .5); det('M30 2C20 7 4 7.5 -8 7', null, C.hatShade, 3);
          add('M9 -8L17 -25L27 -20L19 -4Z', '#fffdf2', C.line, 2.2); det('M16.5 -17l5.5 2.6M14.5 -12.6l5.5 2.6', null, C.red, 2);
        });
      });
      // scarf round the neck
      group([['M-23 -76C-14 -68 14 -68 23 -76C27 -70 25 -61 20 -59C9 -54 -9 -54 -20 -59C-25 -61 -27 -70 -23 -76Z', C.scarf]]);
      det('M-17 -61C-8 -57 8 -57 18 -61', null, C.scarfShade, 3.6);

      // camera
      const cx = p.camX, cy = p.camY, face = p.hold > .5;
      if (cy > -70) ink(`M-17 -70Q${n(cx - 26)} ${n(cy - 20)} ${n(cx - 25)} ${n(cy - 6)}M17 -70Q${n(cx + 26)} ${n(cy - 20)} ${n(cx + 25)} ${n(cy - 6)}`, 3.4);
      const arm = s => {
        const L = s < 0, x0 = s * 31, y0 = -60, A = 27, B = 27; let x2 = L ? p.handLx : p.handRx, y2 = L ? p.handLy : p.handRy, dx = x2 - x0, dy = y2 - y0, d = Math.hypot(dx, dy);
        if (d > A + B - 1) { const q = (A + B - 1) / d; x2 = x0 + dx * q; y2 = y0 + dy * q; dx *= q; dy *= q; d = A + B - 1; }
        const e = Math.atan2(dy, dx) - s * Math.acos(Math.max(-1, Math.min(1, d / (2 * A)))) * (dy < 0 ? -1 : 1), ex = x0 + A * Math.cos(e), ey = y0 + A * Math.sin(e);
        const up = cap(x0, y0, 11, ex, ey, 10), lo = cap(ex, ey, 10, x2, y2, 8.5);
        const u = Math.hypot(x2 - ex, y2 - ey) || 1, ux = (x2 - ex) / u, uy = (y2 - ey) / u, cuff = cap(x2 - uy * 5, y2 + ux * 5, 5, x2 + uy * 5, y2 - ux * 5, 5), hx = x2 + ux * 8, hy = y2 + uy * 8;
        if (!L && p.photo) at(hx + 3, hy - 20, 9, () => { add('M-17 -20h34v40h-34Z', '#fffdf8', C.line, W * 1.1); fill('M-13 -16h26v24h-26Z', '#6a4fd0'); fill('M-13 1Q0 -3 13 1V8H-13Z', C.white); fill(circ(0, -5, 6), '#ffd84a'); fill('M-4 -4h8v9h-8Z', C.red); });
        group([[up, C.coat], [lo, C.coat]]); group([[circ(hx, hy, 8.4), C.glove], [cuff, C.coatShade]]); det(`M${n(hx - 4)} ${n(hy - 3)}q3 -3 6 -1.6`, null, C.gloveLight, 2.6);
        fill(cap(s * 25, -57, 7, x0, y0, 8), C.coat);
      };
      if (!face) { arm(-1); arm(1); }
      at(cx, cy, p.camRot, () => {
        group([['M-15 -36h30q3 0 3 3v12h-36v-12q0 -3 3 -3Z', C.camLight], ['M-24 -20h48q6 0 6 6v28q0 6 -6 6h-48q-6 0 -6 -6v-28q0 -6 6 -6Z', C.cam]]);
        fill('M-13 -33h26v9h-26Z', p.flash > .02 ? C.white : C.metal); det('M-30 -9h60', null, C.camLight, 3); fill(circ(23, -14.5, 3.2), C.red);
        add(circ(0, 3, 18.5), C.camLight, C.line, W); add(circ(0, 3, 13), C.glass, C.line, W * .5); det('M-9 8A11 11 0 0 0 10 7A14 14 0 0 1 -9 8Z', C.glassMid);
        fill(circ(-4.5, -2, 3.6), C.glint); det(circ(4, 7, 1.8), C.glint);
        if (p.glint > .02) at(9, -8, 0, () => { add(star(19 * p.glint, .2, 4), C.white, small ? C.line : C.flash, small ? 3 : 2); });
      }, p.camSize);
      if (face) { arm(-1); arm(1); }
    });
    return out;
  }
  // One call per frame while he chases: heading in degrees, time in seconds
  function chase({ heading = 0, time = 0 }) {
    const o = Object.assign({}, POSES.chase, { heading }), f = Math.sin(time * 13), g = Math.sin(time * 8);
    o.lean += heading * .16; o.hip += f * 1.6; o.handLx += f * 9; o.handLy += g * 7; o.handRy += f * 10; o.camRot += g * 14; o.camX += g * 5; o.hatUp += f * 3; o.scarfY += g * 9; o.scarfX = heading > 0 ? -64 : 64; return o;
  }
  const small = { small: true, line: 6.4 };
  return { C, BASE, POSES, mix, chase, build, toSVG: (q, o) => S.svgOf(build(q, o)), draw: (ctx, q, x, y, k, o) => S.paint(ctx, build(q, o || (k < .43 ? small : {})), x, y, k) };
})(Skier);
export default Paparazzo;
