# Agra 1648 music: Hindustani court style. Tanpura drone, sitar-like plucks with slides, shehnai reed, tabla in teentaal. Raga Yaman feel (sharp 4th).
# and a nadaswaram-like reed. Raga: Mayamalavagowla (S r1 G3 M1 P d1 N3).
exec(open(__file__.replace('_synth_agra.py', '_synth_base.py')).read())
base = 277.18  # C#
deg = [0, 2, 4, 6, 7, 9, 11]
def note(d, octave=0):
    o, i = divmod(d, 7)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def tanpura(dur, amp=0.1):
    n = int(dur * SR); x = np.zeros(n); per = 2.4
    for k, f in enumerate([base / 2 * 1.5, base, base, base / 2]):
        t0 = k * per / 4
        while t0 < dur:
            mix_in(x, ks_pluck(f, min(per * 1.2, dur - t0 + 0.01), 0.3, amp), t0); t0 += per
    return x
def veena(f, amp=0.16, slide=0.0):
    x = ks_pluck(f, 1.2, 0.55, amp) + ks_pluck(f * 2, 1.2, 0.5, amp * 0.25)
    if slide:
        n = len(x); idx = np.arange(n) * (1 + slide * np.minimum(1, np.arange(n) / (SR * 0.15))); idx = np.clip(idx, 0, n - 1)
        x = np.interp(idx, np.arange(n), x)
    return x
def mridangam(kind='tha', amp=0.22):
    n = int(0.4 * SR); t = np.arange(n) / SR
    if kind == 'tha': x = np.sin(2 * np.pi * (95 + 40 * np.exp(-t * 30)) * t) * np.exp(-t * 8)
    elif kind == 'dhi': x = np.sin(2 * np.pi * 330 * t) * np.exp(-t * 14) + 0.4 * np.sin(2 * np.pi * 660 * t) * np.exp(-t * 20)
    else: x = sg.lfilter(*sg.butter(2, [1500 / (SR / 2), 6000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * np.exp(-t * 30) * 1.4
    return x * amp
def reed(f, dur, amp=0.12):
    n = int(dur * SR); t = np.arange(n) / SR; vib = 1 + 0.008 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.3)
    ph = np.cumsum(2 * np.pi * f * vib / SR); x = sum(np.sin(k * ph) / k ** 0.8 * (1 if k % 2 else 0.6) for k in range(1, 10))
    env = np.minimum(1, t / 0.06) * np.minimum(1, (dur - t) / 0.12)
    return sg.lfilter(*sg.butter(2, 4000 / (SR / 2)), x) * env * amp
TALA = ['tha', 'dhi', 'dhi', 'ka', 'tha', 'dhi', 'dhi', 'ka']  # teentaal-like
MEL = [(0, 1), (1, 1), (2, 1), (3, 1), (4, 2), (3, 1), (2, 1), (1, 0.5), (2, 0.5), (3, 1), (2, 1), (1, 1), (0, 2), (4, 1), (5, 1), (6, 1), (7, 3), (6, 1), (5, 1), (4, 1), (3, 1), (2, 1), (1, 1), (0, 3)]
def s_intro():
    L = 80; tr = np.zeros(int(SR * (L + 4)))
    mix_in(tr, tanpura(L, 0.09) * np.minimum(1, np.arange(int(L * SR)) / (SR * 4)), 0)
    t = 3.0
    for i, (d, du) in enumerate(MEL[:13]): mix_in(tr, veena(note(d), 0.17, 0.03 if i % 4 == 3 else 0), t); t += du * 0.8
    beat = 0.32; t = 16.0; k = 0
    while t < L - 7: mix_in(tr, mridangam(TALA[k % 8], 0.2 if TALA[k % 8] != 'ka' else 0.12), t); t += beat; k += 1
    t = 18.0
    for rep in range(2):
        for i, (d, du) in enumerate(MEL): mix_in(tr, veena(note(d), 0.16, 0.03 if i % 5 == 4 else 0), t); t += du * beat * 2
    t = 50.0
    for d, du in MEL[:16]: mix_in(tr, reed(note(d + 7), du * beat * 2 * 1.02, 0.1), t); t += du * beat * 2
    master(tr[:int(SR * (L + 2))], 's_intro')
def s_walk():
    beat = 0.36; L = 96 * beat * 2; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    mix_in(tr, tanpura(L + tail, 0.06), 0)
    t = 0.0; k = 0
    while t < L: mix_in(tr, mridangam(TALA[k % 8], 0.14 if TALA[k % 8] != 'ka' else 0.08), t); t += beat; k += 1
    for start in (8, 80):
        t = start * beat
        for i, (d, du) in enumerate(MEL): mix_in(tr, veena(note(d), 0.13, 0.03 if i % 5 == 4 else 0), t); t += du * beat * 2
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]; loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/s_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/s_walk.raw', '-b:a', '96k', '/tmp/music/s_walk.mp3'], check=True)
which = sys.argv[-1]
s_intro() if which == 'intro' else s_walk()
