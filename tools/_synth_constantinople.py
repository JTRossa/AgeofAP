# Constantinople music, Byzantine style: chanted melody over an ison (drone), bells and a semantron (wooden plank)
# for the intro; plucked lute, frame drum and drone for walking. D minor-ish mode with a raised 6th.
exec(open(__file__.replace('_synth_constantinople.py', '_synth_base.py')).read())
base = 146.83  # D3
deg = [0, 2, 3, 5, 7, 9, 10]
def note(d, octave=0):
    o, i = divmod(d, 7)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def voice(freq, dur, amp=0.2, formants=((700, 110), (1150, 120), (2600, 160))):
    n = int(SR * dur); t = np.arange(n) / SR
    vib = 1 + 0.007 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / 0.4)
    ph = 2 * np.pi * np.cumsum(freq * vib) / SR
    src = sg.sawtooth(ph) + 0.3 * rng.normal(0, 0.05, n)
    out = np.zeros(n)
    for f, bw in formants:
        b, a = sg.iirpeak(f / (SR / 2), f / bw); out += sg.lfilter(b, a, src)
    a_ = min(0.12, dur * 0.25); r = min(0.3, dur * 0.4); env = np.ones(n); na = int(a_ * SR); nr = int(r * SR)
    env[:na] = np.linspace(0, 1, na); env[-nr:] = np.linspace(1, 0, nr)
    return out * env * amp
def choir(freq, dur, amp=0.2):
    return sum(voice(freq * (1 + d), dur, amp / 3) for d in (-0.004, 0, 0.005))
def semantron(amp=0.25):
    n = int(0.2 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 480 * t) + 0.6 * np.sin(2 * np.pi * 1130 * t)) * np.exp(-t * 35) * amp
def frame(amp=0.2):
    n = int(0.4 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (90 + 60 * np.exp(-t * 25)) * t) * np.exp(-t * 9) + rng.normal(0, 0.2, n) * np.exp(-t * 40)) * amp
CHANT = [(4, 2), (5, 1), (4, 1), (3, 2), (2, 2), (3, 1), (4, 1), (3, 1), (2, 1), (1, 2), (0, 4), (2, 2), (4, 2), (5, 2), (6, 1), (5, 1), (4, 4), (3, 2), (2, 2), (1, 2), (0, 6)]
def k_intro():
    L = 82; tr = np.zeros(int(SR * (L + 4)))
    for tt in (0.3, 2.2, 3.4, 4.0, 4.4, 4.7, 4.95, 5.15, 5.3, 5.45): mix_in(tr, semantron(0.22), tt)
    mix_in(tr, choir(base, L - 6, 0.16) * np.minimum(1, np.arange(int(SR * (L - 6))) / (SR * 4)), 6)  # ison drone
    t = 9.0; beat = 0.62
    for rep in range(3):
        for d, du in CHANT:
            mix_in(tr, choir(note(d + 7), du * beat * 1.04, 0.2), t); t += du * beat
            if t > L - 8: break
        t += 2
    for tt in (6, 30, 54): mix_in(tr, bell(note(7), 4, 0.14), tt); mix_in(tr, bell(note(11), 4, 0.1), tt + 0.5)
    master(tr[:int(SR * (L + 2))], 'k_intro')
def k_walk():
    beat = 60 / 92; bars = 24; L = bars * 4 * beat; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    mix_in(tr, choir(base, L + tail, 0.07), 0)
    for b in range(bars):
        t0 = b * 4 * beat
        mix_in(tr, frame(0.16), t0); mix_in(tr, frame(0.1), t0 + 1.5 * beat); mix_in(tr, frame(0.12), t0 + 2 * beat)
        for k in range(8):
            d = [0, 4, 2, 4, 1, 4, 2, 4][k] + (0 if b % 4 < 2 else -1)
            mix_in(tr, ks_pluck(note(d + 7), 1.2, 0.4, 0.12), t0 + k * beat / 2)
    for start in (8, 16):
        t = start * 4 * beat
        for d, du in CHANT[:12]: mix_in(tr, ks_pluck(note(d + 7), 1.6, 0.5, 0.2), t); t += du * beat / 2
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]
    loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/k_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/k_walk.raw', '-b:a', '96k', '/tmp/music/k_walk.mp3'], check=True)
which = sys.argv[-1]
k_intro() if which == 'intro' else k_walk()
