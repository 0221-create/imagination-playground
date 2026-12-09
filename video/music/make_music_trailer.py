"""1분 소개 영상(트레일러) 배경 음악 (직접 만든 곡, 저작권 걱정 없음).
신나는 마림바·실로폰 느낌, 112 BPM, G장조, 박수 소리, 장면이 바뀔 때 '반짝' 소리.
실행: python3 music/make_music_trailer.py [길이(초)] [저장 파일] [반짝 소리 시각들(쉼표)]
"""
import sys
import wave
import numpy as np

SR = 44100
BPM = 112
BEAT = 60 / BPM
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 60.0
OUT = sys.argv[2] if len(sys.argv) > 2 else 'public/music-trailer.wav'
CUES = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [0.4, 4.5, 11, 19, 33, 48, 55]
N = int(SR * DUR)
L = np.zeros(N)
R = np.zeros(N)
rng = np.random.default_rng(11)

def f(name):
    names = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
    semis = names[name[0]] + (1 if '#' in name else 0) + 12 * (int(name[-1]) - 4) - 9
    return 440 * 2 ** (semis / 12)

def add(t, sig, pan=0.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    L[i:i + len(sig)] += sig * (1 - pan)
    R[i:i + len(sig)] += sig * (1 + pan)

def marimba(freq, dur=0.5, vol=0.12):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * freq * 4 * t) * np.exp(-t * 30)
    return s * np.exp(-t * 7) * np.minimum(1, t / 0.003) * vol

def glock(freq, dur=0.8, vol=0.06):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.4 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 8)
    return s * np.exp(-t * 4) * np.minimum(1, t / 0.002) * vol

def pluck_bass(freq, dur, vol=0.18):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2 * t)
    return s * np.exp(-t * 4) * np.minimum(1, t / 0.005) * vol

def clap(vol=0.09):
    n = int(0.12 * SR)
    s = rng.standard_normal(n)
    s = np.diff(s, prepend=0)
    e = np.zeros(n)
    for d in (0, 0.01, 0.02):
        i = int(d * SR)
        e[i:] += np.exp(-np.arange(n - i) / SR * 45)
    return s * e * vol / 3

def kick(vol=0.3):
    t = np.arange(int(0.16 * SR)) / SR
    return np.sin(2 * np.pi * (120 * np.exp(-t * 20) + 48) * t) * np.exp(-t * 18) * vol

def sparkle():
    out = np.zeros(int(0.9 * SR))
    for k, fr in enumerate([1568, 1976, 2349, 3136]):
        g = glock(fr, 0.8, 0.05)
        i = int(k * 0.05 * SR)
        out[i:i + len(g)] += g[: len(out) - i]
    return out

CHORDS = [(['G3', 'B3', 'D4'], 'G2'), (['F#3', 'A3', 'D4'], 'D2'), (['G3', 'B3', 'E4'], 'E2'), (['G3', 'C4', 'E4'], 'C2'),
          (['G3', 'C4', 'E4'], 'C2'), (['F#3', 'A3', 'D4'], 'D2'), (['G3', 'B3', 'D4'], 'G2'), (['F#3', 'A3', 'D4'], 'D2')]
MEL = [  # 16분음표 대신 8분음표 8칸, None은 쉼표
    ['D5', 'G5', 'B5', 'G5', 'A5', None, 'G5', 'F#5'],
    ['A5', None, 'F#5', 'D5', 'E5', 'F#5', 'A5', None],
    ['B5', None, 'G5', 'E5', 'G5', 'B5', 'D6', None],
    ['C6', 'B5', 'A5', 'G5', 'E5', None, 'G5', None],
    ['E5', 'G5', 'C6', 'G5', 'E5', 'G5', 'C6', 'E6'],
    ['D6', None, 'A5', 'F#5', 'D5', 'F#5', 'A5', None],
    ['B5', 'A5', 'G5', 'D5', 'G5', 'B5', 'D6', 'B5'],
    ['A5', None, 'B5', 'A5', 'F#5', None, 'D5', None],
]
bar = 4 * BEAT
bars = int(DUR / bar) + 1
for b in range(bars):
    t0 = b * bar
    chord, bass = CHORDS[b % 8]
    intro = b < 2
    # 마림바 화음 (엇박 리듬)
    for k in (0, 1.5, 2, 3.5):
        for n in chord:
            add(t0 + k * BEAT, marimba(f(n), 0.4, 0.045), pan=-0.25)
    # 통통 튀는 베이스
    for k, mul in ((0, 1), (1.5, 1), (2, 1.5), (3, 2)):
        add(t0 + k * BEAT, pluck_bass(f(bass) * mul, BEAT * 0.9, 0.15))
    if not intro:
        add(t0, kick())
        add(t0 + 2 * BEAT, kick(0.25))
        add(t0 + BEAT, clap(), pan=0.1)
        add(t0 + 3 * BEAT, clap(), pan=0.1)
        for k in range(8):  # 작은 셰이커
            sh = rng.standard_normal(int(0.03 * SR)) * np.exp(-np.arange(int(0.03 * SR)) / SR * 120)
            add(t0 + k * BEAT / 2, np.diff(sh, prepend=0) * (0.02 if k % 2 else 0.01), pan=0.35)
    if t0 > DUR - 3:
        continue
    for k, n in enumerate(MEL[b % 8]):
        if n:
            add(t0 + k * BEAT / 2, marimba(f(n), 0.45, 0.11 if not intro else 0.07), pan=0.2)
            if b >= 8 and k % 2 == 0:
                add(t0 + k * BEAT / 2, glock(f(n) * 2, 0.6, 0.03), pan=0.4)
# 끝: 반짝이 화음
for n in ['G5', 'B5', 'D6', 'G6']:
    add(DUR - 2.6, glock(f(n), 2.2, 0.06))
for s in CUES:
    add(s, sparkle(), pan=0.0)

mix = np.stack([L, R], axis=1)
fi, fo = int(0.2 * SR), int(1.8 * SR)
mix[:fi] *= np.linspace(0, 1, fi)[:, None]
mix[-fo:] *= (np.linspace(1, 0, fo) ** 1.4)[:, None]
mix = mix / np.max(np.abs(mix)) * 0.85
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print(OUT, DUR, 's')
