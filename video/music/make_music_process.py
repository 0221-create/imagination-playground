"""'만든 과정 소개' 영상 배경 음악 (직접 만든 곡, 저작권 걱정 없음).
자막을 읽기 편하도록 느리고 따뜻한 오르골·피아노 느낌의 곡이에요.
92 BPM, F장조, F-Am-B♭-C / Dm-B♭-F-C 진행, 항목이 바뀔 때 '딩' 종소리.
실행: python3 music/make_music_process.py [길이(초)] [저장 파일] [종소리 시각들(쉼표)]
"""
import sys
import wave
import numpy as np

SR = 44100
BPM = 92
BEAT = 60 / BPM
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 140.0
OUT = sys.argv[2] if len(sys.argv) > 2 else 'public/music-process.wav'
CUES = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else [10, 30, 50, 70, 90, 110, 130]
N = int(SR * DUR)
L = np.zeros(N)
R = np.zeros(N)

def f(name):
    names = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
    semis = names[name[0]] + (-1 if 'b' in name[1:-1] else 0) + 12 * (int(name[-1]) - 4) - 9
    return 440 * 2 ** (semis / 12)

def add(t, sig, pan=0.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    L[i:i + len(sig)] += sig * (1 - pan) * 0.5 * 2 ** 0.5
    R[i:i + len(sig)] += sig * (1 + pan) * 0.5 * 2 ** 0.5

def musicbox(freq, dur=1.6, vol=0.12):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 3.01 * t) * np.exp(-t * 6) + 0.15 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 10)
    e = np.exp(-t * 2.8)
    e[: int(0.004 * SR)] = np.linspace(0, 1, int(0.004 * SR))
    return s * e * vol

def piano(freq, dur, vol=0.08):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * freq * k * t) / k ** 1.6 for k in range(1, 6))
    e = np.exp(-t * 1.4) * np.minimum(1, t / 0.01)
    e[-int(0.2 * SR):] *= np.linspace(1, 0, int(0.2 * SR))
    return s * e * vol

def pad(freq, dur, vol=0.025):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 2.003 * t)
    e = np.minimum(1, t / 0.6) * np.minimum(1, (dur - t) / 0.6)
    return s * e * vol

def bell():
    t = np.arange(int(2.2 * SR)) / SR
    s = np.sin(2 * np.pi * 1318.5 * t) + 0.5 * np.sin(2 * np.pi * 1318.5 * 2.76 * t) * np.exp(-t * 4) + 0.6 * np.sin(2 * np.pi * 1975.5 * t) * np.exp(-t * 2)
    return s * np.exp(-t * 2.2) * 0.12

PROG = [  # (화음, 베이스)
    (['F3', 'A3', 'C4'], 'F2'), (['E3', 'A3', 'C4'], 'A2'), (['F3', 'Bb3', 'D4'], 'Bb2'), (['E3', 'G3', 'C4'], 'C3'),
    (['F3', 'A3', 'D4'], 'D3'), (['F3', 'Bb3', 'D4'], 'Bb2'), (['F3', 'A3', 'C4'], 'F2'), (['E3', 'G3', 'C4'], 'C3'),
]
# 오르골 멜로디: 한 마디 8칸(8분음표), None은 쉼표
MEL = [
    ['C5', None, 'A4', 'C5', 'F5', None, 'E5', 'D5'],
    ['C5', None, None, 'A4', 'E5', None, 'C5', None],
    ['D5', None, 'F5', 'D5', 'Bb4', None, 'D5', 'F5'],
    ['E5', None, 'D5', 'C5', 'G4', None, None, None],
    ['A4', None, 'D5', 'F5', 'A5', None, 'G5', 'F5'],
    ['F5', None, 'D5', None, 'Bb4', 'C5', 'D5', None],
    ['C5', None, 'A4', 'F4', 'A4', 'C5', 'F5', None],
    ['E5', None, 'G5', None, 'C5', None, None, None],
]
bar = 4 * BEAT
bars = int(DUR / bar) + 1
for b in range(bars):
    t0 = b * bar
    chord, bass = PROG[b % 8]
    section = (b // 8) % 3          # 0: 오르골만, 1: 피아노 화음 더하기, 2: 높은 음 장식
    for n in chord:
        add(t0, pad(f(n), bar + 0.4), pan=-0.2)
    add(t0, piano(f(bass), bar * 0.95, 0.07), pan=-0.1)
    add(t0 + 2 * BEAT, piano(f(bass) * 1.5, bar * 0.45, 0.04), pan=-0.1)
    if section >= 1:
        for k, n in enumerate(chord):
            add(t0 + BEAT + k * 0.05, piano(f(n) * 2, BEAT * 1.6, 0.03), pan=0.2)
            add(t0 + 3 * BEAT + k * 0.05, piano(f(n) * 2, BEAT * 1.2, 0.025), pan=0.2)
    if b == 0 or t0 > DUR - 6:
        continue
    for k, n in enumerate(MEL[b % 8]):
        if n:
            add(t0 + k * BEAT / 2, musicbox(f(n), vol=0.1), pan=0.25)
            if section == 2 and k % 2 == 0:
                add(t0 + k * BEAT / 2 + 0.01, musicbox(f(n) * 2, 1.0, 0.03), pan=0.4)
    # 부드러운 셰이커
    rng = np.random.default_rng(b)
    for k in range(8):
        sh = rng.standard_normal(int(0.05 * SR)) * np.exp(-np.arange(int(0.05 * SR)) / SR * 70)
        sh = np.diff(sh, prepend=0) * (0.012 if k % 2 else 0.007)
        add(t0 + k * BEAT / 2, sh, pan=0.3)
# 끝 화음
for n in ['F4', 'A4', 'C5', 'F5']:
    add(DUR - 5.5, musicbox(f(n), 4.5, 0.07), pan=0.1)
for s in CUES:
    add(s, bell(), pan=0.0)

mix = np.stack([L, R], axis=1)
fade_in, fade_out = int(1.0 * SR), int(3.0 * SR)
mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
mix[-fade_out:] *= (np.linspace(1, 0, fade_out) ** 1.5)[:, None]
mix = mix / np.max(np.abs(mix)) * 0.85
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print(OUT, DUR, 's')
