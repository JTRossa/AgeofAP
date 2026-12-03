# Cusco music, Andean style: quena flute, siku panpipes, charango strums, bombo drum. Huayno rhythm, A minor pentatonic.
exec(open(__file__.replace('_synth_cusco.py', '_synth_base.py')).read())
base = 440.0
deg = [0, 3, 5, 7, 10]
def note(d, octave=0):
    o, i = divmod(d, 5)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def quena(freq, dur, amp=0.2):
    x = flute(freq, dur, amp)
    n = len(x); t = np.arange(n) / SR
    breath = sg.lfilter(*sg.butter(2, [1500 / (SR / 2), 7000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * 0.25 * amp
    return x + breath * np.exp(-t * 3)
def siku(freq, dur, amp=0.14):
    n = int(SR * dur); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * freq * t) + 0.12 * np.sin(4 * np.pi * freq * t)
    br = sg.lfilter(*sg.butter(2, [freq * 0.9 / (SR / 2), min(0.99, freq * 3 / (SR / 2))], 'band'), rng.normal(0, 1, n)) * 0.5
    env = np.minimum(1, t / 0.03) * np.exp(-t * 1.5)
    return (x + br) * env * amp
def charango(freqs, amp=0.09):
    out = np.zeros(int(SR * 1.2))
    for k, f in enumerate(freqs):
        p = ks_pluck(f, 1.2, 0.7, amp); s = int(k * 0.012 * SR); out[s:] += p[:len(out) - s]
    return out
def bombo(amp=0.3):
    n = int(0.5 * SR); t = np.arange(n) / SR
    f = 80 * np.exp(-t * 9) + 50
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)
    x[:int(0.01 * SR)] += rng.normal(0, 0.4, int(0.01 * SR))
    return x * amp
CH = [[0, 2, 4], [1, 3, 5], [-1, 1, 3], [0, 2, 4]]
MEL = [(4, 1), (3, 0.5), (2, 0.5), (3, 1), (4, 1), (5, 2), (4, 1), (3, 1), (2, 1), (1, 1), (0, 2), (2, 1), (1, 0.5), (0, 0.5), (-1, 1), (0, 1), (2, 2), (3, 2)]
def c_intro():
    L = 82; tr = np.zeros(int(SR * (L + 4)))
    p = pad([base / 4, base / 4 * 1.5], L, 0.35)
    env = np.minimum(1, np.arange(len(p)) / (SR * 6)) * np.minimum(1, (len(p) - np.arange(len(p))) / (SR * 5))
    mix_in(tr, p * env, 0)
    t = 1.0
    for d, du in [(4, 3), (3, 1), (2, 2), (0, 2), (2, 1), (3, 1), (4, 4), (5, 2), (4, 2), (2, 4)]:
        mix_in(tr, quena(note(d), du * 0.55 * 1.05, 0.22), t); t += du * 0.55
    beat = 0.42; t = 16.0; b = 0
    while t < L - 7:
        ch = CH[(b // 2) % 4]
        mix_in(tr, bombo(0.28), t); mix_in(tr, bombo(0.18), t + beat * 1.5)
        for k in range(4): mix_in(tr, charango([note(c - 5) for c in ch], 0.07), t + k * beat / 2 * (1 if k % 2 == 0 else 1.0))
        t += beat * 2; b += 1
    t = 20.0
    for rep in range(2):
        for d, du in MEL:
            mix_in(tr, quena(note(d), du * beat * 1.05, 0.2), t); t += du * beat
            if t > L - 6: break
    t = 46.0
    for d, du in MEL[:10]:
        mix_in(tr, siku(note(d + 2), du * beat, 0.12), t); t += du * beat
    master(tr[:int(SR * (L + 2))], 'c_intro')
def c_walk():
    bpm = 96; beat = 60 / bpm; bars = 24; L = bars * 2 * beat * 2; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    t = 0.0; b = 0
    while t < L - 0.01:
        ch = CH[(b // 2) % 4]
        mix_in(tr, bombo(0.24), t); mix_in(tr, bombo(0.14), t + beat * 1.5)
        for k in range(4): mix_in(tr, charango([note(c - 5) for c in ch], 0.06), t + k * beat / 2)
        t += beat * 2; b += 1
    for start in (8, 32):
        t = start * beat
        for d, du in MEL:
            mix_in(tr, quena(note(d), du * beat * 1.05, 0.15), t); t += du * beat
    t = 60 * beat
    for d, du in MEL[:12]:
        mix_in(tr, siku(note(d), du * beat, 0.1), t); t += du * beat
    mix_in(tr, pad([base / 4, base / 4 * 1.5], L + tail, 0.1), 0)
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]
    loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/c_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/c_walk.raw', '-b:a', '96k', '/tmp/music/c_walk.mp3'], check=True)
which = sys.argv[-1]
c_intro() if which == 'intro' else c_walk()
