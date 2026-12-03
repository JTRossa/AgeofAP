# Angkor music, pinpeat style: roneat (bamboo xylophone), kong vong (gong circle), sralai (reed oboe),
# skor thom drums and chhing finger cymbals. Pentatonic on G.
exec(open(__file__.replace('_synth_angkor.py', '_synth_base.py')).read())
base = 196.0 * 2  # G4
deg = [0, 2, 4, 7, 9]
def note(d, octave=0):
    o, i = divmod(d, 5)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def roneat(freq, amp=0.3):
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * freq * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * freq * 3.9 * t) * np.exp(-t * 22) + 0.15 * np.sin(2 * np.pi * freq * 9.2 * t) * np.exp(-t * 40)
    click = rng.normal(0, 1, int(0.004 * SR)) * 0.3
    x[:len(click)] += click
    return x * amp
def kong(freq, amp=0.18):
    n = int(2.5 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * freq * t) + 0.4 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 2) + 0.2 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 4)
    return x * np.exp(-t * 1.5) * np.minimum(1, t / 0.003) * amp
def sralai(freq, dur, amp=0.12):
    n = int(SR * dur); t = np.arange(n) / SR
    vib = 1 + 0.008 * np.sin(2 * np.pi * 5.8 * t) * np.minimum(1, t / 0.3)
    ph = 2 * np.pi * np.cumsum(freq * vib) / SR
    x = sg.sawtooth(ph, 0.5) * 0.5 + sg.square(ph, 0.3) * 0.5
    x = sg.lfilter(*sg.butter(2, [freq * 0.9 / (SR / 2), min(0.99, 3200 / (SR / 2))], 'band'), x)
    a = min(0.06, dur * 0.2); r = min(0.15, dur * 0.3); env = np.ones(n); na = int(a * SR); nr = int(r * SR)
    env[:na] = np.linspace(0, 1, na); env[-nr:] = np.linspace(1, 0, nr)
    return x * env * amp * 2.2
def chhing(open_=True, amp=0.06):
    n = int((0.6 if open_ else 0.08) * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t) for f in (3150, 4420, 5980, 7300)) / 4
    return x * np.exp(-t * (6 if open_ else 70)) * amp
def skor(amp=0.3):
    n = int(0.6 * SR); t = np.arange(n) / SR
    f = 95 * np.exp(-t * 6) + 62
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6) * amp
def gong(amp=0.25):
    n = int(5 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 98 * t) + 0.5 * np.sin(2 * np.pi * 98 * 2.4 * t) * np.exp(-t) + 0.3 * np.sin(2 * np.pi * 147.3 * t)
    return x * np.exp(-t * 0.8) * amp

MEL = [4, 5, 7, 5, 4, 2, 4, 3, 2, 0, 2, 3, 4, 3, 2, 1, 2, 0, 1, 2, 4, 5, 4, 2, 3, 2, 0, -1, 0, 2, 1, 0]
def a_intro():
    L = 82; tr = np.zeros(int(SR * (L + 4)))
    p = pad([base / 4, base / 4 * 1.5], L, 0.5)
    env = np.minimum(1, np.arange(len(p)) / (SR * 6)) * np.minimum(1, (len(p) - np.arange(len(p))) / (SR * 5))
    mix_in(tr, p * env, 0)
    for tt in (0.3, 16, 40, 64): mix_in(tr, gong(0.3), tt)
    # kong vong rolls in, free tempo
    t = 2.0
    for k, d in enumerate([0, 2, 4, 5, 7, 9, 7, 5, 4, 2]):
        mix_in(tr, kong(note(d - 5), 0.16), t); t += 0.5 + 0.05 * k
    # pinpeat proper from 16s
    beat = 0.42; t = 16.0; i = 0
    while t < L - 7:
        d = MEL[i % len(MEL)]
        mix_in(tr, roneat(note(d), 0.22), t); mix_in(tr, roneat(note(d + 5), 0.1), t + beat / 2)
        mix_in(tr, kong(note(d - 5), 0.1), t)
        if i % 2 == 0: mix_in(tr, chhing(True), t)
        else: mix_in(tr, chhing(False), t)
        if i % 4 == 0: mix_in(tr, skor(0.26), t)
        if i % 8 == 6: mix_in(tr, skor(0.18), t + beat / 2)
        t += beat; i += 1
    t = 24.0
    for d, du in [(4, 3), (5, 1), (4, 2), (2, 2), (3, 2), (2, 2), (0, 4), (2, 2), (4, 2), (5, 4), (7, 2), (5, 2), (4, 4), (2, 2), (1, 2), (0, 8)]:
        dur = du * beat; mix_in(tr, sralai(note(d), dur * 1.02), t); t += dur
        if t > L - 6: break
    master(tr[:int(SR * (L + 2))], 'a_intro')
def a_walk():
    bpm = 100; beat = 60 / bpm; bars = 24; L = bars * 4 * beat; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    for b in range(bars):
        t0 = b * 4 * beat
        for k in range(8):
            d = MEL[(b * 8 + k) % len(MEL)]
            mix_in(tr, roneat(note(d), 0.16), t0 + k * beat / 2)
        for k in range(4):
            mix_in(tr, kong(note(MEL[(b * 8 + k * 2) % len(MEL)] - 5), 0.07), t0 + k * beat)
            mix_in(tr, chhing(k % 2 == 0, 0.045), t0 + k * beat)
        mix_in(tr, skor(0.22), t0); mix_in(tr, skor(0.14), t0 + 2.5 * beat)
    for start in (8, 16):
        t = start * 4 * beat
        for d, du in [(4, 2), (5, 1), (4, 1), (2, 2), (0, 2), (2, 1), (3, 1), (4, 2), (2, 4), (4, 2), (5, 2), (7, 4), (4, 4)]:
            mix_in(tr, sralai(note(d), du * beat * 1.02, 0.08), t); t += du * beat
    mix_in(tr, pad([base / 4, base / 4 * 1.5], L + tail, 0.13), 0)
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]
    loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/a_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/a_walk.raw', '-b:a', '96k', '/tmp/music/a_walk.mp3'], check=True)
which = sys.argv[-1]
a_intro() if which == 'intro' else a_walk()
