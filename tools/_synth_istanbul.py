# Istanbul 1556 music: Ottoman court style in makam Rast-ish (D, natural with lowered 7th), oud and kanun plucks, ney flute, kudüm and davul drums in a usul rhythm.
# Mode: D with a flat 2nd and raised 3rd (Hijaz-like).
exec(open(__file__.replace('_synth_istanbul.py', '_synth_base.py')).read())
base = 293.66
deg = [0, 2, 4, 5, 7, 9, 10]
def note(d, octave=0):
    o, i = divmod(d, 7)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def dutar(f, amp=0.16): return ks_pluck(f, 1.0, 0.42, amp) + ks_pluck(f * 2, 1.0, 0.4, amp * 0.3) + ks_pluck(f * 4, 1.0, 0.7, amp * 0.12)  # oud with qanun octaves
def doira(kind='dum', amp=0.25):
    n = int(0.35 * SR); t = np.arange(n) / SR
    if kind == 'dum': x = np.sin(2 * np.pi * (85 + 50 * np.exp(-t * 25)) * t) * np.exp(-t * 9)
    else: x = sg.lfilter(*sg.butter(2, [2000 / (SR / 2), 9000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * np.exp(-t * 22) * 1.5
    return x * amp
def nay(f, dur, amp=0.18):
    x = flute(f, dur, amp); n = len(x); t = np.arange(n) / SR
    return x + sg.lfilter(*sg.butter(2, [1200 / (SR / 2), 5000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * 0.2 * amp
RHY = ['dum', '-', 'dum', 'tak', '-', 'tak', 'dum', 'tak']  # sofyan-like usul
MEL = [(0, 1), (1, 0.5), (2, 0.5), (3, 1), (4, 2), (5, 1), (4, 0.5), (3, 0.5), (2, 1), (1, 1), (2, 1), (3, 1), (4, 1), (7, 2), (6, 1), (5, 0.5), (4, 0.5), (3, 1), (2, 1), (1, 1), (0, 3)]
def s_intro():
    L = 80; tr = np.zeros(int(SR * (L + 4)))
    p = pad([base / 4, base / 4 * 1.5], L, 0.35); env = np.minimum(1, np.arange(len(p)) / (SR * 6)) * np.minimum(1, (len(p) - np.arange(len(p))) / (SR * 5)); mix_in(tr, p * env, 0)
    t = 1.5
    for d, du in MEL[:9]: mix_in(tr, nay(note(d), du * 0.7 * 1.05, 0.2), t); t += du * 0.7
    beat = 0.36; t = 15.0; k = 0
    while t < L - 7:
        h = RHY[k % 8]
        if h != '-': mix_in(tr, doira(h, 0.24 if h == 'dum' else 0.12), t)
        if k % 2 == 0: mix_in(tr, dutar(note([0, 2, 4, 2][(k // 2) % 4] - 7), 0.13), t)
        t += beat / 2 * 2; k += 1
    t = 20.0
    for rep in range(3):
        for d, du in MEL: mix_in(tr, dutar(note(d), 0.18), t); t += du * beat * 2
        if t > L - 8: break
    t = 46.0
    for d, du in MEL[:12]: mix_in(tr, nay(note(d + 7), du * beat * 2 * 1.04, 0.14), t); t += du * beat * 2
    master(tr[:int(SR * (L + 2))], 's_intro')
def s_walk():
    beat = 60 / 96; bars = 24; L = bars * 4 * beat; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    t = 0.0; k = 0
    while t < L:
        h = RHY[k % 8]
        if h != '-': mix_in(tr, doira(h, 0.18 if h == 'dum' else 0.09), t)
        if k % 2 == 0: mix_in(tr, dutar(note([0, 2, 4, 2][(k // 2) % 4] - 7), 0.1), t)
        t += beat / 2; k += 1
    for start in (8, 48):
        t = start * beat
        for d, du in MEL: mix_in(tr, dutar(note(d), 0.15), t); t += du * beat
    mix_in(tr, pad([base / 4, base / 4 * 1.5], L + tail, 0.09), 0)
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]; loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/s_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/s_walk.raw', '-b:a', '96k', '/tmp/music/s_walk.mp3'], check=True)
which = sys.argv[-1]
s_intro() if which == 'intro' else s_walk()
