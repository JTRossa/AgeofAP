# Timbuktu music, Mande style: kora harp arpeggios, balafon, ngoni, djembe and dunun drums. F major pentatonic.
exec(open(__file__.replace('_synth_timbuktu.py', '_synth_base.py')).read())
base = 349.23
deg = [0, 2, 4, 7, 9]
def note(d, octave=0):
    o, i = divmod(d, 5)
    return base * 2 ** ((deg[i] + 12 * (o + octave)) / 12)
def kora(freq, amp=0.22): return ks_pluck(freq, 1.6, 0.55, amp)
def balafon(freq, amp=0.2):
    n = int(0.7 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * freq * t) * np.exp(-t * 6) + 0.25 * np.sin(2 * np.pi * freq * 4 * t) * np.exp(-t * 18)
    buzz = sg.lfilter(*sg.butter(2, [freq * 2 / (SR / 2), min(0.99, freq * 6 / (SR / 2))], 'band'), rng.normal(0, 1, n)) * np.exp(-t * 10) * 0.15
    return (x + buzz) * amp
def djembe(kind='bass', amp=0.3):
    n = int(0.35 * SR); t = np.arange(n) / SR
    if kind == 'bass': x = np.sin(2 * np.pi * (70 + 40 * np.exp(-t * 20)) * t) * np.exp(-t * 10)
    elif kind == 'tone': x = np.sin(2 * np.pi * 300 * t) * np.exp(-t * 18) + 0.3 * rng.normal(0, 1, n) * np.exp(-t * 40)
    else: x = sg.lfilter(*sg.butter(2, [1500 / (SR / 2), 7000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * np.exp(-t * 35) * 2
    return x * amp
PAT = ['bass', 'tone', 'tone', 'slap', 'bass', 'tone', 'slap', 'slap']
ARP = [0, 2, 4, 5, 4, 2, 0, 2, -1, 1, 3, 4, 3, 1, -1, 1]
MEL = [(5, 1), (4, 0.5), (3, 0.5), (4, 1), (2, 1), (3, 2), (2, 1), (1, 1), (0, 2), (2, 1), (3, 1), (4, 2), (3, 1), (2, 1), (1, 2), (0, 2)]
def t_intro():
    L = 82; tr = np.zeros(int(SR * (L + 4)))
    p = pad([base / 4, base / 4 * 1.5], L, 0.3)
    env = np.minimum(1, np.arange(len(p)) / (SR * 6)) * np.minimum(1, (len(p) - np.arange(len(p))) / (SR * 5))
    mix_in(tr, p * env, 0)
    st = 0.19; t = 1.0; i = 0
    while t < L - 6:
        mix_in(tr, kora(note(ARP[i % 16] - 5), 0.18 if t > 14 else 0.12), t); t += st; i += 1
    beat = 0.38; t = 16.0; k = 0
    while t < L - 7:
        kind = PAT[k % 8]; mix_in(tr, djembe(kind, 0.2 if kind == 'bass' else 0.12), t); t += beat / 2; k += 1
    t = 22.0
    for rep in range(3):
        for d, du in MEL:
            mix_in(tr, balafon(note(d), 0.2), t); t += du * beat
            if t > L - 6: break
    master(tr[:int(SR * (L + 2))], 't_intro')
def t_walk():
    beat = 60 / 104; bars = 24; L = bars * 4 * beat; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    t = 0.0; i = 0
    while t < L: mix_in(tr, kora(note(ARP[i % 16] - 5), 0.12), t); t += beat / 2; i += 1
    t = 0.0; k = 0
    while t < L: kind = PAT[k % 8]; mix_in(tr, djembe(kind, 0.16 if kind == 'bass' else 0.09), t); t += beat / 2; k += 1
    for start in (8, 56):
        t = start * beat
        for d, du in MEL: mix_in(tr, balafon(note(d), 0.15), t); t += du * beat
    mix_in(tr, pad([base / 4, base / 4 * 1.5], L + tail, 0.08), 0)
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]
    loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile('/tmp/music/t_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/music/t_walk.raw', '-b:a', '96k', '/tmp/music/t_walk.mp3'], check=True)
which = sys.argv[-1]
t_intro() if which == 'intro' else t_walk()
