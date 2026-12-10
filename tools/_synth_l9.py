# Level 9 music, one script for all five cities: python3 _synth_l9.py <city> <intro|walk>
# shenzhen: 1980s synth-pop over a drum machine, pentatonic lead. nairobi: benga-style picked guitar and shaker.
# siliconvalley: 1990s electronic arpeggios. geneva: calm piano and strings. rio: bossa nova guitar and soft percussion.
exec(open(__file__.replace('_synth_l9.py', '_synth_base.py')).read())
CITY, WHICH = sys.argv[-2], sys.argv[-1]
import os; os.makedirs('/tmp/music', exist_ok=True)

def sq(f, dur, amp=0.12, duty=0.5, cut=3000):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sg.square(2 * np.pi * f * t, duty) * 0.6 + sg.sawtooth(2 * np.pi * f * 1.003 * t) * 0.4
    x = sg.lfilter(*sg.butter(2, min(0.99, cut / (SR / 2))), x)
    env = np.minimum(1, t / 0.01) * np.exp(-t * 1.2) * np.minimum(1, (dur - t) / 0.05 + 0.001)
    return x * np.clip(env, 0, 1) * amp
def bass(f, dur, amp=0.18):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sg.sawtooth(2 * np.pi * f * t); x = sg.lfilter(*sg.butter(2, 500 / (SR / 2)), x)
    return x * np.minimum(1, t / 0.005) * np.exp(-t * 3) * amp
def kick(amp=0.4):
    n = int(0.3 * SR); t = np.arange(n) / SR; f = 140 * np.exp(-t * 25) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * amp
def snare(amp=0.18):
    n = int(0.2 * SR); t = np.arange(n) / SR
    return (rng.normal(0, 1, n) * 0.7 + np.sin(2 * np.pi * 190 * t) * 0.5) * np.exp(-t * 18) * amp
def hat(amp=0.06):
    n = int(0.05 * SR); t = np.arange(n) / SR
    return sg.lfilter(*sg.butter(2, 7000 / (SR / 2), 'high'), rng.normal(0, 1, n)) * np.exp(-t * 70) * amp
def shaker(amp=0.05):
    n = int(0.09 * SR); t = np.arange(n) / SR
    return sg.lfilter(*sg.butter(2, [3000 / (SR / 2), 9000 / (SR / 2)], 'band'), rng.normal(0, 1, n)) * np.sin(np.pi * t / 0.09) * amp
def piano(f, dur, amp=0.16):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * k * t * (1 + 0.0004 * k * k)) * np.exp(-t * (1.2 + k * 0.7)) / k for k in range(1, 7))
    return x * np.minimum(1, t / 0.004) * amp
def strings(freqs, dur, amp=0.1):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for f in freqs:
        for det in (-0.3, 0, 0.3): out += sg.sawtooth(2 * np.pi * (f + det) * t + rng.uniform(0, 6))
    out = sg.lfilter(*sg.butter(2, 1400 / (SR / 2)), out) / (len(freqs) * 3)
    env = np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 1.2)
    return out * env * amp
def hz(midi): return 440 * 2 ** ((midi - 69) / 12)

# style: tempo (sec per beat), chord roots (midi), scale degrees for the melody, melody (degree, beats)
STY = {
  'shenzhen': dict(beat=0.48, prog=[45, 41, 43, 40], scale=[0, 2, 4, 7, 9], key=69, mel=[(0, 1), (2, 1), (4, 2), (3, 1), (2, 1), (4, 1), (5, 1), (4, 2), (2, 1), (0, 1), (1, 2), (2, 1), (3, 1), (2, 2)], lead='sq', perc='drums'),
  'nairobi': dict(beat=0.4, prog=[48, 53, 55, 53], scale=[0, 2, 4, 5, 7, 9, 11], key=72, mel=[(4, 1), (2, 1), (4, 1), (5, 1), (4, 2), (2, 1), (0, 1), (1, 1), (2, 1), (4, 2), (2, 1), (1, 1), (0, 2)], lead='pluck', perc='shaker'),
  'siliconvalley': dict(beat=0.45, prog=[45, 41, 48, 43], scale=[0, 2, 3, 5, 7, 8, 10], key=69, mel=[(0, 0.5), (2, 0.5), (4, 0.5), (7, 0.5), (4, 0.5), (2, 0.5), (4, 1), (5, 0.5), (4, 0.5), (2, 1), (0, 2), (4, 1), (2, 1), (1, 2)], lead='arp', perc='drums'),
  'geneva': dict(beat=0.7, prog=[50, 46, 43, 45], scale=[0, 2, 3, 5, 7, 8, 10], key=62, mel=[(4, 2), (3, 1), (2, 1), (1, 2), (0, 2), (2, 2), (4, 1), (5, 1), (4, 2), (2, 2), (1, 3), (0, 1)], lead='piano', perc='none'),
  'rio': dict(beat=0.42, prog=[50, 55, 52, 57], scale=[0, 2, 4, 5, 7, 9, 11], key=74, mel=[(4, 1.5), (2, 0.5), (4, 1), (5, 1), (4, 1.5), (3, 0.5), (2, 2), (1, 1.5), (2, 0.5), (4, 1), (2, 1), (0, 3)], lead='pluck', perc='bossa'),
}[CITY]
def mnote(d):
    sc = STY['scale']; o, i = divmod(d, len(sc)); return hz(STY['key'] + sc[i] + 12 * o)
