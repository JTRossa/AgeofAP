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

# D gong pentatonic
base = 293.66  # D4
deg = [0, 2, 4, 7, 9]  # D E F# A B
def note(d, octave=0):
    o, i = divmod(d, 5)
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

# ---------- INTRO (cinematic, ~80s) ----------
def intro():
    L = 82; tr = np.zeros(int(SR * (L + 4)))
    # drone pad throughout, swelling
    p = pad([base / 4, base / 4 * 1.5, base / 2], L, 0.5)
    env = np.minimum(1, np.arange(len(p)) / (SR * 8)) * np.minimum(1, (len(p) - np.arange(len(p))) / (SR * 5))
    mix_in(tr, p * env, 0)
    # time-vortex shimmer bells at start
    for k, d in enumerate([9, 7, 4, 2, 0, -1, -3]):
        mix_in(tr, bell(note(d, 1), 3.5, 0.12), 0.6 + k * 0.6)
    # guzheng arpeggios from 7s
    arp = [0, 2, 4, 7, 9, 7, 4, 2]
    beat = 0.42
    t = 7.0; bar = 0
    while t < L - 6:
        for k, d in enumerate(arp):
            mix_in(tr, ks_pluck(note(d - 5), 2.5, 0.5, 0.35 if k == 0 else 0.22), t + k * beat)
        if bar % 2 == 0: mix_in(tr, ks_pluck(note(-10), 3.5, 0.3, 0.4), t)
        t += beat * 8; bar += 1
    # flute melody (dizi style) from 18s
    mel = [(4, 1.5), (7, 0.75), (9, 0.75), (7, 3), (4, 1.5), (2, 1.5), (0, 3),
           (2, 1.5), (4, 0.75), (7, 0.75), (9, 1.5), (12, 1.5), (9, 3), (7, 1.5), (4, 1.5), (7, 4),
           (9, 1.5), (12, 1.5), (14, 3), (12, 1.5), (9, 1.5), (7, 3), (4, 1.5), (2, 0.75), (4, 0.75), (0, 5)]
    t = 18.0
    for d, du in mel:
        dur = du * beat * 2
        mix_in(tr, flute(note(d), dur * 1.05, 0.22), t); t += dur
        if t > L - 4: break
    # gong hits at section changes
    for tt in (6.8, 32, 52):
        n = int(4 * SR); x = np.arange(n) / SR
        g = (np.sin(2 * np.pi * 98 * x) + 0.6 * np.sin(2 * np.pi * 131 * x * (1 + 0.01 * x)) + 0.3 * np.sin(2 * np.pi * 207 * x)) * np.exp(-x * 0.9) * 0.18
        mix_in(tr, g, tt)
    master(tr[:int(SR * (L + 2))], 'intro')

# ---------- WALKING LOOP (seamless) ----------
def walk():
    bpm = 84; beat = 60 / bpm; bars = 24; L = bars * 4 * beat
    tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    chords = [[0, 7], [-1, 4], [2, 9], [0, 4]]  # simple drone roots (degrees)
    for b in range(bars):
        t0 = b * 4 * beat
        root = [0, -2, 2, 0][b % 4]
        mix_in(tr, ks_pluck(note(root - 10), 4, 0.25, 0.3), t0)
        # gentle ostinato
        pat = [0, 4, 7, 4] if b % 2 == 0 else [0, 4, 9, 7]
        for k in range(8):
            d = pat[k % 4] + root
            mix_in(tr, ks_pluck(note(d - 5), 2.0, 0.55, 0.14), t0 + k * beat / 2)
        # percussion
        mix_in(tr, drum(0.18), t0)
        if b % 2 == 1: mix_in(tr, drum(0.12), t0 + 2.5 * beat)
        for k in (1, 3): mix_in(tr, woodblock(0.06), t0 + k * beat)
    # melody phrases (guzheng lead) in bars 4-11 and 16-23
    phrase1 = [(7, 1), (9, 0.5), (12, 0.5), (9, 1), (7, 1), (4, 2), (7, 1), (4, 1), (2, 1), (0, 1), (2, 2), (4, 2)]
    phrase2 = [(9, 1), (12, 1), (14, 1.5), (12, 0.5), (9, 2), (7, 1), (9, 1), (7, 1), (4, 1), (2, 2), (0, 2)]
    for start, ph in ((4, phrase1), (8, phrase2), (16, phrase2), (20, phrase1)):
        t = start * 4 * beat
        for d, du in ph:
            mix_in(tr, ks_pluck(note(d), 2.5, 0.65, 0.26), t)
            if du >= 2: mix_in(tr, ks_pluck(note(d), 2.0, 0.65, 0.12), t + beat * 0.25)  # tremolo hint
            t += du * beat
    # flute colour in bars 12-15
    t = 12 * 4 * beat
    for d, du in [(4, 2), (7, 2), (9, 4), (7, 2), (4, 2), (2, 4)]:
        mix_in(tr, flute(note(d), du * beat * 1.05, 0.12), t); t += du * beat
    # soft pad
    mix_in(tr, pad([base / 4, base / 4 * 1.5], L + tail, 0.18), 0)
    # wrap tail into start for seamless loop
    n = int(SR * L)
    out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    # reverb with wrap
    x = np.concatenate([out, out])
    x = reverb(x)
    loop = x[n:2 * n]
    loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/walk.raw', '-b:a', '96k', '/tmp/music/walk.mp3'], check=True)
    print('walk loop seconds', L)

which = sys.argv[1]
intro() if which == 'intro' else walk()
