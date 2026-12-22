"""Makes assets/sound/drone.wav: a soft tanpura-like drone that loops without a seam.
Four strings (Pa, Sa, Sa, low Sa) are plucked in turn; every note's tail is wrapped
around the end of the file, so the last sample flows into the first.
Run: python3 scripts/make_drone.py
"""
import numpy as np, wave

SR = 22050
SA = 138.59            # C sharp: the upper Sa
STRINGS = [SA * 0.75, SA, SA, SA / 2]   # Pa, Sa, Sa, low Sa
GAP = 1.6              # seconds between plucks
CYCLES = 4
N = int(SR * GAP * len(STRINGS) * CYCLES)
TAIL = int(SR * 9)     # how long one pluck rings

rng = np.random.default_rng(7)
out = np.zeros(N)
t = np.arange(TAIL) / SR
for i in range(len(STRINGS) * CYCLES):
    f0 = STRINGS[i % len(STRINGS)] * (1 + rng.normal(0, 0.0006))
    note = np.zeros(TAIL)
    for k in range(1, 26):
        if f0 * k > SR * 0.45:
            break
        amp = 1 / k ** 1.05
        # the buzzing bridge of a tanpura makes the high partials swell after the pluck
        attack = 0.02 + 0.035 * k
        decay = 5.2 / (1 + 0.11 * k)
        env = (1 - np.exp(-t / attack)) * np.exp(-t / decay)
        swell = 1 + 0.35 * np.sin(2 * np.pi * (0.9 + 0.07 * k) * t + k)
        note += amp * env * swell * np.sin(2 * np.pi * f0 * k * (1 + 0.0004 * k) * t + rng.uniform(0, 6.28))
    start = int(i * GAP * SR)
    idx = (start + np.arange(TAIL)) % N      # wrap the tail round the loop
    np.add.at(out, idx, note * (0.8 if i % 4 == 3 else 1.0))

out /= np.abs(out).max()
out *= 0.5
pcm = (out * 32767).astype('<i2')
with wave.open('assets/sound/drone.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
jump = abs(int(pcm[0]) - int(pcm[-1])); typical = int(np.abs(np.diff(pcm.astype(int))).mean())
print('seconds', N / SR, 'bytes', len(pcm) * 2, 'seam step', jump, 'typical step', typical)
