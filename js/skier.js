/* Skiparazzi – the star. One rig, two renderers (canvas for the game, SVG for the Polaroid).
   Units: 0,0 is the snow between her boots, y is negative upwards, she is about 237 units tall.
   heading: degrees, 0 = straight down the screen, positive = towards screen right. */
const Skier = (() => {
  const C = {
    line: '#1c1235', skin: '#ffc793', skinShade: '#ee9a6b', hair: '#ffd84a', hairShade: '#f0a621', hairLight: '#fff0a0',
    red: '#ee1c36', redShade: '#b20c35', white: '#ffffff', whiteShade: '#cfd8ee',
    lens: '#ff8a1f', lensTop: '#7a1fa8', lensMid: '#f0367a', boot: '#3436a8', bootLight: '#5a63e0', buckle: '#ffe14d',
    ski: '#12c4c9', skiLight: '#a9fff2', lip: '#d3123f', mouth: '#6b0f2f', pole: '#8fa0c4', snow: '#ffffff'
  };
  const R = Math.PI / 180, G = 0.58; // G = how much the ground plane is flattened by the camera
  const n = v => Math.round(v * 100) / 100;

  // Every number below can be animated. Hands are relative to the pelvis, feet relative to the snow.
  const BASE = {
    heading: 0, hip: 102, hipX: 0, lean: 0, twist: 0, head: 0, look: 0, rot: 0,
    footLx: 0, footLy: 0, footRx: 0, footRy: 0, stance: 16, skiL: 0, skiR: 0, pitchL: 0, pitchR: 0, knee: 5, kneeUp: 0,
    handLx: -64, handLy: -9, handRx: 64, handRy: -9, poleL: -20, poleR: 20,
    hairX: 0, hairUp: 0, glasses: 0, mouth: 'smile', stars: 0, puff: 0, gear: 1, mohawk: 0, poles: 1, hat: 1, vest: 0, tail: 1,
    fold: 0, flex: 0, edge: 0, arm: 0, back: 0, quiet: 0 // how real skiers move, see STANCE below. All 0 in the photos
    // tail: 0 tucks the loose hair away, inside a helmet; hat: 0 when something else sits on her head; vest: { a, b, whistle }, its two colours
  };
  const P = o => Object.assign({}, BASE, o);
  const POSES = {
    glide: P({}),
    left: P({ heading: -42, lean: -9, hipX: 7, hip: 98, head: 6, look: -.7, twist: -.5, handLx: -58, handLy: -2, handRx: 71, handRy: -40, poleL: 8, poleR: 38, hairX: 20, hairUp: 12, knee: 8 }),
    right: P({ heading: 42, lean: 9, hipX: -7, hip: 98, head: -6, look: .7, twist: .5, handLx: -71, handLy: -40, handRx: 58, handRy: -2, poleL: -38, poleR: -8, hairX: -20, hairUp: 12, knee: 8 }),
    brake: P({ heading: 76, lean: -8, hipX: -5, hip: 94, head: 6, look: -.2, handLx: -81, handLy: -30, handRx: 73, handRy: -12, poleL: -52, poleR: 40, hairX: 18, hairUp: 14, knee: 10, mouth: 'grit', puff: 1 }),
    jump: P({ hip: 112, lean: 4, head: -4, footLx: -9, footLy: -15, footRx: 9, footRy: -8, skiL: -15, skiR: 15, pitchL: 5, pitchR: 5, handLx: -71, handLy: -101, handRx: 73, handRy: -93, poleL: -72, poleR: 72, hairX: -6, hairUp: 62, mouth: 'open', knee: 8 }),
    trick: P({ hip: 118, lean: -8, head: 8, footLx: -36, footLy: -30, footRx: 36, footRy: -26, skiL: -38, skiR: 38, pitchL: 22, pitchR: 22, handLx: -68, handLy: -116, handRx: 84, handRy: -63, poleL: -110, poleR: 84, hairX: 14, hairUp: 70, mouth: 'open', knee: 6 }),
    crash: P({ hip: 25, lean: -7, head: 13, look: .2, footLx: -42, footLy: 6, footRx: 42, footRy: 2, kneeUp: 17, skiL: -58, skiR: 62, pitchL: 38, pitchR: 30, handLx: -71, handLy: 14, handRx: 71, handRy: -101, poleL: -84, poleR: 118, hairX: 10, hairUp: 26, glasses: 13, mouth: 'oh', stars: 1, puff: 1, knee: 3 }),
    pose: P({ heading: 24, hip: 108, hipX: 8, lean: -7, twist: .3, head: 9, look: -.2, handLx: -31, handLy: -12, handRx: 53, handRy: -126, poleL: -30, poleR: 162, hairX: -12, hairUp: 4, knee: 5 })
  };
  // How she skis in the game. Seen from the front, as from further down the hill:
  // - fold: she bends forward at the hips, so the back gets short and the head comes down in front of the chest
  // - flex: ankles and knees bend forwards over the skis, with thighs and shins that keep their length
  // - edge: both skis are tipped on the same side, 1 = towards screen right
  // - quiet: relaxed arms, measured from the shoulders, so that his hang as loosely as hers
  // - arm: the arms reach towards us; back: the poles point back, under the arms
  // In a turn the hips go in and the shoulders stay out over the outer ski, which takes the weight: long outer leg, bent inner leg,
  // level head, chest down the hill. The inner ski is a little ahead.
  const S = o => P({ flex: 1, ...o });
  const STANCE = {
    stand: S({ hip: 97, stance: 15, fold: .06, arm: .08, handLx: -62, handLy: -10, handRx: 62, handRy: -10, poleL: -26, poleR: 26 }),
    standTurn: S({ heading: 42, hip: 92, hipX: 13, lean: -4, head: 2, look: .5, fold: .1, edge: .3, stance: 16, footRx: 5, footRy: 3, handLx: -60, handLy: -14, handRx: 54, handRy: -30, poleL: -42, poleR: 6, hairX: -16, hairUp: 10 }),
    standSkid: S({ heading: 74, hip: 88, hipX: 15, lean: -5, head: 3, look: .4, fold: .14, edge: .4, stance: 15, footRx: 6, footRy: 1, handLx: -66, handLy: -18, handRx: 52, handRy: -34, poleL: -50, poleR: 10, hairX: -16, hairUp: 12, mouth: 'grit' }),
    tuck: S({ hip: 56, stance: 29, knee: 14, fold: .92, arm: .42, back: 1, handLx: -11, handLy: -31, handRx: 11, handRy: -31, poleL: -104, poleR: 104, hairUp: 8 }),
    ready: S({ hip: 64, stance: 21, fold: .6, hairUp: 18 }), // straight ahead between two turns: as low as in the turn, but no racing crouch
    carve: S({ heading: 42, hip: 64, hipX: 26, lean: -7, head: 4, look: .5, fold: .6, edge: .4, stance: 21, footRx: 8, footRy: 4, arm: .35, handLx: -58, handLy: -6, handRx: 46, handRy: -26, poleL: -76, poleR: 48, hairX: -20, hairUp: 22 }),
    skid: S({ heading: 74, hip: 62, hipX: 26, lean: -9, head: 5, look: .3, fold: .55, edge: .5, stance: 19, footRx: 10, footRy: 2, arm: .3, handLx: -62, handLy: -10, handRx: 46, handRy: -30, poleL: -80, poleR: 44, hairX: -20, hairUp: 22, mouth: 'grit' }),
    push: S({ hip: 106, stance: 14, fold: 0, handLx: -72, handLy: -78, handRx: 72, handRy: -78, poleL: -50, poleR: 50, hairUp: 0, mouth: 'open' }), // the legs straighten and the arms swing up
    fly: S({ hip: 68, stance: 14, fold: .5, quiet: 1, arm: .5, handLx: -56, handLy: -2, handRx: 56, handRy: -2, poleL: -64, poleR: 64, pitchL: 8, pitchR: 8, hairUp: 58, mouth: 'open' }), // knees up under her
    reach: S({ hip: 92, stance: 17, fold: .25, quiet: 1, arm: .5, handLx: -58, handLy: -8, handRx: 58, handRy: -8, poleL: -50, poleR: 50, hairUp: 48, mouth: 'open' }), // legs down to meet the snow
    land: S({ hip: 57, stance: 22, fold: .7, quiet: 1, arm: .72, handLx: -54, handLy: -1, handRx: 54, handRy: -1, poleL: -66, poleR: 66, hairUp: 4, mouth: 'grit' }) // and they give way as she lands
  };
  function mix(a, b, t) {
    const o = {};
    for (const k in BASE) o[k] = typeof BASE[k] === 'number' ? a[k] + (b[k] - a[k]) * t : (t < .5 ? a[k] : b[k]);
    return o;
  }

  function mirror(a) {
    const o = Object.assign({}, a), sw = (l, r, k) => { o[l] = a[r] * k; o[r] = a[l] * k; };
    for (const k of ['heading', 'hipX', 'lean', 'twist', 'head', 'look', 'rot', 'hairX', 'glasses', 'edge']) o[k] = -a[k];
    sw('footLx', 'footRx', -1); sw('footLy', 'footRy', 1); sw('skiL', 'skiR', -1); sw('pitchL', 'pitchR', 1);
    sw('handLx', 'handRx', -1); sw('handLy', 'handRy', 1); sw('poleL', 'poleR', -1);
    return o;
  }
  // The arms do not take part in the steering. The hands are held in front, a little out to the sides, at the same place and height
  // from the shoulders in every turn, and only the poles give the side away. low: 0 standing, 1 as deep as in a carved turn
  const quiet = (o, low, steer) => {
    const k = o.lean * R, y = -58 * (1 - .5 * o.fold), x0 = -y * Math.sin(k), y0 = y * Math.cos(k), w = 43 + 3 * low, h = 48 - 11 * low, turn = 6 * steer, back = 28 + 34 * low;
    return Object.assign(o, { quiet: 1, arm: .52 + .3 * low, handLx: x0 - w, handRx: x0 + w, handLy: y0 + h, handRy: y0 + h, poleL: -back - turn, poleR: back - turn });
  };
  // One call per frame. steer -1..1, tuck 0..1 (finger down), low 0..1 (straight ahead long enough for the racing crouch), time in seconds, sway = lagging sideways speed,
  // at and airT: seconds since take-off and in the air altogether, landed: 1 as she touches down, falling to 0
  function live({ steer = 0, tuck = 0, low = 1, at = -1, airT = 1, landed = 0, time = 0, sway = 0 }) {
    const k = Math.abs(steer), side = q => steer < 0 ? mirror(q) : q, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    const along = (a, b, c) => k < .7 ? mix(a, side(b), k / .7) : mix(side(b), side(c), (k - .7) / .3);
    const down = ease(tuck);
    let o = quiet(mix(along(STANCE.stand, STANCE.standTurn, STANCE.standSkid), along(STANCE.ready, STANCE.carve, STANCE.skid), down), down, steer);
    o = mix(o, STANCE.tuck, down * ease(low) * (1 - ease(k / .4)));
    o.mouth = k > .92 ? 'grit' : 'smile';
    const to = (q, t) => { const m = o.mouth; o = mix(o, { ...q, heading: o.heading }, t); o.mouth = t > .3 ? q.mouth : m; };
    if (at >= 0) { to(STANCE.push, ease(at / .1)); to(STANCE.fly, ease((at - .1) / .16)); to(STANCE.reach, ease((at - airT + .2) / .18)); }
    else if (landed > 0) to(STANCE.land, landed > .6 ? ease((1 - landed) / .4) * .5 + .5 : ease(landed / .6));
    const f = Math.sin(time * 9), g = Math.sin(time * 6.1), calm = 1 - .6 * tuck;
    o.hip += f * 1.1; o.handLy += g * calm; o.handRy += g * calm; o.hairUp += 9 + g * 4; o.hairX = -sway * 24 + f * 2.5;
    return o;
  }

  // ---- shape helpers: all return SVG path strings, which Path2D also understands ----
  const circ = (x, y, r, ry = r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(ry)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(ry)} 0 1 0 ${n(-2 * r)} 0Z`;
  // his forearm: one smooth muscle, widest below the elbow and slim at the wrist. Turns the same way as cap, so the two can share a path
  const fore = (x1, y1, x2, y2) => { const q = (u, v) => `${n(x1 + (x2 - x1) * u - (y2 - y1) * v)} ${n(y1 + (y2 - y1) * u + (x2 - x1) * v)}`, l = Math.hypot(x2 - x1, y2 - y1) || 1, w = r => r / l; return `M${q(0, w(-10.5))}C${q(.22, w(-12.8))} ${q(.5, w(-11))} ${q(1, w(-6.8))}L${q(1, w(6.8))}C${q(.5, w(11))} ${q(.22, w(12.8))} ${q(0, w(10.5))}Z`; };
  function cap(x1, y1, r1, x2, y2, r2) { // tapered limb segment
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
    if (d <= Math.abs(r1 - r2) + .1) return r1 > r2 ? circ(x1, y1, r1) : circ(x2, y2, r2);
    const a = Math.atan2(dy, dx), b = Math.acos((r1 - r2) / d), p = (x, y, r, t) => `${n(x + r * Math.cos(t))} ${n(y + r * Math.sin(t))}`;
    return `M${p(x1, y1, r1, a + b)}A${n(r1)} ${n(r1)} 0 ${b < Math.PI / 2 ? 1 : 0} 1 ${p(x1, y1, r1, a - b)}L${p(x2, y2, r2, a - b)}A${n(r2)} ${n(r2)} 0 ${b < Math.PI / 2 ? 0 : 1} 1 ${p(x2, y2, r2, a + b)}Z`;
  }

  // Squeezes a path from the top, without making its outline thinner
  const squash = (d, k) => d.replace(/([A-Za-z])([^A-Za-z]*)/g, (_, c, rest) => {
    const v = (rest.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []).map(Number), u = c.toUpperCase();
    return c + v.map((q, i) => n(u === 'V' || (u === 'A' ? i % 7 === 1 || i % 7 === 6 : u !== 'H' && i % 2) ? q * k : q)).join(' ');
  });

  // Who is on the skis: 'her' or 'him'. Same skeleton and poses, other body.
  const star = { who: 'her', hat: false }; // hat: the red one with a pompom, for those who came by the Christmas link

  // Builds the drawing as a flat list: {d, f:fill, s:stroke, w:width, m:matrix, x:detail only}
  function build(pose, opt = {}) {
    const p = Object.assign({}, BASE, pose), W = opt.line || 4.6, small = !!opt.small, out = [], he = (opt.who || star.who) === 'him';
    let M = [1, 0, 0, 1, 0, 0], Y = 1; // Y: how tall the body looks, bent forward
    const short = 1 - .5 * p.fold, bent = fn => { Y = short; fn(); Y = 1; };
    const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
    const at = (x, y, deg, fn) => { const k = M, c = Math.cos(deg * R), s = Math.sin(deg * R); M = mul(M, [c, s, -s, c, x, y]); fn(); M = k; };
    const add = (d, f, s, w) => out.push({ d: Y === 1 ? d : squash(d, Y), f: f || null, s: s || null, w: w || 0, m: M });
    const fill = (d, f) => add(d, f), ink = (d, w = W * .6, s = C.line) => add(d, null, s, w);
    const det = (d, f, s, w) => { if (!small) add(d, f, s, w); };
    const group = (list) => { for (const [d] of list) add(d, C.line, C.line, W * 2); for (const [d, f] of list) fill(d, f); }; // one outline round many shapes
    const main = () => {
      const M0 = M;
      const a = p.heading * R, sa = Math.sin(a), ca = Math.cos(a);
      const foot = (side) => { const L = side < 0, v = side * p.stance; return { side, x: v * ca + (L ? p.footLx : p.footRx), y: -v * sa * G + (L ? p.footLy : p.footRy), h: (p.heading + (L ? p.skiL : p.skiR)) * R, pitch: (L ? p.pitchL : p.pitchR) * R }; };
      const feet = [foot(-1), foot(1)].sort((q, r) => q.y - r.y);
      const px = p.hipX, py = -p.hip;

      if (p.puff && !small) for (const [x, y, r] of [[-62, 4, 10], [-44, 10, 14], [48, 11, 13], [66, 5, 9]]) { add(circ(x, y, r * p.puff), C.snow, C.whiteShade, 2.5); }

      // skis
      if (p.gear) for (const f of feet) {
        const s = Math.sin(f.h), c = Math.cos(f.h), cp = Math.cos(f.pitch), sp = Math.sin(f.pitch);
        const tip = Math.max(-1.2, Math.min(1.2, p.edge)) * .85, ce = Math.cos(tip), se = Math.sin(tip);
        const g = (u, v0, z0 = 0, v = v0 * ce, z = z0 - v0 * se) => `${n(f.x + u * cp * s + v * c)} ${n(f.y - 1 + u * cp * c * G - v * s * G - u * sp - z)}`;
        const w = 7.2;
        const d = `M${g(-80, -w)}Q${g(-87, 0)} ${g(-80, w)}Q${g(0, w - 2.4)} ${g(82, w + .8)}Q${g(106, w - 1, 2)} ${g(116, 0, 5)}Q${g(106, -w + 1, 2)} ${g(82, -w - .8)}Q${g(0, -w + 2.4)} ${g(-80, -w)}Z`;
        add(d, C.line, C.line, W * 2); fill(d, C.ski);
        det(`M${g(-72, 0)}L${g(-24, 0)}M${g(28, 0)}L${g(78, 0)}`, null, C.skiLight, 4);
        const t = `M${g(84, -w - .6)}Q${g(106, -w + 1.4, 2)} ${g(116, 0, 5)}Q${g(106, w - 1.4, 2)} ${g(84, w + .6)}Z`; fill(t, C.red);
      }

      const T = (x, y) => { const k = p.lean * R; y *= short; return [px + x * Math.cos(k) - y * Math.sin(k), py + x * Math.sin(k) + y * Math.cos(k)]; };
      const arms = [-1, 1].map(s => {
        const L = s < 0, [x0, y0] = T(s * (he ? 32.5 : 20), he ? -56 : -60.5), near = 1 - .42 * p.arm, A = 38 * near, B = (he ? 46 - 7 * p.quiet : 39) * near, far = 76 * near; // far: how far a hand can be from the shoulder. His forearm is longer, so his elbow is always a little bent
        let x2 = px + (L ? p.handLx : p.handRx) + (he ? s * 11 * p.quiet : 0), y2 = py + (L ? p.handLy : p.handRy), dx = x2 - x0, dy = y2 - y0, d = Math.hypot(dx, dy);
        if (d > far) { const q = far / d; dx *= q; dy *= q; x2 = x0 + dx; y2 = y0 + dy; d = far; }
        const bend = he ? Math.max(-1, Math.min(1, (dy + 17) / 13)) : 1; // hands up: his elbows go out and down, to show off
        const e = Math.atan2(dy, dx) - s * bend * Math.acos(Math.max(-1, Math.min(1, (A * A + d * d - B * B) / (2 * A * d))));
        const ux = Math.cos(e), uy = Math.sin(e), on = u => [x0 + ux * A * u, y0 + uy * A * u], [ex, ey] = on(1);
        return { s, L, x0, y0, x2, y2, ex, ey, ux, uy, on, up: he ? cap(x0, y0, 15.500, ex, ey, 10.5) : cap(x0, y0, 9.2, ex, ey, 6.4) };
      });
      const pole = ({ L, x2, y2 }) => {
        if (!p.gear || !p.poles) return;
        const pd = (L ? p.poleL : p.poleR) * R, ps = Math.sin(pd), pc = Math.cos(pd), q = u => `${n(x2 + ps * u)} ${n(y2 + pc * u)}`;
        const stick = `M${q(-13)}L${q(70)}`;
        ink(stick, W + 4.4); ink(`M${q(0)}L${q(69)}`, 4, C.pole); ink(`M${q(-12)}L${q(0)}`, 5.4, C.red);
        const bx = x2 + ps * 59, by = y2 + pc * 59;
        at(bx, by, -(L ? p.poleL : p.poleR), () => add(circ(0, 0, 8.5, 3.4), C.red, C.line, W * .7));
      };
      if (p.back > .5) arms.forEach(pole); // held back under the arms, behind her

      // hair behind everything
      const [nx, ny0] = T(0, he ? -84 : -76), ny = ny0 + p.fold * 9;
      const hx = p.hairX, hu = p.hairUp;
      if (p.mohawk) at(nx, ny, p.lean * .4 + p.head, () => { group([-34, -17, 0, 17, 34].map((q, i) => { const r = (q - 90) * R, l = (he ? 104 : 88) - Math.abs(q) * .5, x = Math.cos(r), y = Math.sin(r); return [`M${n(-y * 11 + x * 14)} ${n(-33 + x * 11 + y * 14)}L${n(x * l)} ${n(-33 + y * l)}L${n(y * 11 + x * 14)} ${n(-33 - x * 11 + y * 14)}Z`, i % 2 ? '#c6ff2e' : '#ff3fa4']; })); });
      else at(nx, ny, p.lean * .4 + p.head, () => {
        const lock = (x0, y0, w, tx, ty, bow, side = Math.sign(x0) || -1) => { // ribbon from the scalp to a tip; hairUp swings it out and up
          const r = -side * hu * 1.55 * R, vx = tx - x0, vy = ty - y0;
          const x1 = x0 + vx * Math.cos(r) - vy * Math.sin(r) + hx * 1.15, y1 = y0 + vx * Math.sin(r) + vy * Math.cos(r);
          const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, b = -side * Math.abs(bow);
          const q = (u, v) => `${n(x0 + dx * u - uy * v)} ${n(y0 + dy * u + ux * v)}`;
          return `M${q(0, w)}C${q(.35, w * 1.5 - b)} ${q(.72, w * 1.15 - b)} ${q(1, 0)}C${q(.8, -w * .9 - b * .8)} ${q(.4, -w * 1.5 - b)} ${q(0, -w)}Z`;
        };
        const L = he ? [lock(-20, -32, 13, -37, 5, -10), lock(20, -32, 13, 37, 4, 10), lock(-8, -26, 13, -22, 10, -6), lock(8, -26, 13, 22, 10, 6)] : [lock(-17, -34, 17, -50, 34, -24), lock(17, -34, 17, 49, 31, 24), lock(-9, -30, 17, -28, 50, -16), lock(9, -30, 17, 29, 47, 16), lock(0, -30, 16, 1, 42, 0)];
        group([...(p.tail ? L : []).map(d => [d, C.hairShade]), [he ? circ(0, -43, 25, 24) : circ(0, -33, 31, 30), C.hairShade]]); if (!p.tail) return;
        if (he) { det(lock(-25, -30, 5, -35, 0, -10), C.hair); det(lock(25, -30, 5, 35, -1, 10), C.hair); return; }
        det(lock(-20, -34, 8, -46, 26, -25), C.hair); det(lock(20, -34, 8, 45, 23, 25), C.hair);
      });

      // legs and torso share one outline
      const legs = feet.map(f => {
        const ax = f.x, ay = f.y - 21, qx = px + f.side * 11.5 * Math.cos(p.lean * R * .5), qy = py + 3;
        const kx = (ax + qx) / 2 + f.side * p.knee * .6 + Math.sin(f.h) * p.knee, ky = ay * .44 + qy * .56 - p.kneeUp;
        if (!p.flex) return { f, ax, ay, qx, qy, kx, ky };
        // real bones: what the leg does not need to reach the boot, it bends forwards over the ski
        const a2 = ax + Math.sin(f.h) * 5 + p.edge * 5, L = he ? 43 : 41, d = Math.hypot(a2 - qx, ay - qy), k = Math.sqrt(Math.max(9, L * L - d * d / 4)), t = p.flex;
        // facing us, a deep crouch shows the knees out in front, as high as the shins let them, and the hips behind them
        const front = Math.max(0, Math.cos(f.h)) ** 4, high = ay - L * Math.cos(Math.min(1, k / L) * .35);
        const nkx = kx + ((a2 + qx) / 2 + Math.sin(f.h) * k * .8 + f.side * (2 + k * (.12 + .16 * front) + Math.max(0, p.knee - 5) * front) - kx) * t, nky = ky + (((ay + qy) / 2 + Math.cos(f.h) * k * .1) * (1 - front) + Math.max(high, (ay + qy) / 2 - k * .55) * front - ky) * t;
        // the boot holds the shin: same angle, and shorter when the shin points towards us
        const bx = nkx - f.x, by = nky - f.y + 9, l = Math.hypot(bx, by) || 1, tilt = Math.atan2(bx, -by) / R * t, tall = 1 + (Math.min(1, l / 56) * (.92 - .2 * front * Math.min(1, k / L)) - 1) * t;
        return { f, ax: ax + (f.x + bx / l * 14 * tall - ax) * t, ay: ay + (f.y - 9 + by / l * 14 * tall - ay) * t, qx, qy, kx: nkx, ky: nky, tilt, tall };
      });
      const legShape = l => he ? [cap(l.qx + l.f.side * 1.5, l.qy, 17.5, l.kx + l.f.side, l.ky, 13), cap(l.kx + l.f.side, l.ky, 13, l.ax, l.ay, 10.500)] : [cap(l.qx, l.qy, 14.5, l.kx, l.ky, 9.6), cap(l.kx, l.ky, 9.6, l.ax, l.ay, 7.6)];
      const torso = he ? 'M0 -78C10 -78 15 -75 26 -71C38 -68 42 -60 40 -50C40 -38 31 -29 25 -19C22 -13 25 -8 28 -1C30 12 14 18 0 18C-14 18 -30 12 -28 -1C-25 -8 -22 -13 -25 -19C-31 -29 -40 -38 -40 -50C-42 -60 -38 -68 -26 -71C-15 -75 -10 -78 0 -78Z' : 'M0 -72C8 -72 13 -71 19 -69.5C27 -67 27 -60 23.5 -54C24 -45 21 -37 17.5 -32C14 -29 13 -27 13 -24C13 -16 26 -12 27 1C27 12 14 17 0 18C-14 17 -27 12 -27 1C-26 -12 -13 -16 -13 -24C-13 -27 -14 -29 -17.5 -32C-21 -37 -24 -45 -23.5 -54C-27 -60 -27 -67 -19 -69.5C-13 -71 -8 -72 0 -72Z';
      const breast = (s, t) => { const q = (x, y) => `${n(s * x + t)} ${y}`; return `M${q(.6, -56)}C${q(4, -63)} ${q(14, -66)} ${q(20, -61)}C${q(28, -56)} ${q(31.5, -48)} ${q(30, -41)}C${q(28, -32)} ${q(20, -28.5)} ${q(13, -29)}C${q(6, -29.5)} ${q(1, -34)} ${q(.4, -41)}Z`; };
      const under = (x1, y1, r1, x2, y2, r2, u0 = 0, u1 = 1) => {
        const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, k = dx < 0 ? -1 : 1, nx = -dy / l * k, ny = dx / l * k;
        const q = (u, w) => { const o = (r1 + (r2 - r1) * u) - w; return [x1 + dx * u + nx * o, y1 + dy * u + ny * o, w]; };
        return cap(...q(u0, 1.7), ...q(u1, 1.4));
      };
      const nk = 'M-13.500 -16L-14 1Q-17 9 -27 13.500Q0 20 27 13.500Q17 9 14 1L13.500 -16Z';
      if (he) at(nx, ny, p.lean * .4 + p.head, () => add(nk, C.line, C.line, W * 1.9)); // his neck shares the outline of the shoulders
      bent(() => at(px, py, p.lean, () => { add(torso, C.line, C.line, W * 2); if (!he) for (const q of [-1, 1]) add(breast(q, p.twist * 4), C.line, C.line, W * 2); }));
      for (const a of arms) add(a.up, C.line, C.line, W * 2);
      // the far leg with its boot first, then the near one: seen from the side, the near leg hides the far boot
      // Facing us, neither is nearer: then both get their outline first, so that no thigh cuts into the other.
      const even = p.flex > 0 && Math.abs(Math.sin(p.heading * R)) < .3;
      if (even) for (const l of legs) for (const d of legShape(l)) add(d, C.line, C.line, W * 2);
      if (even) for (const l of legs) for (const d of legShape(l)) fill(d, C.skin);
      for (const l of legs) {
        const s = legShape(l); if (!even) { for (const d of s) add(d, C.line, C.line, W * 2); for (const d of s) fill(d, C.skin); }
        if (!even || l.ky - l.qy > 16) det(cap(l.qx + 9, l.qy + 4, 3.6, l.kx + 6, l.ky, 2.2), C.skinShade); // deep in a crouch it is only a spot on one thigh
        det(cap(l.kx + 6, l.ky, 2.2, l.ax + 4.6, l.ay, 1.8), C.skinShade);
        det(`M${n(l.kx - 4)} ${n(l.ky + 3)}q4 3 8 0`, null, C.skinShade, 2.4);
        // the ski boot, over its leg
        const f = l.f, sn = Math.sin(f.h), c = Math.cos(f.h), lift = Math.sin(f.pitch), cp = Math.cos(f.pitch);
        const gx = u => f.x + u * sn * cp, gy = u => f.y - 7 + u * c * G * cp - u * lift;
        if (l.tall) {
          const h = l.tall, shoe = cap(gx(-8), gy(-8), 8, gx(15), gy(15), 8.6), leg = fn => at(f.x, f.y - 9, l.tilt, fn), shaft = cap(0, -17 * h, 11, 0, 0, 10);
          leg(() => add(shaft, C.line, C.line, W * 2)); add(shoe, C.line, C.line, W * 2); fill(shoe, C.boot);
          leg(() => { fill(shaft, C.boot); det(cap(-5, -18 * h, 2.6, -5, -3, 2.4), C.bootLight); fill(cap(-8, -24.5 * h, 3.4, 8, -24.5 * h, 3.4), C.white); ink(`M-8.5 ${n(-13 * h)}h17`, 3.6, C.buckle); det('M-8 -3h16', null, C.buckle, 3.4); });
          continue;
        }
        const shaft = cap(l.ax, l.ay - 5, 11, f.x, f.y - 9, 10), shoe = cap(gx(-8), gy(-8), 8, gx(15), gy(15), 8.6);
        group([[shaft, C.boot], [shoe, C.boot]]);
        det(cap(l.ax - 5, l.ay - 6, 2.6, f.x - 5, f.y - 12, 2.4), C.bootLight);
        fill(cap(l.ax - 8, l.ay - 12.5, 3.4, l.ax + 8, l.ay - 12.5, 3.4), C.white);
        ink(`M${n(l.ax - 8.5)} ${n(l.ay - 1)}h17`, 3.6, C.buckle); det(`M${n(f.x - 8)} ${n(f.y - 12)}h16`, null, C.buckle, 3.4);
      }

      bent(() => at(px, py, p.lean, () => {
        const t = p.twist * 4;
        fill(torso, C.skin);
        if (he) {
          add('M40 -50C40 -38 31 -29 25 -19C22 -13 25 -8 28 -1L19 -2C15 -14 25 -28 30 -44Z', C.skinShade);
          for (const q of [-1, 1]) { const g = (x, y) => `${n(q * x + t)} ${y}`; // chest, stomach, and the lines down to the hips
            // drawn at every size: without them he is one large bare patch on the course
            add(`M${g(1.5, -43)}C${g(8, -36)} ${g(24, -34)} ${g(32, -49)}C${g(30, -37)} ${g(14, -27.5)} ${g(1.5, -36.5)}Z`, C.skinShade); add(`M${g(9, -62)}Q${g(18, -65)} ${g(24, -59)}`, null, '#ffe3c4', 4);
            for (const y of [-31, -22, -13]) add(`M${g(3.4, y)}q${q * 4.5} 3.4 ${q * 9} 0`, null, C.skinShade, 2.8); add(`M${g(19.5, -12)}Q${g(16, -4)} ${g(11, 0)}`, null, C.skinShade, 3); }
          add(`M${n(t)} -61V-42M${n(t)} -35V-10`, null, C.skinShade, 2.8); add(`M${n(t)} -5.6v2.6`, null, C.skinShade, 3); return;
        }
        det(legs[1].ky > legs[1].qy ? 'M27 1C26 -12 13 -16 13 -24C13 -27 15 -30 17.5 -32C10 -33 7 -27 8 -21C9 -12 19 -9 20 4C22 6 27 5 27 1Z' : 'M17.4 -10C18 -14 13 -17 13 -24C13 -27 15 -30 17.5 -32C10 -33 7 -27 8 -21C8.500 -14 12 -11 13 -7Z', C.skinShade);
        det(`M${n(-22 + t)} -34Q${n(t)} -14 ${n(22 + t)} -34Z`, C.skinShade);
        det(`M${n(t)} -9.5v3.4`, null, C.skinShade, 2.6);
      }));
      // upper arms grow out of the shoulders: shared outline, then only the armpit edge is inked
      for (const a of arms) {
        fill(a.up, C.skin);
        const o = (he ? 13.6 : 7.6) + W / 2, ax = -a.s * a.uy * o, ay = a.s * a.ux * o, [x1, y1] = a.on(he ? .34 : .42), [x3, y3] = a.on(he ? 1 : .95);
        ink(`M${n(x1 + ax)} ${n(y1 + ay)}L${n(x3 + ax * (he ? .8 : .92))} ${n(y3 + ay * (he ? .8 : .92))}`, W);
        if (he) { det(under(a.x0, a.y0, 14.6, a.ex, a.ey, 9.4, .4, .9), C.skinShade); const [hx1, hy1] = a.on(.5); det(`M${n(hx1 + a.s * a.uy * 5.500 - a.ux * 6)} ${n(hy1 - a.s * a.ux * 5.500 - a.uy * 6)}l${n(a.ux * 11)} ${n(a.uy * 11)}`, null, '#ffe3c4', 3.4); } else
        det(under(a.x0, a.y0, 9.2, a.ex, a.ey, 6.4, .3, .9), C.skinShade);
      }
      // How far out her side is at height y, seen from the hips: the body or the thigh, whichever sticks out more.
      // The thighs do not lean with the body, so the swimwear can't have a fixed width: it has to reach the edge on both sides.
      // The swimwear sits on the pelvis, and the pelvis goes with the legs. When she leans far over on standing legs only the body bends, so the
      // swimwear stays level on them. It comes gradually, from 18 to 28 degrees. bend: what is left for the waist
      const knee = q => { const l = legs.find(k => k.f.side === q); return Math.max(0, Math.min(1, 1 - (l.ky - l.qy) / 16)); };
      const axis = Math.atan2(px - (legs[0].kx + legs[1].kx) / 2, (legs[0].ky + legs[1].ky) / 2 - py) / R, off = p.lean - axis;
      const far = Math.max(0, Math.min(1, (Math.abs(p.lean) - 18) / 10)), bend = off * far * far * (3 - 2 * far) * (1 - Math.min(1, p.flex)) * (1 - Math.max(knee(-1), knee(1))), tilt = p.lean - bend, hug = p.flex || Math.abs(bend) > 9; // hug: keep to the hip bone, also when a thigh goes further out
      const thighs = legs.map(l => { const k = -tilt * R, to = (x, y) => [(x - px) * Math.cos(k) - (y - py) * Math.sin(k), (x - px) * Math.sin(k) + (y - py) * Math.cos(k)]; return he ? [...to(l.qx + l.f.side * 1.5, l.qy), 17.5, ...to(l.kx + l.f.side, l.ky), 13] : [...to(l.qx, l.qy), 14.5, ...to(l.kx, l.ky), 9.6]; });
      const body = y => he ? (y < -19 ? 24.4 + (-19 - y) * .6 : y < -1 ? Math.max(24.4, 28 - (-1 - y) * .5) : 28.3) : (y < 1 ? 27 - (1 - y) * .35 : 27);
      const reach = (q, y) => {
        let m = body(y);
        for (const [x1, y1, r1, x2, y2, r2] of thighs) for (let i = 0; i <= 20; i++) { const u = i / 20, r = r1 + (r2 - r1) * u, d = y * short - y1 - (y2 - y1) * u; if (Math.abs(d) < r) m = Math.max(m, q * (x1 + (x2 - x1) * u) + Math.sqrt(r * r - d * d)); }
        return m + .5;
      };
      // the two ends of the side seam, and a point between them so that it follows the curve of the hip
      const seam = (q, u, a, b, crease) => { const w = y => q * (reach(q, y) * (1 - u) + crease * u), m = (a + b) / 2; return { xa: w(a), xb: w(b), xm: 2 * w(m) - (w(a) + w(b)) / 2, m }; };
      // the back gets short when they bend forward, but the swimwear still goes all the way down between the thighs
      const low = y => n(y * (1 + (1 / short - 1) * Math.min(1, p.flex)));
      // When a thigh comes up, the waistband follows the edge of the hip up to the notch where the thigh meets the waist. up: how far it has come, 0..1
      const notch = q => { let y = -4; while (y > -34 && reach(q, y) > body(y) + 1.5) y -= .5; const up = Math.max(0, Math.min(1, (reach(q, -4) - body(-4) - 1) / 7)); return { up: up * up * (3 - 2 * up), y }; };
      // The edge can be the knee, when the thighs point forwards. So the band never goes further out than the hip bone (`wide`):
      // past that the thigh lies in front of the stomach, and its edge goes on up to the notch.
      const hem = (q, a, b, o) => {
        const { up, y } = notch(q), top = Math.max(y, -11 / short), t = a + (top - a) * up, u = b + (top + 5 / short - b) * up, l = seam(q, 0, t, u, 0);
        const wide = p.flex ? 30 : 36, xa = q * Math.min(wide, q * l.xa), xb = q * Math.min(wide, q * l.xb), over = q * l.xa - wide, inside = xa !== l.xa || xb !== l.xb;
        return { xa, xb, xm: inside ? (xa + xb) / 2 : l.xm, m: l.m, a: t, b: u, cx: o.cx, cy: low(o.cy), e: o.e, over, edge: !p.flex && inside && `M${n(xa)} ${n(t)}L${n(xb)} ${n(u)}`, crease: p.flex && over > 3 && y < t - 3 && `M${n(q * (body(y) - 2))} ${n(y + 1)}Q${n(q * (wide + 1))} ${n((y + t) / 2)} ${n(xa)} ${n(t)}` };
      };
      bent(() => at(px, py, tilt, () => {
        const t = p.twist * 4;
        if (he) { // swimming trunks, small ones
          const ul = knee(-1), ur = knee(1), side = (q, u) => ({ ...seam(q, u, -4 - 3 * u, 6.500 - 13.500 * u, 18.1), a: -4 - 3 * u, b: 6.500 - 13.500 * u, cx: q * (15 - 2.500 * u), cy: 10 - 4 * u, e: q * (7 + 1.4 * u) }), l = hug ? hem(-1, -4, 6.5, { cx: -15, cy: 10, e: -7 }) : side(-1, ul), r = hug ? hem(1, -4, 6.5, { cx: 15, cy: 10, e: 7 }) : side(1, ur);
          if (hug) { out.hem = [l, r]; out.tilt = tilt; }
          const mid = hug ? 3 - (l.a + r.a + 8) * .3 : 3 - 3 * Math.max(ul, ur), tie = hug ? n(((l.a + r.a) / 2 + mid + 1) / 2 + 2.5) : '2.500';
          const band = `M${n(l.xa)} ${n(l.a)}Q${n(t)} ${n(mid)} ${n(r.xa)} ${n(r.a)}`, cut = `${n(r.xb)} ${n(r.b)}Q${n(r.cx)} ${n(r.cy)} ${n(r.e + t)} ${low(19)}Q${n(t)} ${low(22)} ${n(l.e + t)} ${low(19)}Q${n(l.cx)} ${n(l.cy)} ${n(l.xb)} ${n(l.b)}`;
          fill(`${band}Q${n(r.xm)} ${n(r.m)} ${cut}Q${n(l.xm)} ${n(l.m)} ${n(l.xa)} ${n(l.a)}Z`, C.red); det(`M${n(10 + t)} ${low(13)}L${n(r.e + t)} ${low(19)}Q${n(t)} ${low(22)} ${n(l.e + t)} ${low(19)}L${n(-10 + t)} ${low(13)}Q${n(t)} ${low(17)} ${n(10 + t)} ${low(13)}Z`, C.redShade);
          det(`M${n(l.xa + 3)} ${n(l.a + 3.600)}Q${n(t)} ${n(mid + 3.6)} ${n(r.xa - 3)} ${n(r.a + 3.600)}`, null, '#ff8d92', 2.2); ink(`${band}M${cut}`, W * .5); det(`M${n(t)} ${tie}l-3.500 6M${n(t)} ${tie}l3.500 5.500`, null, C.white, 2.2);
          for (const o of [l, r]) if (o.crease || o.edge) ink(o.crease || o.edge, W * .5);
          for (const [q, u] of [[-1, ul], [1, ur]]) if (u > .5 && !hug) ink(`M${q * 21} -15Q${q * 20} -10 ${n(q * 17.6)} -6`, W * .5);
          return;
        }
        // bikini
        // Sitting down with her knees up, the thighs lie in front of it: only the part between the two creases shows
        const ul = knee(-1), ur = knee(1), side = (q, u) => ({ ...seam(q, u, -5 - 4 * u, 4 - 13 * u, 17.4), a: -5 - 4 * u, b: 4 - 13 * u, cx: q * (13 - 1.6 * u), cy: 8 - 3 * u, e: q * (4.6 + 3.2 * u) }), l = hug ? hem(-1, -5, 4, { cx: -13, cy: 8, e: -4.6 }) : side(-1, ul), r = hug ? hem(1, -5, 4, { cx: 13, cy: 8, e: 4.6 }) : side(1, ur);
        if (hug) { out.hem = [l, r]; out.tilt = tilt; } // for the tests
        const mid = hug ? 6 - (l.a + r.a + 10) * .3 : 6 - 5 * Math.max(ul, ur);
        const band = `M${n(l.xa)} ${n(l.a)}Q${n(t)} ${n(mid)} ${n(r.xa)} ${n(r.a)}`, cut = `${n(r.xb)} ${n(r.b)}Q${n(r.cx)} ${n(r.cy)} ${n(r.e + t)} ${low(19.5)}Q${n(t)} ${low(23)} ${n(l.e + t)} ${low(19.5)}Q${n(l.cx)} ${n(l.cy)} ${n(l.xb)} ${n(l.b)}`;
        fill(`${band}Q${n(r.xm)} ${n(r.m)} ${cut}Q${n(l.xm)} ${n(l.m)} ${n(l.xa)} ${n(l.a)}Z`, C.red);
        det(`M${n(9 + t * .5 + .2 * ur)} ${low(13.6)}L${n(r.e + t)} ${low(19.5)}Q${n(t)} ${low(23)} ${n(l.e + t)} ${low(19.5)}L${n(-9 + t * .5 - .2 * ul)} ${low(13.6)}Q${n(t)} ${low(18)} ${n(9 + t * .5 + .2 * ur)} ${low(13.6)}Z`, C.redShade);
        ink(`${band}M${cut}`, W * .5);
        for (const o of [l, r]) if (o.crease || o.edge) ink(o.crease || o.edge, W * .5);
        for (const [q, u] of [[-1, ul], [1, ur]]) if (u > .5 && !hug) ink(`M${q * 16.4} -17Q${q * 18} -13 ${n(q * 17.4)} -9`, W * .5); // the crease goes on up to the hip
      }));
      if (he && Math.abs(p.lean) > 20) at(px, py, p.lean, () => fill(circ(Math.sign(p.lean) * 21, -73, 6) + circ(Math.sign(p.lean) * 27, -75, 4.5), C.skin)); // the corner between his neck and the lower shoulder
      if (!he) bent(() => at(px, py, p.lean, () => {
        const t = p.twist * 4;
        // bust: skin first, then cups that follow the full outer and lower curve, with a band round the ribs
        for (const q of [-1, 1]) fill(breast(q, t), C.skin);
        det(`M${n(-7 + t)} -58Q${n(t - .5)} -53 ${n(t)} -38Q${n(t + 1)} -53 ${n(8 + t)} -58Q${n(6 + t)} -45 ${n(t + 1)} -38H${n(t - 1)}Q${n(-5 + t)} -45 ${n(-7 + t)} -58Z`, C.skinShade);
        fill(`M-19 -36.5H19L16.6 -30.5H-16.6Z`, C.redShade);
        for (const q of [-1, 1]) {
          const g = (x, y) => `${n(q * x + t)} ${y}`;
          const low = `C${g(28, -56)} ${g(31.5, -48)} ${g(30, -41)}C${g(28, -32)} ${g(20, -28.5)} ${g(13, -29)}C${g(6, -29.5)} ${g(1, -34)} ${g(.6, -38)}`;
          const cup = `M${g(20, -61)}${low}C${g(6, -43)} ${g(12, -50)} ${g(15.5, -62)}Z`;
          fill(cup, C.red);
          det(`M${g(30, -41)}C${g(28, -32)} ${g(20, -28.5)} ${g(13, -29)}C${g(6, -29.5)} ${g(1, -34)} ${g(.6, -38)}Q${g(16, -30)} ${g(30, -41)}Z`, C.redShade);
          ink(`M${g(20, -61)}${low}`, W * .8); ink(`M${g(.6, -38)}C${g(6, -43)} ${g(12, -50)} ${g(15.5, -62)}`, W * .5);
          det(`M${n(q * 18 + t - 2)} -50q2 -4 5 -5`, null, '#ff8d92', 3.2);
        }
        ink(`M${n(t)} -54Q${n(t + .6)} -46 ${n(t)} -39`, W * .5);
        // straps: from the cups up along the neck and round behind it. The upper half turns with the neck, so they always meet.
        const turn = (p.lean * -.6 + p.head) * R, nk = (x, y) => `${n(x * Math.cos(turn) - y * Math.sin(turn))} ${n(-76 + x * Math.sin(turn) + y * Math.cos(turn))}`;
        fill(`M${nk(-9.5, -6)}L${nk(9.5, -6)}L${nk(11, 7)}L${nk(-11, 7)}Z`, C.skin); // covers the shoulder outline where the neck begins
        if (Math.abs(p.lean) > 20) fill(circ(Math.sign(p.lean) * 11, -71, 5), C.skin); // and the corner between the neck and the lower shoulder
        for (const [w, c] of [[7, C.line], [3.6, C.red]]) ink([-1, 1].map(q => `M${n(q * 17.4 + t)} -59Q${nk(q * 13, 8)} ${nk(q * 10.6, 2)}Q${nk(q * 8.4, -3.5)} ${nk(q * 5, -8)}`).join(''), w, c);
      }));

      // the ski school's vest: over the body, but the arms come out of it
      const vest = () => { if (!p.vest) return; const k = M; M = M0; at(px, py, p.lean, () => {
        const t = p.twist * 4, { a, b, whistle } = p.vest;
        const d = he ? 'M-14 -76L-28 -72C-23 -62 -25 -50 -35 -43C-33 -32 -29 -24 -29 -14L-34 15Q0 23 34 15L29 -14C29 -24 33 -32 35 -43C25 -50 23 -62 28 -72L14 -76Q8 -60 0 -55Q-8 -60 -14 -76Z' : 'M-10.500 -72L-21 -70C-17 -62 -19 -57 -25 -53C-36 -50 -37 -38 -32 -31C-27 -25 -29 -8 -34 15Q0 23 34 15C29 -8 27 -25 32 -31C37 -38 36 -50 25 -53C19 -57 17 -62 21 -70L10.500 -72Q7 -59 0 -55Q-7 -59 -10.500 -72Z';
        add(d, a, C.line, W * 1.45); const [u, v] = he ? [33, 29.500] : [33.500, 28];
        fill(`M${-u} -38L${n(-17 + t)} -47L${n(t)} -37L${n(17 + t)} -47L${u} -38L${v} -25L${n(16 + t)} -34L${n(t)} -24L${n(-16 + t)} -34L${-v} -25Z`, b);
        det(he ? 'M34 -43C33 -32 28.500 -24 28.500 -14L33 15Q27 17 21 18C25 -6 22 -24 28 -39Z' : 'M31 -31C26 -25 27 -8 33 15Q27 17 21 18C24 -4 20 -22 26 -32Z', '#1c123528');
        ink(`M${n(t)} -54V18`, W * .75); add(d, null, C.line, W * 1.45);
        if (whistle) { ink(`M-11 -70Q${n(t)} -26 11 -70`, 3); add(`M${n(t - 6)} -47h13v8h-13Z`, '#c5cbe0', C.line, 3); }
      }); M = k; };
      if (!he) vest();

      // the Christmas hat: a soft red cone that falls to one side, and swings with the hair
      const santa = () => {
        if (!star.hat || !p.hat || p.mohawk) return; const up = Math.min(26, Math.max(0, hu) * .5), x = 47 + hx * .35 - up * .5, y = -52 - up, y0 = he ? -62 : -52, w = he ? 29.500 : 32;
        const cone = `M${-w + 3} ${y0 - 2}C${-w + 2} ${y0 - 26} ${n(-12 + hx * .1)} ${y0 - 46} ${n(10 + hx * .15)} ${y0 - 42}C${n(30 + hx * .2)} ${y0 - 39} ${n(x + 4)} ${n(y - 20)} ${n(x + 4)} ${n(y)}L${n(x - 7)} ${n(y + 1)}C${n(x - 9)} ${n(y - 12)} ${n(w + 1)} ${n(y0 - 20)} ${w - 3} ${y0 - 2}Z`;
        add(cone, C.line, C.line, W * 1.5); fill(cone, C.red); det(`M${w - 3} ${y0 - 2}C${n(w - 2)} ${y0 - 20} ${n(24 + hx * .1)} ${y0 - 32} ${n(8 + hx * .1)} ${y0 - 35}C${n(14 + hx * .1)} ${y0 - 26} ${n(12)} ${y0 - 12} 12 ${y0 - 2}Z`, C.redShade);
        const band = `M${-w} ${y0 - 7}Q0 ${y0 - 17} ${w} ${y0 - 7}Q${w + 6} ${y0} ${w + 1} ${y0 + 6}Q0 ${y0 - 4} ${-w - 1} ${y0 + 6}Q${-w - 6} ${y0} ${-w} ${y0 - 7}Z`; add(band, C.line, C.line, W * 1.5); fill(band, C.white); det(`M${w - 8} ${y0 + 2}Q0 ${y0 - 5} ${-w + 8} ${y0 + 2}`, null, C.whiteShade, 2.6);
        add(circ(x - 1, y + 5, 8.5), C.white, C.line, W * .9);
      };
      // neck and head
      at(nx, ny, p.lean * .4 + p.head, () => {
        const k = p.look * 6;
        if (he) {
          fill(nk, C.skin); fill('M-24 11H24V20H-24Z', C.skin); fill('M-13.500 -16L-13.800 0Q0 9 13.800 0L13.500 -16Z', C.skinShade); det('M-10 14Q-6 17 -2.500 17.500M10 14Q6 17 2.500 17.500', null, C.skinShade, 2.6); vest();
          for (const q of [-1, 1]) { add(circ(q * 26 - k * .6, -29, 5, 7), C.skin, C.line, W * 1.1); det(`M${n(q * 27 - k * .6)} -31v4`, null, C.skinShade, 2.4); }
        } else {        fill('M-7.5 -14L-7.9 -1L-7.6 3Q0 7 7.6 3L7.9 -1L7.5 -14Z', C.skin); fill('M-7.5 -14L-7.7 -4Q0 3.5 7.7 -4L7.5 -14Z', C.skinShade); ink('M-7.6 -10L-7.9 -2L-8.3 2.6M7.6 -10L7.9 -2L8.3 2.6', W * .5);
        const face = `M-24 -36C-24 -58 24 -58 24 -36C24 -22 ${n(16 + k * .4)} -9 ${n(k * .7)} -6C${n(-16 + k * .4)} -9 -24 -22 -24 -36Z`;
        add(face, C.skin, C.line, W * 1.5);
        det(`M23 -34C23 -22 ${n(16 + k * .4)} -10 ${n(k * .7)} -7C${n(12 + k * .4)} -13 17 -22 18 -34Z`, C.skinShade); det(face, null, C.line, W * 1.5);
        }
        // mouth
        const X = k, my = -17;
        if (he) {
          const jaw = `M-24.500 -38C-24.500 -58 24.500 -58 24.500 -38C24.500 -26 ${n(23.500 + k * .2)} -18 ${n(18.500 + k * .4)} -11Q${n(11 + k * .7)} -3.500 ${n(k * .8)} -3.500Q${n(-11 + k * .7)} -3.500 ${n(-18.500 + k * .4)} -11C${n(-23.500 + k * .2)} -18 -24.500 -26 -24.500 -38Z`;
          add(jaw, C.skin, C.line, W * 1.25); det(`M23.500 -36C23.500 -24 ${n(22 + k * .2)} -18 ${n(18 + k * .4)} -11Q${n(11 + k * .7)} -4.500 ${n(k * .8)} -4.500Q${n(13 + k * .4)} -10 18.500 -36Z`, C.skinShade); det(jaw, null, C.line, W * 1.25);
          det(`M${n(k * .85)} -7.600v2.200`, null, C.skinShade, 2.6); const lip = '#8f3a2a', up = -19;
          if (small) { if (p.mouth === 'open' || p.mouth === 'oh') fill(circ(X, up + 1, 5.500), C.mouth); else ink(`M${n(X - 7)} ${up - 1}q7 7 14 0`, 4.2, lip); }
          else if (p.mouth === 'smile') add(`M${n(X - 10.500)} ${up - 2.500}Q${n(X)} ${up + 1} ${n(X + 10.500)} ${up - 3.500}Q${n(X + 8)} ${up + 6.500} ${n(X + 1)} ${up + 6.500}Q${n(X - 6)} ${up + 6.500} ${n(X - 10.500)} ${up - 2.500}Z`, C.white, lip, 2.4);
          else if (p.mouth === 'open') { add(`M${n(X - 10)} ${up - 4}Q${n(X)} ${up - 1} ${n(X + 10)} ${up - 4}Q${n(X + 9)} ${up + 9} ${n(X)} ${up + 9}Q${n(X - 9)} ${up + 9} ${n(X - 10)} ${up - 4}Z`, C.mouth, lip, 2.4); fill(`M${n(X - 8)} ${up - 2.500}Q${n(X)} ${up} ${n(X + 8)} ${up - 2.500}L${n(X + 6.600)} ${up + 1.500}Q${n(X)} ${up + 3} ${n(X - 6.600)} ${up + 1.500}Z`, C.white); fill(circ(X, up + 5.500, 4, 2.200), '#ff6f86'); }
          else if (p.mouth === 'grit') { add(`M${n(X - 10)} ${up - 3}h20q1.500 4 -1 7.500h-18q-2.500 -3 -1 -7.500Z`, C.white, lip, 2.4); ink(`M${n(X - 5)} ${up - 2}v5.500M${n(X)} ${up - 2}v5.500M${n(X + 5)} ${up - 2}v5.500`, 1.4); }
          else add(circ(X, up + 1, 5, 6), C.mouth, lip, 2.6);
        } else if (small) { if (p.mouth === 'open' || p.mouth === 'oh') fill(circ(X, my, 5.5), C.mouth); else ink(`M${n(X - 7)} ${my - 1}q7 7 14 0`, 4.4, C.lip); }
        else if (p.mouth === 'smile') { add(`M${n(X - 9.5)} ${my - 2.5}Q${n(X)} ${my + .5} ${n(X + 9.5)} ${my - 2.5}Q${n(X + 6)} ${my + 7.5} ${n(X)} ${my + 7.5}Q${n(X - 6)} ${my + 7.5} ${n(X - 9.5)} ${my - 2.5}Z`, C.white, C.lip, 3.2); }
        else if (p.mouth === 'open') { add(`M${n(X - 9)} ${my - 4}Q${n(X)} ${my - 1} ${n(X + 9)} ${my - 4}Q${n(X + 8)} ${my + 9} ${n(X)} ${my + 9}Q${n(X - 8)} ${my + 9} ${n(X - 9)} ${my - 4}Z`, C.mouth, C.lip, 3); fill(`M${n(X - 6.5)} ${my - 2}Q${n(X)} ${my} ${n(X + 6.5)} ${my - 2}L${n(X + 5.6)} ${my + 1.4}Q${n(X)} ${my + 2.6} ${n(X - 5.6)} ${my + 1.4}Z`, C.white); fill(circ(X, my + 5.4, 3.6, 2), '#ff6f86'); }
        else if (p.mouth === 'grit') { add(`M${n(X - 8.5)} ${my - 3}h17q1.5 4 -1 7h-15q-2.5 -3 -1 -7Z`, C.white, C.lip, 2.8); ink(`M${n(X - 3)} ${my - 2}v5M${n(X + 3)} ${my - 2}v5`, 1.4); }
        else add(circ(X, my + 1, 4.8, 5.8), C.mouth, C.lip, 3);
        det(`M${n(X * 1.25 - 1.5)} -24.5q2 1.8 4 0`, null, C.skinShade, 2.4);
        // sports glasses
        at(X * .7, -36, p.glasses, () => {
          const g = 'M-27 -9C-12 -12.5 12 -12.5 27 -9C28 0 22 7 13 7.5C6 7.5 4.5 2.5 2.5 1.5Q0 .5 -2.5 1.5C-4.5 2.5 -6 7.5 -13 7.5C-22 7 -28 0 -27 -9Z';
          add(g, C.line, C.line, W * 1.5); fill(g, C.lens); fill('M-27 -9C-12 -12.5 12 -12.5 27 -9Q27.4 -4 25 -.5C12 -4 -12 -4 -25 -.5Q-27.4 -4 -27 -9Z', C.lensMid);
          
          ink('M-26.4 -8.6C-12 -12 12 -12 26.4 -8.6', 3.6, C.white);
          ink('M-18 3L-13.5 -4', 3.4, C.white); det('M-12 3.6L-8.6 -2', null, C.white, 2);
        });
        if (he) { // short on top, long at the back: it is 1995
          const w = hx * .1, up = Math.min(8, hu * .1), top = `M-28 -40C-33 -58 -27 -68 ${n(-14 + w)} ${n(-70 - up)}C${n(-6 + w)} ${n(-80 - up)} ${n(16 + w)} ${n(-80 - up)} ${n(22 + w)} ${n(-70 - up)}C33 -66 32 -50 28 -40C28 -47 25 -52 20 -54C12 -50 4 -51 -1 -55C-7 -50 -15 -50 -20 -54C-25 -52 -28 -47 -28 -40Z`;
          add(top, C.line, C.line, W * 1.5); fill(top, C.hair); det(`M${n(-18 + w)} ${n(-63 - up)}C${n(-8 + w)} ${n(-74 - up)} ${n(6 + w)} ${n(-74 - up)} ${n(12 + w)} ${n(-70 - up)}C${n(2 + w)} ${n(-69 - up)} ${n(-8 + w)} -64 -13 -58Z`, C.hairLight); ink(`M-1 -55Q${n(4 + w)} -62 ${n(14 + w)} ${n(-64 - up)}M-20 -54Q-19 -59 -15 -62`, W * .45); det(`M20 -54C26 -54 29 -50 29 -45`, null, C.hairShade, 3); santa(); return;
        }
        // fringe
        const w = hx * .12, fr = `M${n(-6 + w)} -65C-30 -66 -37 -44 -30 -20C-28 -32 -22 -44 -4 -50C8 -46 22 -48 26 -40C28 -34 29 -28 30 -20C38 -46 28 -67 ${n(-6 + w)} -65Z`;
        add(fr, C.line, C.line, W * 1.5); fill(fr, C.hair);
        det('M-12 -60C-24 -56 -29 -45 -29 -34C-24 -44 -17 -51 -5 -55Z', C.hairLight); ink('M-4 -50C-6 -55 -7 -59 -4 -64', W * .45); det('M8 -49C16 -50 24 -46 28 -36', null, C.hairShade, 3); santa();
      });

      // arms and poles
      for (const { L, x0, y0, x2, y2, ex, ey, on } of arms) {
        if (p.back <= .5) pole({ L, x2, y2 });
        const lo = he ? cap(ex, ey, 10.5, ex, ey + .1, 10.5) + fore(ex, ey, x2, y2) : cap(ex, ey, 6.4, x2, y2, 5), [mx, my] = on(.82);
        add(lo, C.line, C.line, W * 2); fill(lo, C.skin); fill(he ? cap(mx, my, 11.4, ex, ey, 10.5) : cap(mx, my, 6.9, ex, ey, 6.4), C.skin);
if (he) det(under(ex, ey, 10.6, x2, y2, 6.8, .24, .86), C.skinShade); else { det(under(x0, y0, 9.2, ex, ey, 6.4, .82, .9), C.skinShade); det(under(ex, ey, 6.4, x2, y2, 5, .2, .9), C.skinShade); }
        const ux = x2 - ex, uy = y2 - ey, ul = Math.hypot(ux, uy) || 1, cx = x2 - ux / ul * 8, cy = y2 - uy / ul * 8;
        const gl = circ(x2, y2, 8.6), cu = cap(cx - uy / ul * 5, cy + ux / ul * 5, 3.6, cx + uy / ul * 5, cy - ux / ul * 5, 3.6);
        group([[gl, C.red], [cu, C.white]]);
        det(`M${n(x2 - 4)} ${n(y2 - 3)}q3 -3 6 -2`, null, '#ff8d92', 2.6);
      }
      if (p.stars && !small) for (const [x, y, r] of [[-19, 3, 13], [20, 3, 13], [1, -1, 16], [-8, 24, 12], [9, 25, 12], [4, 35, 11], [-13, 33, 10]]) add(circ(x, y, r), C.snow, C.whiteShade, 2.5);
      if (p.puff && !small) for (const [x, y, r] of [[-30, 15, 9], [-16, 19, 12], [1, 16, 12], [18, 19, 11], [33, 15, 8]]) add(circ(x, y, r * p.puff), C.snow, C.whiteShade, 2.5);
      if (p.stars && !small) for (const [x, y, r, k] of [[-36, -84, 9, 10], [-12, -99, 11, -12], [16, -97, 8, 20], [38, -80, 10, 0]]) at(nx + x, ny + y + 6, k, () => {
        let d = ''; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, t = i * 36 * R; d += (i ? 'L' : 'M') + n(q * Math.sin(t)) + ' ' + n(-q * Math.cos(t)); } add(d + 'Z', C.buckle, C.line, 3);
      });
    };
    if (p.rot) at(0, -p.hip, p.rot, () => at(0, p.hip, 0, main)); else main();
    return out;
  }

  const toSVG = (pose, opt) => svgOf(build(pose, opt));
  function svgOf(list) {
    return list.map(o => `<path d="${o.d}"${o.m.some((v, i) => v !== [1, 0, 0, 1, 0, 0][i]) ? ` transform="matrix(${o.m.map(v => Math.round(v * 1e4) / 1e4).join(' ')})"` : ''} fill="${o.f || 'none'}"${o.s ? ` stroke="${o.s}" stroke-width="${n(o.w)}"` : ''}/>`).join('\n');
  }
  // draw at x,y (snow contact point) with her total height in pixels
  function draw(ctx, pose, x, y, height, opt) {
    if (star.seen?.(ctx, pose, x, y, height, opt)) return; // the album wants to know where she is, and draws her itself
    paint(ctx, build(pose, opt || (height < 100 ? { small: true, line: 6.4 } : {})), x, y, height / 237);
  }
  function paint(ctx, list, x, y, k) { // shared by every character
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineJoin = ctx.lineCap = 'round';
    for (const o of list) {
      ctx.save(); ctx.transform(...o.m); const d = new Path2D(o.d);
      if (o.s) { ctx.strokeStyle = o.s; ctx.lineWidth = o.w; ctx.stroke(d); } if (o.f) { ctx.fillStyle = o.f; ctx.fill(d); }
      if (o.s && o.f && o.s !== o.f) { ctx.stroke(d); } ctx.restore();
    }
    ctx.restore();
  }
  return { star, C, BASE, POSES, STANCE, mix, mirror, live, build, toSVG, draw, svgOf, paint, circ, cap };
})();
export default Skier;
