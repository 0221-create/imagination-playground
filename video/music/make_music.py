"""트레일러 배경 음악 만들기 (직접 만든 곡, 저작권 걱정 없음).
120 BPM, 60초, C-G-Am-F 진행 + 장면이 바뀔 때 '뽁' 방울 소리.
실행: python3 music/make_music.py  →  public/music.wav
"""
import sys
import wave
import numpy as np

SR = 44100
BPM = 120
BEAT = 60 / BPM
# 사용법: python3 music/make_music.py [길이(초)] [저장 파일] [뽁 소리 시각들(쉼표)]
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 60.0
OUT = sys.argv[2] if len(sys.argv) > 2 else 'public/music.wav'
CUES = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [0.4, 4.5, 11, 19, 33, 48, 55]
N = int(SR * DUR)
out = np.zeros(N)

def note_freq(name):
    names = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
    n, octv = name[:-1], int(name[-1])
    semis = names[n[0]] + (1 if '#' in n else 0) + 12 * (octv - 4) - 9
    return 440 * 2 ** (semis / 12)

def env(n, a=0.01, r=0.15):
    e = np.ones(n)
    ai, ri = max(1, int(a * SR)), max(1, int(r * SR))
    e[:ai] = np.linspace(0, 1, ai)
    e[-ri:] *= np.linspace(1, 0, ri)
    return e

def add(start, sig):
    i = int(start * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    out[i:i + len(sig)] += sig

def tone(freq, dur, kind='sine', vol=0.2, a=0.01, r=0.15):
    t = np.arange(int(dur * SR)) / SR
    ph = 2 * np.pi * freq * t
    if kind == 'square':
        s = np.sign(np.sin(ph)) * 0.6 + np.sin(ph) * 0.4
    elif kind == 'tri':
        s = 2 / np.pi * np.arcsin(np.sin(ph))
    elif kind == 'saw':
        s = 2 * (t * freq % 1) - 1
    else:
        s = np.sin(ph)
    return s * env(len(t), a, r) * vol

CHORDS = [('C', ['C4', 'E4', 'G4'], 'C2'), ('G', ['B3', 'D4', 'G4'], 'G2'),
          ('Am', ['C4', 'E4', 'A4'], 'A2'), ('F', ['C4', 'F4', 'A4'], 'F2')]
# 리드 멜로디 (8분음표, 한 마디 8칸, 마디 4개 반복) — None은 쉼표
MELODY = [
    ['E5', 'G5', 'C6', 'G5', 'E5', 'D5', 'E5', None],
    ['D5', 'G5', 'B5', 'G5', 'D5', 'C5', 'D5', None],
    ['C5', 'E5', 'A5', 'E5', 'G5', 'E5', 'C5', 'D5'],
    ['C5', 'A4', 'C5', 'F5', 'E5', 'D5', 'C5', None],
]
MELODY_B = [
    ['G5', None, 'G5', 'A5', 'G5', 'E5', 'C5', None],
    ['D5', None, 'D5', 'E5', 'D5', 'B4', 'G4', None],
    ['A4', 'C5', 'E5', 'A5', 'G5', 'E5', 'D5', 'C5'],
    ['F5', 'E5', 'D5', 'C5', 'D5', None, 'G5', None],
]
bar = 4 * BEAT
bars = int(DUR / bar)
rng = np.random.default_rng(3)
for b in range(bars):
    t0 = b * bar
    name, chord, bass = CHORDS[b % 4]
    intro = b < 2
    outro = b >= bars - 1
    # 화음 (부드러운 패드)
    for nme in chord:
        add(t0, tone(note_freq(nme), bar, 'tri', 0.035, a=0.08, r=0.4))
    # 베이스
    for k in range(4):
        add(t0 + k * BEAT, tone(note_freq(bass) * (2 if k % 2 else 1), BEAT * 0.9, 'tri', 0.16, r=0.1))
    if not intro:
        # 킥과 하이햇
        for k in range(4):
            tt = np.arange(int(0.18 * SR)) / SR
            kick = np.sin(2 * np.pi * (110 * np.exp(-tt * 18) + 45) * tt) * np.exp(-tt * 16) * 0.35
            if k in (0, 2):
                add(t0 + k * BEAT, kick)
            hat = rng.standard_normal(int(0.04 * SR))
            hat = np.diff(hat, prepend=0) * np.exp(-np.arange(len(hat)) / SR * 90) * 0.05
            add(t0 + k * BEAT + BEAT / 2, hat)
    # 멜로디 (가운데 부분은 B 멜로디)
    use_b = (14 <= b < 22) if DUR == 60 else (b // 8) % 2 == 1
    mel = (MELODY_B if use_b else MELODY)[b % 4]
    if not outro:
        for k, nme in enumerate(mel):
            if nme:
                v = 0.05 if intro else 0.075
                add(t0 + k * BEAT / 2, tone(note_freq(nme), BEAT / 2 * 0.9, 'square', v, a=0.005, r=0.08))
                add(t0 + k * BEAT / 2, tone(note_freq(nme) * 2, BEAT / 2 * 0.6, 'sine', v * 0.4, r=0.1))
# 마지막 화음 길게
add((bars - 1) * bar, tone(note_freq('C5'), 2.5, 'sine', 0.08, r=1.5))
add((bars - 1) * bar, tone(note_freq('E5'), 2.5, 'sine', 0.06, r=1.5))
add((bars - 1) * bar, tone(note_freq('G5'), 2.5, 'sine', 0.06, r=1.5))

# 장면이 바뀔 때 방울 '뽁'
def pop():
    t = np.arange(int(0.12 * SR)) / SR
    f = 900 * np.exp(-t * 14) + 300
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30) * 0.3
for s in CUES:
    add(s, pop())

# 시작·끝 페이드, 정규화
fade = int(1.5 * SR)
out[-fade:] *= np.linspace(1, 0, fade) ** 1.5
out[:int(0.3 * SR)] *= np.linspace(0, 1, int(0.3 * SR))
out = out / np.max(np.abs(out)) * 0.8
pcm = (out * 32767).astype(np.int16)
stereo = np.repeat(pcm[:, None], 2, axis=1)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(stereo.tobytes())
print(OUT, DUR, 's')
