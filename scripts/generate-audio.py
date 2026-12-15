import math
import os
import random
import struct
import subprocess
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
FFMPEG = ROOT / "node_modules" / "@remotion" / "compositor-linux-x64-gnu" / "ffmpeg"
SR = 44100


def clamp(v: float) -> float:
    return max(-0.98, min(0.98, v))


def write_mp3(rel_path: str, samples: list[float]) -> None:
    out_mp3 = AUDIO_DIR / rel_path
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    tmp_wav = out_mp3.with_suffix(".tmp.wav")

    peak = max((abs(s) for s in samples), default=1.0)
    scale = 0.88 / max(peak, 1e-6)

    with wave.open(str(tmp_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            val = int(clamp(s * scale) * 32767)
            frames.extend(struct.pack("<h", val))
        wf.writeframes(bytes(frames))

    subprocess.run(
        [
            str(FFMPEG),
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(tmp_wav),
            "-codec:a",
            "libmp3lame",
            "-b:a",
            "192k",
            str(out_mp3),
        ],
        check=True,
    )
    tmp_wav.unlink(missing_ok=True)


def midi_to_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def warm_tone(phase: float) -> float:
    return 0.72 * math.sin(phase) + 0.22 * math.sin(2 * phase) + 0.06 * math.sin(3 * phase)


def brass_tone(phase: float) -> float:
    return (
        0.52 * math.sin(phase)
        + 0.28 * math.sin(2 * phase)
        + 0.14 * math.sin(3 * phase)
        + 0.06 * math.sin(4 * phase)
    )


def gen_alegre() -> None:
    # 120 BPM => 0.5s per beat; 64 beats = 32.0s seamless loop
    dur = 32.0
    n = int(dur * SR)
    buf = [0.0] * n
    rng = random.Random(2026)

    # Chord progression (C, G, Am, F) x 4 bars of 4 beats = 16 beats repeated 4x
    chords = [
        [60, 64, 67, 71],  # Cmaj7
        [55, 59, 62, 67],  # G
        [57, 60, 64, 69],  # Am7
        [53, 57, 60, 65],  # Fmaj7
    ]
    bass_roots = [36, 43, 45, 41]  # C2, G2, A2, F2

    melody_notes = [
        72, 76, 79, 76, 74, 79, 83, 79,
        76, 81, 84, 81, 77, 81, 84, 79,
        72, 74, 76, 79, 74, 76, 79, 83,
        76, 79, 81, 84, 79, 76, 74, 72,
    ]  # 32 quarter-second/half-beat notes over 16 beats

    for i in range(n):
        t = i / SR
        beat = t * 2.0  # 120 BPM
        bar_idx = int(beat // 4) % 4
        beat_in_bar = beat % 4
        sub_beat = beat % 1.0

        # Warm bouncy bass on beats 0, 1.5, 2, 3
        bass_hz = midi_to_hz(bass_roots[bar_idx])
        bass_env = math.exp(-sub_beat * 4.5)
        s = 0.28 * bass_env * math.sin(2 * math.pi * bass_hz * t)

        # Warm electric piano chords with off-beat bounce
        chord_env = 0.4 + 0.6 * math.exp(-(beat_in_bar % 1.0) * 3.5)
        for m in chords[bar_idx]:
            hz = midi_to_hz(m)
            s += 0.08 * chord_env * warm_tone(2 * math.pi * hz * t)

        # Playful marimba/bell melody (eighth notes)
        mel_step = int(beat * 2) % len(melody_notes)
        mel_local = (beat * 2) % 1.0
        mel_hz = midi_to_hz(melody_notes[mel_step])
        mel_env = math.exp(-mel_local * 5.2) * (1.0 - math.exp(-mel_local * 120.0))
        s += 0.22 * mel_env * warm_tone(2 * math.pi * mel_hz * t)

        # Soft kick on beats 0 & 2
        if beat_in_bar < 0.25 or (2.0 <= beat_in_bar < 2.25):
            kt = beat_in_bar % 2.0
            k_hz = 135.0 * math.exp(-kt * 24.0) + 48.0
            k_env = math.exp(-kt * 18.0)
            s += 0.34 * k_env * math.sin(2 * math.pi * k_hz * kt)

        # Soft shaker/hi-hat on off-beats
        hat_t = (beat + 0.5) % 1.0
        if hat_t < 0.06:
            h_env = math.exp(-hat_t * 65.0)
            s += 0.06 * h_env * (rng.random() * 2 - 1)

        # Gentle seamless fade at very edges (5ms)
        edge = min(1.0, t / 0.01, (dur - t) / 0.01)
        buf[i] = s * edge

    write_mp3("trilha/alegre.mp3", buf)


def gen_suave() -> None:
    # 24s warm sentimental celesta + soft pad (C, Am, F, G)
    dur = 24.0
    n = int(dur * SR)
    buf = [0.0] * n
    chords = [
        [60, 64, 67, 72],
        [57, 60, 64, 69],
        [53, 57, 60, 65],
        [55, 59, 62, 67],
    ]
    for i in range(n):
        t = i / SR
        bar = int(t // 3.0) % 4
        bar_t = t % 3.0
        pad_env = math.sin(math.pi * min(1.0, bar_t / 3.0)) * 0.4 + 0.6

        s = 0.0
        for m in chords[bar]:
            hz = midi_to_hz(m - 12)
            s += 0.09 * pad_env * math.sin(2 * math.pi * hz * t)

        # Gentle arpeggio every 0.375s (8 steps per 3s bar)
        step = int(bar_t / 0.375) % 4
        step_t = bar_t % 0.375
        arp_hz = midi_to_hz(chords[bar][step] + 12)
        arp_env = math.exp(-step_t * 5.0) * (1.0 - math.exp(-step_t * 140.0))
        s += 0.24 * arp_env * (0.8 * math.sin(2 * math.pi * arp_hz * t) + 0.2 * math.sin(4 * math.pi * arp_hz * t))

        edge = min(1.0, t / 0.02, (dur - t) / 0.02)
        buf[i] = s * edge
    write_mp3("trilha/suave.mp3", buf)


def gen_manobra() -> None:
    # 3.2s truck engine idle rumble + 4 reverse warning beeps
    dur = 3.2
    n = int(dur * SR)
    buf = [0.0] * n
    for i in range(n):
        t = i / SR
        env_master = min(1.0, t / 0.15, (dur - t) / 0.25)
        rumble = 0.22 * math.sin(2 * math.pi * 58 * t) + 0.14 * math.sin(2 * math.pi * 116 * t + 0.4 * math.sin(2 * math.pi * 14 * t))
        beep_cycle = t % 0.72
        beep = 0.0
        if beep_cycle < 0.26 and t < 2.9:
            b_env = min(1.0, beep_cycle / 0.015, (0.26 - beep_cycle) / 0.02)
            beep = 0.48 * b_env * (0.75 * math.sin(2 * math.pi * 1180 * t) + 0.25 * math.sin(2 * math.pi * 2360 * t))
        buf[i] = (rumble + beep) * env_master
    write_mp3("sfx/manobra.mp3", buf)


def gen_buzina() -> None:
    # Cheerful double truck horn: BEEP-BEEP!
    dur = 1.6
    n = int(dur * SR)
    buf = [0.0] * n
    windows = [(0.05, 0.36), (0.48, 1.32)]
    for i in range(n):
        t = i / SR
        s = 0.0
        for a, b in windows:
            if a <= t <= b:
                lt = t - a
                ld = b - a
                env = min(1.0, lt / 0.025, (ld - lt) / 0.06)
                s += env * (0.55 * brass_tone(2 * math.pi * 349.2 * t) + 0.50 * brass_tone(2 * math.pi * 440.0 * t))
        buf[i] = s
    write_mp3("sfx/buzina.mp3", buf)


def gen_freio() -> None:
    # Tire screech + air brake release
    dur = 1.4
    n = int(dur * SR)
    buf = [0.0] * n
    rng = random.Random(77)
    phase = 0.0
    for i in range(n):
        t = i / SR
        s = 0.0
        if t < 0.95:
            p = t / 0.95
            freq = 1650 - 750 * p + 40 * math.sin(2 * math.pi * 22 * t)
            phase += 2 * math.pi * freq / SR
            env = min(1.0, t / 0.04) * math.exp(-p * 1.4)
            s += 0.42 * env * (0.7 * math.sin(phase) + 0.3 * math.sin(2.03 * phase))
        if t > 0.7:
            ht = t - 0.7
            henv = math.exp(-ht * 4.8) * min(1.0, ht / 0.03)
            s += 0.35 * henv * (rng.random() * 2 - 1)
        buf[i] = s
    write_mp3("sfx/freio.mp3", buf)


def gen_fanfarra() -> None:
    # Celebratory major fanfare C5 -> E5 -> G5 -> C6!
    dur = 2.6
    n = int(dur * SR)
    buf = [0.0] * n
    notes = [
        (0.00, 0.22, 523.25),
        (0.24, 0.46, 659.25),
        (0.48, 0.72, 783.99),
        (0.75, 2.45, 1046.50),
    ]
    for i in range(n):
        t = i / SR
        s = 0.0
        for a, b, f in notes:
            if a <= t <= b:
                lt = t - a
                ld = b - a
                env = min(1.0, lt / 0.02, (ld - lt) / 0.15)
                s += 0.55 * env * brass_tone(2 * math.pi * f * t)
                if f > 900:
                    s += 0.35 * env * brass_tone(2 * math.pi * (f * 0.5) * t)
        buf[i] = s
    write_mp3("sfx/fanfarra.mp3", buf)


def gen_aplausos() -> None:
    # Layered clap transients + warm crowd bed
    dur = 3.5
    n = int(dur * SR)
    buf = [0.0] * n
    rng = random.Random(99)
    clap_times = [rng.uniform(0.05, 3.0) for _ in range(180)]
    for ct in clap_times:
        start = int(ct * SR)
        length = int(0.07 * SR)
        amp = rng.uniform(0.18, 0.42)
        for j in range(length):
            if start + j >= n:
                break
            lt = j / SR
            env = math.exp(-lt * 55.0)
            buf[start + j] += amp * env * (rng.random() * 2 - 1)

    for i in range(n):
        t = i / SR
        bed_env = min(1.0, t / 0.35, (dur - t) / 0.65)
        buf[i] = (buf[i] + 0.14 * (rng.random() * 2 - 1)) * bed_env
    write_mp3("sfx/aplausos.mp3", buf)


def gen_whoosh() -> None:
    dur = 0.75
    n = int(dur * SR)
    buf = [0.0] * n
    rng = random.Random(12)
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        env = math.sin(math.pi * p) ** 1.4
        alpha = 0.03 + 0.25 * math.sin(math.pi * p)
        noise = rng.random() * 2 - 1
        lp = lp + alpha * (noise - lp)
        buf[i] = env * (lp * 1.4 + 0.25 * math.sin(2 * math.pi * (240 + 500 * math.sin(math.pi * p)) * t))
    write_mp3("sfx/whoosh.mp3", buf)


def gen_pitstop() -> None:
    # F1 pneumatic impact wrench zings + pressurized foam spray
    dur = 2.8
    n = int(dur * SR)
    buf = [0.0] * n
    rng = random.Random(303)
    zings = [(0.08, 0.42), (0.55, 0.92), (1.05, 1.40)]
    for i in range(n):
        t = i / SR
        s = 0.0
        for a, b in zings:
            if a <= t <= b:
                lt = t - a
                env = min(1.0, lt / 0.015, (b - t) / 0.03)
                buzz = math.sin(2 * math.pi * 880 * t) + 0.6 * math.sin(2 * math.pi * 1320 * t)
                mod = 0.65 + 0.35 * math.sin(2 * math.pi * 42 * t)
                s += 0.35 * env * mod * buzz
        if t >= 1.35:
            st = t - 1.35
            senv = min(1.0, st / 0.08, (dur - t) / 0.2)
            s += 0.42 * senv * (rng.random() * 2 - 1)
        buf[i] = s
    write_mp3("sfx/pitstop.mp3", buf)


def gen_plim() -> None:
    # Sparkling bell/chime glissando
    dur = 1.25
    n = int(dur * SR)
    buf = [0.0] * n
    chimes = [(0.0, 1046.5), (0.07, 1318.5), (0.14, 1567.98), (0.22, 2093.0)]
    for i in range(n):
        t = i / SR
        s = 0.0
        for start, hz in chimes:
            if t >= start:
                lt = t - start
                env = math.exp(-lt * 4.2) * (1.0 - math.exp(-lt * 200.0))
                s += 0.36 * env * (math.sin(2 * math.pi * hz * lt) + 0.3 * math.sin(2 * math.pi * hz * 2.0 * lt))
        buf[i] = s
    write_mp3("sfx/plim.mp3", buf)


def gen_trombone() -> None:
    # Classic sad cartoon trombone: WAH-WAH-WAH-WAAAAH
    dur = 2.4
    n = int(dur * SR)
    buf = [0.0] * n
    segments = [
        (0.05, 0.45, 293.66, 277.18),
        (0.50, 0.90, 277.18, 261.63),
        (0.95, 1.35, 261.63, 246.94),
        (1.40, 2.35, 246.94, 196.00),
    ]
    phase = 0.0
    for i in range(n):
        t = i / SR
        s = 0.0
        for a, b, f1, f2 in segments:
            if a <= t <= b:
                p = (t - a) / (b - a)
                freq = f1 + (f2 - f1) * (p ** 1.3)
                if b - a > 0.6:
                    freq += 4.5 * math.sin(2 * math.pi * 5.5 * t)
                phase += 2 * math.pi * freq / SR
                env = min(1.0, (t - a) / 0.03, (b - t) / 0.08)
                s = 0.65 * env * brass_tone(phase)
                break
        buf[i] = s
    write_mp3("sfx/trombone.mp3", buf)


def gen_risadas() -> None:
    # Warm sitcom laugh cadence
    dur = 2.5
    n = int(dur * SR)
    buf = [0.0] * n
    rng = random.Random(515)
    bursts = [(0.05, 0.35), (0.38, 0.72), (0.74, 1.15), (1.18, 1.75), (1.78, 2.35)]
    for i in range(n):
        t = i / SR
        s = 0.0
        for idx, (a, b) in enumerate(bursts):
            if a <= t <= b:
                p = (t - a) / (b - a)
                env = math.sin(math.pi * p) * (1.0 - 0.12 * idx)
                f0 = 320 + 60 * math.sin(2 * math.pi * 6 * t)
                voice = (
                    0.45 * math.sin(2 * math.pi * f0 * t)
                    + 0.35 * math.sin(2 * math.pi * (f0 * 1.48) * t)
                    + 0.25 * (rng.random() * 2 - 1)
                )
                s += 0.45 * env * voice
        buf[i] = s
    write_mp3("sfx/risadas.mp3", buf)


def gen_fogos() -> None:
    # Ascending firework whistle + boom + crackle
    dur = 3.2
    n = int(dur * SR)
    buf = [0.0] * n
    rng = random.Random(808)
    bursts = [0.55, 1.65]
    for bt in bursts:
        w_start = max(0.0, bt - 0.45)
        for i in range(int(w_start * SR), int(bt * SR)):
            t = i / SR
            p = (t - w_start) / (bt - w_start)
            hz = 900 + 1800 * p
            env = math.sin(math.pi * p) * 0.25
            buf[i] += env * math.sin(2 * math.pi * hz * t)
        b_idx = int(bt * SR)
        for j in range(int(1.2 * SR)):
            if b_idx + j >= n:
                break
            lt = j / SR
            boom = 0.65 * math.exp(-lt * 6.5) * math.sin(2 * math.pi * (95 * math.exp(-lt * 4) + 38) * lt)
            crackle = (0.45 if rng.random() < 0.06 else 0.14) * math.exp(-lt * 3.0) * (rng.random() * 2 - 1)
            buf[b_idx + j] += boom + crackle
    write_mp3("sfx/fogos.mp3", buf)


def main() -> None:
    if not FFMPEG.exists():
        raise FileNotFoundError(f"FFmpeg not found at {FFMPEG}")
    gen_alegre()
    gen_suave()
    gen_manobra()
    gen_buzina()
    gen_freio()
    gen_fanfarra()
    gen_aplausos()
    gen_whoosh()
    gen_pitstop()
    gen_plim()
    gen_trombone()
    gen_risadas()
    gen_fogos()
    print("[generate-audio] Generated 13 MP3 tracks in public/audio/")


if __name__ == "__main__":
    main()
