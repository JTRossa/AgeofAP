# Moscow 1698 music: Russian feel. Natural minor on D, balalaika-like plucks, bowed gudok drone, and Kremlin bells.
# Dorian mode on D, slow, as befits a city in the plague year.
exec(open(__file__.replace('_synth_moscow.py', '_synth_base.py')).read())
base = 293.66
deg = [0, 2, 3, 5, 7, 8, 10]
def note(d, octave=0):
    o, i = divmod(d, 7)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def lute(f, amp=0.15): return ks_pluck(f, 1.6, 0.45, amp) + ks_pluck(f * 2, 1.6, 0.4, amp * 0.25)
def vielle(f, dur, amp=0.1):
    n = int(dur * SR); t = np.arange(n) / SR; vib = 1 + 0.005 * np.sin(2 * np.pi * 4.8 * t) * np.minimum(1, t / 0.5)
    ph = np.cumsum(2 * np.pi * f * vib / SR); x = sum((0.8 ** k) / k * np.sin(k * ph) for k in range(1, 8))
    x = sg.lfilter(*sg.butter(2, [180 / (SR / 2), 3000 / (SR / 2)], 'band'), x)
    return x * np.minimum(1, t / 0.25) * np.minimum(1, (dur - t) / 0.3) * amp
MEL = [(4, 1), (4, 1), (3, 1), (2, 1), (3, 2), (1, 2), (2, 1), (2, 1), (1, 1), (0, 1), (1, 2), (-1, 2), (0, 1), (2, 1), (4, 2), (3, 1), (2, 1), (0, 4)]
def s_intro():
    L = 80; tr = np.zeros(int(SR * (L + 4)))
    mix_in(tr, pad([base / 2, base / 2 * 1.5], L, 0.08) * np.minimum(1, np.arange(int(L * SR)) / (SR * 5)), 0)
    for t in np.arange(1.0, L - 4, 4.0): mix_in(tr, bell(base / 2 * (1.5 if int(t) % 8 == 5 else 1), 5, 0.1), t)
    t = 4.0
    for d, du in MEL: mix_in(tr, flute(note(d, 1), du * 0.7, 0.12), t); t += du * 0.75
    beat = 0.75; t = 24.0
    for rep in range(2):
        for d, du in MEL:
            mix_in(tr, vielle(note(d), du * beat * 1.02, 0.1), t)
            mix_in(tr, lute(note([0, 4, 3, 4][int(t / beat) % 4] - 7), 0.11), t); t += du * beat
    master(tr[:int(SR * (L + 2))], 's_intro')
def s_walk():
    beat = 0.8; L = 64 * beat; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    mix_in(tr, pad([base / 2, base / 2 * 1.5], L + tail, 0.05), 0)
    t = 0.0; k = 0
    while t < L: mix_in(tr, lute(note([0, 4, 3, 4, 0, 2, 4, 2][k % 8] - 7), 0.09), t); t += beat; k += 1
    for t0 in np.arange(0, L, 16.0): mix_in(tr, bell(base / 2, 5, 0.06), t0)
    t = 8 * beat
    for d, du in MEL: mix_in(tr, vielle(note(d), du * beat * 1.02, 0.08), t); t += du * beat
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]; loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/s_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/s_walk.raw', '-b:a', '96k', '/tmp/music/s_walk.mp3'], check=True)
which = sys.argv[-1]
s_intro() if which == 'intro' else s_walk()
