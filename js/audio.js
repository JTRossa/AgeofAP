// Sound effects (synthesized), NPC talk babble, and background music (mp3 files).
let ctx = null;
const pref = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
let sfxOn = pref('ageofap.sfx') !== '0';
let musicOn = pref('ageofap.music') !== '0';

export function unlock() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
}
['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, unlock, { passive: true }));

export const isSfxOn = () => sfxOn;
export const isMusicOn = () => musicOn;
export function setSfx(on) { sfxOn = on; try { localStorage.setItem('ageofap.sfx', on ? '1' : '0'); } catch (e) {} }
export function setMusic(on) {
  musicOn = on; try { localStorage.setItem('ageofap.music', on ? '1' : '0'); } catch (e) {}
  if (!on && music) fadeTo(music, 0, 400, true);
  else if (on && currentTrack) playMusic(currentTrack.src, currentTrack.opts, true);
}
// legacy API used elsewhere
export const isMuted = () => !sfxOn;
export function setMuted(m) { setSfx(!m); unlock(); }

function tone(freq, dur, type = 'sine', vol = 0.15, delay = 0, slide = 0) {
  if (!sfxOn || !ctx) return;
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

// Nondescript "talking" blip, Animal Crossing style. voice = base pitch in Hz.
let lastBlip = 0;
export function babble(voice = 260) {
  if (!sfxOn || !ctx) return;
  const now = ctx.currentTime;
  if (now - lastBlip < 0.045) return;
  lastBlip = now;
  const f = voice * (0.85 + Math.random() * 0.4);
  const o = ctx.createOscillator(), g = ctx.createGain(), bp = ctx.createBiquadFilter();
  o.type = voice > 550 ? 'square' : 'triangle';
  o.frequency.setValueAtTime(f, now);
  o.frequency.exponentialRampToValueAtTime(f * (Math.random() < 0.5 ? 0.85 : 1.15), now + 0.06);
  bp.type = 'bandpass'; bp.frequency.value = f * 2.2; bp.Q.value = 1.2;
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(voice > 550 ? 0.035 : 0.09, now + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
  o.connect(bp).connect(g).connect(ctx.destination);
  o.start(now); o.stop(now + 0.09);
}

export const sfx = {
  click() { tone(660, 0.06, 'triangle', 0.08); },
  talk() { tone(520, 0.05, 'square', 0.04); tone(780, 0.05, 'square', 0.03, 0.05); },
  coin() { tone(988, 0.08, 'square', 0.07); tone(1319, 0.25, 'square', 0.07, 0.08); },
  wrong() { tone(220, 0.25, 'sawtooth', 0.06, 0, 0.6); },
  right() { tone(523, 0.1, 'triangle', 0.1); tone(659, 0.1, 'triangle', 0.1, 0.1); tone(784, 0.2, 'triangle', 0.1, 0.2); },
  quest() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.1, i * 0.12)); },
  // sparkly pickup for collectibles and clues
  collect() {
    [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, 0.22, 'sine', 0.09, i * 0.055));
    [2637, 3136, 3520].forEach((f, i) => tone(f, 0.35, 'sine', 0.03, 0.25 + i * 0.07));
    tone(392, 0.4, 'triangle', 0.06, 0, 2);
  },
  step() { tone(140, 0.04, 'sine', 0.03); },
  portal() { tone(200, 1.2, 'sine', 0.1, 0, 4); tone(300, 1.2, 'triangle', 0.05, 0.1, 3); },
};

// ---------- Music ----------
let music = null, currentTrack = null, duckLevel = 1;
function fadeTo(a, vol, ms, pauseAfter) {
  clearInterval(a._fade);
  const start = a.volume, t0 = performance.now();
  a._fade = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    a.volume = Math.max(0, Math.min(1, start + (vol - start) * k));
    if (k >= 1) { clearInterval(a._fade); if (pauseAfter) a.pause(); }
  }, 40);
}
export function playMusic(src, opts = {}, resume = false) {
  const o = Object.assign({ loop: true, volume: 0.35, fade: 1500 }, opts);
  if (!resume && currentTrack && currentTrack.src === src && music && !music.paused) { currentTrack.opts = o; music.loop = o.loop; fadeTo(music, o.volume * duckLevel, 600); return; }
  currentTrack = { src, opts: o };
  if (!musicOn) return;
  const old = music;
  if (old && !(resume && old.src.endsWith(src))) fadeTo(old, 0, 1200, true);
  if (resume && old && old.src.endsWith(src)) { old.play().catch(() => {}); fadeTo(old, o.volume * duckLevel, o.fade); return; }
  const a = new Audio(src); a.loop = o.loop; a.volume = 0;
  a.play().catch(() => {});
  fadeTo(a, o.volume * duckLevel, o.fade);
  music = a;
}
export function stopMusic(ms = 1500) { if (music) fadeTo(music, 0, ms, true); currentTrack = null; }
export function duckMusic(on) {
  duckLevel = on ? 0.4 : 1;
  if (music && currentTrack && musicOn && !music.paused) fadeTo(music, currentTrack.opts.volume * duckLevel, 500);
}