def chord(root):  # minor-ish triad for pentatonic/minor styles, major otherwise
    third = 4 if CITY in ('nairobi', 'rio') else 3
    return [hz(root + 12), hz(root + 12 + third), hz(root + 19)]
def lead(f, dur):
    L = STY['lead']
    if L == 'sq': return sq(f, dur, 0.11, 0.5, 2600)
    if L == 'arp': return sq(f, dur, 0.09, 0.25, 4200)
    if L == 'piano': return piano(f, dur * 1.6, 0.18)
    return ks_pluck(f, max(0.4, dur * 1.3), 0.6, 0.35)

def bar_beat(tr, t0, root, beat, amp=1.0):
    P = STY['perc']; s = CITY
    for b in range(4):
        tb = t0 + b * beat
        if P == 'drums':
            if b in (0, 2): mix_in(tr, kick(0.35 * amp), tb)
            if b in (1, 3): mix_in(tr, snare(0.15 * amp), tb)
            for h in (0, 0.5): mix_in(tr, hat(0.05 * amp), tb + h * beat)
        elif P == 'shaker':
            mix_in(tr, kick(0.25 * amp), tb)
            for h in (0, 0.25, 0.5, 0.75): mix_in(tr, shaker(0.05 * amp * (1.4 if h == 0.5 else 1)), tb + h * beat)
        elif P == 'bossa':
            if b in (0, 2): mix_in(tr, kick(0.18 * amp), tb)
            for h in (0, 0.5): mix_in(tr, shaker(0.035 * amp), tb + h * beat)
            if b in (1, 3): mix_in(tr, woodblock(0.05 * amp), tb + 0.5 * beat)
        # bass and harmony
        if s == 'geneva':
            if b == 0: mix_in(tr, piano(hz(root), beat * 4, 0.12 * amp), tb)
        elif s == 'siliconvalley':
            for h in range(4): mix_in(tr, sq(chord(root)[(b * 4 + h) % 3] * 2, beat * 0.25, 0.04 * amp, 0.3, 5000), tb + h * beat / 4)
            if b in (0, 2): mix_in(tr, bass(hz(root - 12), beat * 0.9, 0.16 * amp), tb)
        elif s in ('nairobi', 'rio'):
            mix_in(tr, bass(hz(root - 12 + (7 if b == 2 else 0)), beat * 0.9, 0.14 * amp), tb)
            for h in ((0.5,) if s == 'rio' else (0, 0.5)):
                for f in chord(root): mix_in(tr, ks_pluck(f, beat * 0.8, 0.4, 0.07 * amp), tb + h * beat)
        else:
            mix_in(tr, bass(hz(root - 12), beat * 0.45, 0.16 * amp), tb); mix_in(tr, bass(hz(root - 12), beat * 0.45, 0.12 * amp), tb + beat / 2)

def play_mel(tr, t0, beat, shift=0):
    t = t0
    for d, du in STY['mel']: mix_in(tr, lead(mnote(d + shift), du * beat * 0.95), t); t += du * beat
    return t

def s_intro():
    beat = STY['beat']; L = 72; tr = np.zeros(int(SR * (L + 4)))
    prog = STY['prog']; padamp = 0.06 if CITY != 'geneva' else 0.09
    mix_in(tr, strings(chord(prog[0]), 8, padamp), 0)
    t = 4.0; play_mel(tr, t, beat * 1.3)
    t = 16.0; bar = 0
    while t < L - 8:
        root = prog[bar % 4]; bar_beat(tr, t, root, beat, 0.6 if t < 24 else 1.0)
        if bar % 4 == 0: mix_in(tr, strings(chord(root), beat * 16, padamp * 0.7), t)
        t += 4 * beat; bar += 1
    t = 24.0
    while t < L - 16: t = play_mel(tr, t, beat, 0) + beat * 2
    mix_in(tr, strings(chord(prog[0]), 8, padamp), L - 10)
    master(tr[:int(SR * (L + 2))], f'{CITY}_intro')

def s_walk():
    beat = STY['beat']; prog = STY['prog']; bars = 32; L = bars * 4 * beat; tail = 4.0
    tr = np.zeros(int(SR * (L + tail)))
    for bar in range(bars):
        root = prog[bar % 4]; bar_beat(tr, bar * 4 * beat, root, beat, 0.6)
        if bar % 4 == 0: mix_in(tr, strings(chord(root), beat * 16, 0.04), bar * 4 * beat)
    for start in (4, 20):
        play_mel(tr, start * 4 * beat, beat)
    n = int(SR * L); out = tr[:n].copy(); out[:len(tr) - n] += tr[n:]
    x = reverb(np.concatenate([out, out])); loop = x[n:2 * n]; loop = loop / (np.max(np.abs(loop)) + 1e-9) * 0.8
    pcm = (loop * 32767).astype(np.int16); pcm.tofile(f'/tmp/music/{CITY}_walk.raw')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', f'/tmp/music/{CITY}_walk.raw', '-b:a', '96k', f'/tmp/music/{CITY}_walk.mp3'], check=True)

s_intro() if WHICH == 'intro' else s_walk()
