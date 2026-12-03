import numpy as np, scipy.signal as sg, subprocess, sys
SR = 44100
rng = np.random.default_rng(7)

def ks_pluck(freq, dur, bright=0.5, amp=0.5):
    n = int(SR * dur); p = int(SR / freq)
    buf = rng.uniform(-1, 1, p)
    # brighter attack: blend with filtered noise
    buf = sg.lfilter([bright, 1 - bright], [1], buf)
    out = np.zeros(n); idx = 0
    decay = 0.996 if freq < 300 else 0.994
    for i in range(n):
        out[i] = buf[idx]
        nxt = (idx + 1) % p
        buf[idx] = decay * 0.5 * (buf[idx] + buf[nxt])
        idx = nxt
    env = np.minimum(1, np.arange(n) / (0.002 * SR))
    # slight pitch-bend "guzheng" press is skipped; add body resonance
    out = sg.lfilter(*sg.butter(2, [freq * 0.8 / (SR / 2), min(0.99, 6000 / (SR / 2))], 'band'), out) * 0.6 + out * 0.4
    return out * env * amp

def flute(freq, dur, amp=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.4)
    ph = 2 * np.pi * np.cumsum(freq * vib) / SR
    tone = np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    breath = sg.lfilter(*sg.butter(2, [freq * 1.5 / (SR / 2), min(0.99, freq * 4 / (SR / 2))], 'band'), rng.normal(0, 1, n)) * 0.15
    a = min(0.12, dur * 0.3); r = min(0.25, dur * 0.4)
    env = np.ones(n); na = int(a * SR); nr = int(r * SR)
    env[:na] = np.linspace(0, 1, na); env[-nr:] = np.linspace(1, 0, nr)
    return (tone + breath) * env * amp

def bell(freq, dur, amp=0.2):
    n = int(SR * dur); t = np.arange(n) / SR
    mod = 2.0 * np.exp(-t * 2) * np.sin(2 * np.pi * freq * 1.4 * t)
    return np.sin(2 * np.pi * freq * t + mod) * np.exp(-t * 1.6) * amp

def pad(freqs, dur, amp=0.12):
    n = int(SR * dur); t = np.arange(n) / SR
    out = np.zeros(n)
    for f in freqs:
        for det in (-0.15, 0, 0.15):
            out += sg.sawtooth(2 * np.pi * (f + det) * t)
    b, a = sg.butter(2, 900 / (SR / 2))
    out = sg.lfilter(b, a, out) / (len(freqs) * 3)
    lfo = 0.75 + 0.25 * np.sin(2 * np.pi * 0.08 * t)
    return out * lfo * amp

def woodblock(amp=0.2):
    n = int(0.12 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 900 * t) + 0.5 * np.sin(2 * np.pi * 1400 * t)) * np.exp(-t * 60) * amp

def drum(amp=0.35):
    n = int(0.5 * SR); t = np.arange(n) / SR
    f = 110 * np.exp(-t * 8) + 55
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * amp

def reverb(x, secs=2.6, mix=0.28):
    n = int(secs * SR)
    ir = rng.normal(0, 1, n) * np.exp(-np.arange(n) / SR * 3.2)
    ir = sg.lfilter(*sg.butter(1, 5000 / (SR / 2)), ir); ir /= np.sqrt(np.sum(ir ** 2))
    wet = sg.fftconvolve(x, ir)[:len(x)]
    return x * (1 - mix) + wet * mix * 1.2

# D Hijaz: D Eb F# G A Bb C
base = 293.66
deg = [0, 1, 4, 5, 7, 8, 10]
def note(d, octave=0):
    o, i = divmod(d, 7)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)

def mix_in(track, sig, t):
    i = int(t * SR); j = min(len(track), i + len(sig))
    track[i:j] += sig[:j - i]

