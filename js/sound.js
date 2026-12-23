// All sound is synthesised, so there is nothing to download and nothing to license.
let ac, out, wind, windF, muted = false, band, bandF, playing = false, wanted = true;
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try {
    ac = new A(); out = ac.createGain(); out.gain.value = muted ? 0 : .5; out.connect(ac.destination);
    const s = ac.createBufferSource(); s.buffer = noise(2); s.loop = true; windF = ac.createBiquadFilter(); windF.type = 'bandpass'; windF.frequency.value = 700; windF.Q.value = .7; wind = ac.createGain(); wind.gain.value = 0; s.connect(windF).connect(wind).connect(out); s.start(); band = ac.createGain(); band.gain.value = 0; bandF = ac.createBiquadFilter(); bandF.type = 'lowpass'; bandF.frequency.value = 1200; band.connect(bandF).connect(out);
  } catch { ac = null; }
}
export function mute(m) { muted = m; if (ac) out.gain.setTargetAtTime(m ? 0 : .5, ac.currentTime, .02); }
// ---- the tune: one bar of drums, eight bars of 1995 ----
const BEAT = 60 / 138 / 4, ROOT = [57, 57, 53, 53, 60, 60, 55, 55]; // A minor, F, C, G
const LEAD = ['0..0..3.7..5.3..', '0..0..3.8..7.5..', '0..0..4.9..7.4..', '0..4..7.12..9.7..', '0..0..4.7..5.4..', '7..4..0.4..7.9..', '0..0..4.7..9.7..', '12..11..9.7..4.2..'].map(b => { const o = []; for (const t of b.match(/\d+|\./g)) o.push(t === '.' ? null : +t); return o; });
let nextT = 0, at16 = 0; const hz = n => 440 * 2 ** ((n - 69) / 12);
function note(f, t, len, vol, type, cut = 0) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (cut) o.frequency.exponentialRampToValueAtTime(cut, t + len * .8); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(band); o.start(t); o.stop(t + len + .02); }
function tick(t, len, vol, f) { const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hiss.b ||= noise(1); q.type = 'highpass'; q.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(q).connect(g).connect(band); s.start(t, Math.random() * .5); s.stop(t + len); }
export function music(on, energy = 0) { // call every frame
  if (!ac || !band) return; const go = on && wanted && !muted, now = ac.currentTime; if (go !== playing) { playing = go; band.gain.setTargetAtTime(go ? .34 : 0, now, go ? .05 : .15); if (go) { nextT = now + .06; at16 = 0; } }
  if (!go) return; bandF.frequency.setTargetAtTime(900 + energy * 9000, now, .3); if (nextT < now - .3) nextT = now + .05;
  while (nextT < now + .14) {
    const i = at16 % 16, bar = Math.floor(at16 / 16), b = bar % 8, r = ROOT[b], t = nextT, full = bar % 16 >= 4;
    if (i % 4 === 0) note(150, t, .2, .95, 'sine', 45); if (i % 4 === 2) { tick(t, .05, .22, 8000); note(hz(r - 24), t, BEAT * 1.8, .42, 'sawtooth'); } if (i % 8 === 4) tick(t, .13, .4, 1800); if (i % 2) tick(t, .025, .07, 9000);
    if (i % 4 === 2 && full) for (const q of [0, r === 57 ? 3 : 4, 7]) note(hz(r + q), t, BEAT * 1.5, .1, 'sawtooth');
    const n = LEAD[b][i]; if (n != null && bar % 16 >= 8) { note(hz(r + 12 + n), t, BEAT * 2.2, .16, 'square'); note(hz(r + 12 + n) * 1.006, t, BEAT * 2.2, .1, 'sawtooth'); }
    nextT += BEAT; at16++;
  }
}
export const wantMusic = on => { wanted = on; };
export function rest(on) { if (!ac) return; on ? ac.suspend() : ac.resume(); }
function noise(sec) { const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
export function glide(speed, steer, ground) { if (!ac) return; const t = ac.currentTime; wind.gain.setTargetAtTime(ground ? .05 + speed * .1 + Math.abs(steer) * .22 : speed * .04, t, .05); windF.frequency.setTargetAtTime(500 + Math.abs(steer) * 1500 + speed * 500, t, .05); }
function tone(f, to, len, vol = .2, type = 'triangle', wait = 0) { const t = ac.currentTime + wait, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); }
function hiss(f, len, vol = .3, type = 'lowpass', wait = 0) { const t = ac.currentTime + wait, s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hiss.b ||= noise(1); q.type = type; q.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(q).connect(g).connect(out); s.start(t); s.stop(t + len); }
let run = 0, runT = 0;
const FX = {
  hop: () => tone(240, 520, .14, .16), land: e => hiss(e.big ? 700 : 1200, e.big ? .3 : .14, e.big ? .5 : .25),
  star: () => { run = ac.currentTime - runT < .6 ? Math.min(12, run + 1) : 0; runT = ac.currentTime; const f = 660 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28][run] / 12); tone(f, f, .16, .13, 'square'); },
  near: () => hiss(3500, .16, .25, 'highpass'), over: () => tone(520, 780, .16, .14), ramp: () => { tone(200, 900, .4, .2); }, pop: () => { tone(200, 1200, .4, .22); tone(900, 1350, .25, .12, 'square', .12); },
  gap: () => tone(330, 660, .22, .16), far: () => tone(500, 750, .2, .13), blur: () => { tone(900, 300, .3, .18, 'sine'); tone(300, 900, .2, .1, 'sine', .2); },
  spot: () => { tone(1250, 1250, .07, .1, 'square'); tone(1250, 1250, .07, .1, 'square', .13); }, flash: () => { hiss(5000, .05, .5, 'highpass'); hiss(2500, .07, .4, 'bandpass', .09); },
  enter: e => { if (e.kind === 'groomer') { for (let i = 0; i < 3; i++) tone(880, 880, .14, .1, 'square', i * .3); } else if (e.kind === 'boarders') tone(180, 420, .3, .12, 'sawtooth'); else if (e.kind === 'school') { tone(2100, 2300, .12, .1, 'square'); tone(2100, 2300, .22, .1, 'square', .18); } else if (e.kind === 'influencer') { tone(990, 990, .08, .1, 'sine'); tone(1320, 1320, .12, .1, 'sine', .1); } else if (e.kind === 'sauna') tone(500, 250, .35, .12, 'sawtooth'); else if (e.kind === 'dog') { tone(340, 190, .1, .25, 'sawtooth'); } },
  count: () => tone(620, 620, .1, .16, 'square'), back: () => tone(300, 600, .25, .14, 'sine'),
  dodge: () => tone(600, 1000, .12, .12, 'square'), dog: () => { tone(320, 180, .12, .3, 'sawtooth'); tone(300, 160, .14, .3, 'sawtooth', .2); }, gust: () => hiss(900, .7, .45, 'bandpass'), hooked: () => { tone(300, 900, .5, .2, 'sawtooth'); hiss(1800, .2, .3, 'bandpass'); },
  cover: () => { hiss(380, .35, .9); tone(130, 60, .2, .25, 'sine'); }, shake: () => { for (let i = 0; i < 4; i++) hiss(2600, .06, .22, 'bandpass', i * .06); }, pants: () => { tone(950, 190, .42, .16, 'sine'); tone(120, 90, .12, .25, 'triangle', .43); },
  all: () => [659, 784, 988, 1319, 1568].forEach((f, i) => tone(f, f, .22, .15, 'square', i * .08)),
  crash: () => { hiss(500, .5, .8); tone(180, 50, .35, .35); }, fall: () => tone(1100, 110, .9, .2, 'sine'), finish: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .25, .15, 'square', i * .1)),
  caught: e => { if (e.by !== 'flash') FX.flash(); [392, 370, 349, 262].forEach((f, i) => tone(f, f, i > 2 ? .6 : .2, .16, 'sawtooth', .25 + i * .2)); }
};
export function play(e) { if (ac && !muted && FX[e.type]) FX[e.type](e); }
