# Beijing 1690 music: Chinese court feel. Erhu (bowed, fiddle model), gong-like low drone, woodblock rhythm instead of hooves, G major pentatonic.
# galloping horse rhythm on a frame drum, pentatonic melody (D major pentatonic).
exec(open(__file__.replace('_synth_beijing.py', '_synth_base.py')).read())
base = 392.0
deg = [0, 2, 4, 7, 9]
def note(d, octave=0):
    o, i = divmod(d, 5)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def fiddle(f, dur, amp=0.16):
    n = int(dur * SR); t = np.arange(n) / SR
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.4)
    ph = np.cumsum(2 * np.pi * f * vib / SR)
    x = sum((0.9 ** k) / k * np.sin(k * ph) for k in range(1, 9))  # sawtooth-ish bowed tone
    x = sg.lfilter(*sg.butter(2, [200 / (SR / 2), 3800 / (SR / 2)], 'band'), x)
    env = np.minimum(1, t / 0.12) * np.minimum(1, (dur - t) / 0.18)
    return x * env * amp
def khoomei(f, dur, amp=0.12):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 14))
    fc = f * (8 + 2 * np.sin(2 * np.pi * 0.11 * t))  # moving whistle overtone
    x = x + 0.25 * np.sin(2 * np.pi * np.cumsum(fc) / SR)
    env = np.minimum(1, t / 3) * np.minimum(1, (dur - t) / 3)
    return sg.lfilter(*sg.butter(2, 3000 / (SR / 2)), x) * env * amp
def hoof(amp=0.2):
    n = int(0.18 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 900 * t) * np.exp(-t * 60) + 0.5 * np.sin(2 * np.pi * 1350 * t) * np.exp(-t * 80)) * amp * 0.6
GALLOP = [0, 0.5]  # woodblock tick-tock
MEL = [(0, 1), (1, 1), (2, 2), (4, 1), (3, 1), (2, 2), (1, 1), (2, 1), (4, 1), (5, 1), (4, 3), (2, 1), (3, 1), (2, 1), (1, 1), (0, 1), (1, 2), (0, 4)]
def gallop(tr, t0, t1, beat, amp):
    t = t0
    while t < t1:
        for i, o in enumerate(GALLOP): mix_in(tr, hoof(amp * (1.4 if i == 2 else 0.8)), t + o * beat / 0.6)
        t += beat
def s_intro():
    L = 80; tr = np.zeros(int(SR * (L + 4)))
    mix_in(tr, khoomei(base / 8, L, 0.14), 0)
    t = 2.0
    for d, du in MEL[:11]: mix_in(tr, fiddle(note(d), du * 0.9 + 0.1, 0.17), t); t += du * 0.9
    gallop(tr, 18, L - 8, 0.62, 0.18)
    t = 22.0
    for rep in range(2):
        for d, du in MEL: mix_in(tr, fiddle(note(d), du * 0.62 + 0.05, 0.16), t); t += du * 0.62
    t = 54.0
    for d, du in MEL[:12]: mix_in(tr, fiddle(note(d + 5), du * 0.62 + 0.05, 0.12), t); t += du * 0.62
    master(tr[:int(SR * (L + 2))], 's_intro')
def s_walk():
    beat = 0.62; bars = 40; L = bars * beat * 2; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    gallop(tr, 0, L, beat, 0.12)
    mix_in(tr, khoomei(base / 8, L + tail, 0.07), 0)
    for start in (4, 30):
        t = start * beat
        for d, du in MEL: mix_in(tr, fiddle(note(d), du * beat + 0.05, 0.12), t); t += du * beat
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]; loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/s_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/s_walk.raw', '-b:a', '96k', '/tmp/music/s_walk.mp3'], check=True)
which = sys.argv[-1]
s_intro() if which == 'intro' else s_walk()