def master(x, name, loop=False):
    x = reverb(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.85
    pcm = (x * 32767).astype(np.int16)
    raw = f'/tmp/music/{name}.raw'
    pcm.tofile(raw)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', raw, '-b:a', '96k', f'/tmp/music/{name}.mp3'], check=True)


def oud(freq, dur, amp=0.4):
    x = ks_pluck(freq, dur, 0.35, amp)
    b, a = sg.butter(2, 2600 / (SR / 2)); return sg.lfilter(b, a, x) * 1.3
def ney(freq, dur, amp=0.22):
    x = flute(freq, dur, amp)
    n = len(x); t = np.arange(n) / SR
    breath = sg.lfilter(*sg.butter(2, [800 / (SR / 2), 5000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * 0.05 * amp * 4
    return x + breath * np.minimum(1, t / 0.2)
def doum(amp=0.35):
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = 90 * np.exp(-t * 10) + 60
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * amp
def tek(amp=0.12):
    n = int(0.08 * SR); t = np.arange(n) / SR
    return (sg.lfilter(*sg.butter(2, [2500 / (SR / 2), 9000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * np.exp(-t * 70)) * amp * 3

def b_intro():
    L = 80; tr = np.zeros(int(SR * (L + 4)))
    p = pad([base / 4, base / 4 * 1.5], L, 0.55)
    env = np.minimum(1, np.arange(len(p)) / (SR * 6)) * np.minimum(1, (len(p) - np.arange(len(p))) / (SR * 5))
    mix_in(tr, p * env, 0)
    for k, d in enumerate([11, 10, 8, 7, 5, 4, 3, 1]):
        mix_in(tr, bell(note(d), 3.0, 0.1), 0.4 + k * 0.45)
    beat = 0.36
    # oud taqsim (free improvisation feel) 6-20s
    t = 6.0
    phrase = [0, 1, 2, 1, 0, -1, 0, 2, 3, 4, 3, 2, 1, 2, 0]
    for d in phrase:
        mix_in(tr, oud(note(d - 7), 2.2, 0.38), t); t += beat * (1.5 if d == 0 else 1.0)
    # rhythm + melody 20s onward
    t = 20.0
    while t < L - 6:
        for k, kind in enumerate(['D', 'T', '', 'T', 'D', '', 'T', '']):
            if kind == 'D': mix_in(tr, doum(0.28), t + k * beat / 2)
            elif kind == 'T': mix_in(tr, tek(0.09), t + k * beat / 2)
        for k, d in enumerate([0, 2, 4, 2]):
            mix_in(tr, oud(note(d - 7), 1.8, 0.18), t + k * beat)
        t += beat * 4
    mel = [(4, 2), (5, 1), (4, 1), (2, 2), (1, 2), (0, 4), (2, 2), (4, 1), (5, 1), (7, 2), (8, 2), (7, 4), (5, 2), (4, 2), (2, 2), (1, 1), (2, 1), (0, 6)]
    t = 24.0
    for d, du in mel:
        dur = du * beat
        mix_in(tr, ney(note(d), dur * 1.05, 0.2), t); t += dur
        if t > L - 4: break
    for tt in (5.8, 20, 48):
        n = int(3 * SR); x = np.arange(n) / SR
        g = (np.sin(2 * np.pi * 73 * x) + 0.5 * np.sin(2 * np.pi * 110 * x)) * np.exp(-x * 1.4) * 0.22
        mix_in(tr, g, tt)
    master(tr[:int(SR * (L + 2))], 'b_intro')

def b_walk():
    bpm = 92; beat = 60 / bpm; bars = 24; L = bars * 4 * beat; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    for b in range(bars):
        t0 = b * 4 * beat
        root = [0, 0, -1, 0][b % 4]
        mix_in(tr, oud(note(root - 14), 3.5, 0.32), t0)
        for k in range(8):
            d = [0, 4, 2, 4][k % 4] + root
            mix_in(tr, oud(note(d - 7), 1.6, 0.12), t0 + k * beat / 2)
        # maqsum: D T . T D . T .
        for k, kind in enumerate(['D', 'T', '', 'T', 'D', '', 'T', '']):
            if kind == 'D': mix_in(tr, doum(0.22), t0 + k * beat / 2)
            elif kind == 'T': mix_in(tr, tek(0.07), t0 + k * beat / 2)
    ph1 = [(4, 1), (5, 0.5), (4, 0.5), (2, 1), (1, 1), (2, 2), (4, 1), (2, 1), (1, 1), (0, 1), (1, 2), (0, 2)]
    ph2 = [(7, 1), (8, 1), (7, 1), (5, 1), (4, 2), (5, 1), (4, 1), (2, 2), (1, 2), (0, 4)]
    for start, ph in ((4, ph1), (8, ph2), (16, ph2), (20, ph1)):
        t = start * 4 * beat
        for d, du in ph:
            mix_in(tr, oud(note(d), 2.0, 0.24), t); t += du * beat
    t = 12 * 4 * beat
    for d, du in [(4, 2), (5, 2), (7, 4), (5, 2), (4, 2), (2, 4)]:
        mix_in(tr, ney(note(d), du * beat * 1.05, 0.13), t); t += du * beat
    mix_in(tr, pad([base / 4, base / 4 * 1.5], L + tail, 0.16), 0)
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]
    loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/b_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/b_walk.raw', '-b:a', '96k', '/tmp/music/b_walk.mp3'], check=True)

which = sys.argv[-1]
b_intro() if which == 'intro' else b_walk()
