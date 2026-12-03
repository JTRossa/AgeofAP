# Main theme for the world map / game intro: adventurous, not tied to one region. Loops seamlessly.
import os
exec(open(os.path.join(os.path.dirname(__file__), '_synth_base.py')).read())
def timp(amp=0.4):
    n = int(0.9 * SR); t = np.arange(n) / SR
    f = 70 * np.exp(-t * 3) + 55
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4) * amp
def brass(freq, dur, amp=0.18):
    n = int(SR * dur); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * freq * k * t) / k ** 1.2 for k in range(1, 7))
    env = np.minimum(1, t / 0.08) * np.minimum(1, (dur - t) / 0.2)
    b, a = sg.butter(2, min(0.99, 3000 / (SR / 2))); return sg.lfilter(b, a, x) * env * amp
bpm = 96; beat = 60 / bpm; bars = 24; L = bars * 4 * beat; tail = 4.0
tr = np.zeros(int(SR * (L + tail)))
prog = [0, 3, 4, 2]  # degrees for bass roots
for b in range(bars):
    t0 = b * 4 * beat; root = prog[b % 4]
    mix_in(tr, ks_pluck(note(root - 10), 3.5, 0.3, 0.32), t0)
    mix_in(tr, ks_pluck(note(root - 5), 3.0, 0.3, 0.18), t0 + 2 * beat)
    for k in range(8):
        d = [0, 2, 4, 2][k % 4] + root
        mix_in(tr, ks_pluck(note(d), 1.4, 0.6, 0.09), t0 + k * beat / 2)
    mix_in(tr, timp(0.3), t0)
    if b % 2 == 1: mix_in(tr, timp(0.18), t0 + 3 * beat); mix_in(tr, timp(0.14), t0 + 3.5 * beat)
mel = [(4, 2), (5, 1), (7, 1), (9, 3), (7, 1), (5, 2), (4, 2), (2, 4), (4, 2), (5, 1), (7, 1), (9, 2), (11, 2), (12, 6), (11, 2)]
for start in (4, 16):
    t = start * 4 * beat
    for d, du in mel:
        mix_in(tr, brass(note(d - 5), du * beat * 0.98, 0.12), t)
        mix_in(tr, flute(note(d), du * beat * 1.02, 0.08), t); t += du * beat
for k, d in enumerate([9, 7, 4, 2, 0]):
    mix_in(tr, bell(note(d, 1), 3.0, 0.06), (12 * 4 + k) * beat)
mix_in(tr, pad([base / 4, base / 4 * 1.5, base / 2 * 1.25], L + tail, 0.2), 0)
n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]; loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
(loop * 32767).astype(np.int16).tofile('/tmp/music/theme.raw')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/theme.raw', '-b:a', '96k', '/tmp/music/theme.mp3'], check=True)
print('theme', L)
