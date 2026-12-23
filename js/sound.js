// All sound is synthesised, so there is nothing to download and nothing to license.
let ac, out, wind, windF, muted = false;
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try {
    ac = new A(); out = ac.createGain(); out.gain.value = muted ? 0 : .5; out.connect(ac.destination);
    const s = ac.createBufferSource(); s.buffer = noise(2); s.loop = true; windF = ac.createBiquadFilter(); windF.type = 'bandpass'; windF.frequency.value = 700; windF.Q.value = .7; wind = ac.createGain(); wind.gain.value = 0; s.connect(windF).connect(wind).connect(out); s.start();
  } catch { ac = null; }
}
export function mute(m) { muted = m; if (ac) out.gain.setTargetAtTime(m ? 0 : .5, ac.currentTime, .02); }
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
  enter: e => { if (e.kind === 'groomer') { for (let i = 0; i < 3; i++) tone(880, 880, .14, .1, 'square', i * .3); } else if (e.kind === 'boarders') tone(180, 420, .3, .12, 'sawtooth'); else if (e.kind === 'dog') { tone(340, 190, .1, .25, 'sawtooth'); } },
  dodge: () => tone(600, 1000, .12, .12, 'square'), dog: () => { tone(320, 180, .12, .3, 'sawtooth'); tone(300, 160, .14, .3, 'sawtooth', .2); }, gust: () => hiss(900, .7, .45, 'bandpass'), hooked: () => { tone(300, 900, .5, .2, 'sawtooth'); hiss(1800, .2, .3, 'bandpass'); },
  cover: () => { hiss(380, .35, .9); tone(130, 60, .2, .25, 'sine'); }, shake: () => { for (let i = 0; i < 4; i++) hiss(2600, .06, .22, 'bandpass', i * .06); }, pants: () => { tone(950, 190, .42, .16, 'sine'); tone(120, 90, .12, .25, 'triangle', .43); },
  crash: () => { hiss(500, .5, .8); tone(180, 50, .35, .35); }, fall: () => tone(1100, 110, .9, .2, 'sine'), finish: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, .25, .15, 'square', i * .1)),
  caught: e => { if (e.by !== 'flash') FX.flash(); [392, 370, 349, 262].forEach((f, i) => tone(f, f, i > 2 ? .6 : .2, .16, 'sawtooth', .25 + i * .2)); }
};
export function play(e) { if (ac && !muted && FX[e.type]) FX[e.type](e); }
