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

