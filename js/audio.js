// Tiny synthesized sound effects (no audio files). Muted by default.
let ctx = null;
let muted = true;

export function isMuted() { return muted; }
export function setMuted(m) {
  muted = m;
  if (!muted && !ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
}

function tone(freq, dur, type = 'sine', vol = 0.15, delay = 0, slide = 0) {
  if (muted || !ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  click() { tone(660, 0.06, 'triangle', 0.08); },
  talk() { tone(520, 0.05, 'square', 0.04); tone(780, 0.05, 'square', 0.03, 0.05); },
  coin() { tone(988, 0.08, 'square', 0.07); tone(1319, 0.25, 'square', 0.07, 0.08); },
  wrong() { tone(220, 0.25, 'sawtooth', 0.06, 0, 0.6); },
  right() { tone(523, 0.1, 'triangle', 0.1); tone(659, 0.1, 'triangle', 0.1, 0.1); tone(784, 0.2, 'triangle', 0.1, 0.2); },
  quest() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.1, i * 0.12)); },
  step() { tone(140, 0.04, 'sine', 0.03); },
  portal() { tone(200, 1.2, 'sine', 0.1, 0, 4); tone(300, 1.2, 'triangle', 0.05, 0.1, 3); }
};
