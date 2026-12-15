import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const FFMPEG = path.join(ROOT, 'node_modules', '@remotion', 'compositor-linux-x64-gnu', 'ffmpeg');
const OUT_MP3 = path.join(ROOT, 'public', 'audio', 'trilha', 'alegre.mp3');
const TMP_WAV = path.join(ROOT, 'public', 'audio', 'trilha', 'alegre.tmp.wav');

const SR = 22050; // Fast synthesis, crisp 11kHz bandwidth, up-sampled smoothly to 44.1kHz MP3
const DUR = 285; // 4m45s continuous non-looping arrangement!
const N = SR * DUR;

function midiToHz(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function writeWav(filePath, floatBuf) {
  const numSamples = floatBuf.length;
  const buf = Buffer.alloc(44 + numSamples * 2);

  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + numSamples * 2, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(numSamples * 2, 40);

  let peak = 0.0001;
  for (let i = 0; i < numSamples; i++) {
    const a = Math.abs(floatBuf[i]);
    if (a > peak) peak = a;
  }
  const scale = 0.88 / peak;

  for (let i = 0; i < numSamples; i++) {
    let s = floatBuf[i] * scale;
    // Soft saturation for warm analog cartoon sound
    s = Math.tanh(s * 1.15);
    const val = Math.max(-32767, Math.min(32767, Math.round(s * 32767)));
    buf.writeInt16LE(val, 44 + i * 2);
  }

  fs.writeFileSync(filePath, buf);
}

function generateContinuousTrack() {
  const out = new Float32Array(N);

  // Deterministic PRNG for crisp percussion
  let seed = 202602;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 4294967296) * 2 - 1;
  };

  // Musical sections (continuous 120 BPM = 2 beats/sec = 0.5s/beat)
  const progA = [
    { bass: [36, 43, 40, 43], chord: [60, 64, 67, 71] }, // Cmaj7
    { bass: [43, 47, 50, 47], chord: [55, 59, 62, 67] }, // G
    { bass: [45, 48, 52, 48], chord: [57, 60, 64, 69] }, // Am7
    { bass: [41, 45, 48, 45], chord: [53, 57, 60, 65] }, // Fmaj7
  ];

  const progB = [
    { bass: [41, 45, 48, 45], chord: [53, 57, 60, 64] }, // Fmaj7
    { bass: [43, 47, 50, 47], chord: [55, 59, 62, 67] }, // G6
    { bass: [40, 43, 47, 43], chord: [52, 55, 59, 64] }, // Em7
    { bass: [45, 48, 52, 48], chord: [57, 60, 64, 67] }, // Am7
  ];

  // Key-shifted festive finale (D major: D, A, Bm, G)
  const progD = [
    { bass: [38, 45, 42, 45], chord: [62, 66, 69, 73] }, // Dmaj7
    { bass: [45, 49, 52, 49], chord: [57, 61, 64, 69] }, // A
    { bass: [47, 50, 54, 50], chord: [59, 62, 66, 71] }, // Bm7
    { bass: [43, 47, 50, 47], chord: [55, 59, 62, 67] }, // Gmaj7
  ];

  // 4 distinct playful melody phrases (16 eighth-notes each = 2 bars)
  const melodies = [
    [72, 76, 79, 76, 74, 79, 83, 79, 76, 81, 84, 81, 77, 81, 84, 79],
    [79, 76, 74, 72, 74, 76, 79, 83, 84, 81, 79, 76, 74, 76, 79, 74],
    [72, 72, 76, 79, 77, 76, 74, 72, 76, 79, 81, 84, 83, 79, 76, 74],
    [74, 78, 81, 78, 76, 81, 85, 81, 78, 83, 86, 83, 79, 83, 86, 81], // D major finale
  ];

  const TWO_PI = Math.PI * 2;

  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const beat = t * 2.0; // 120 BPM
    const bar = Math.floor(beat / 4);
    const beatInBar = beat % 4;
    const eighthStep = Math.floor(beat * 2) % 16;
    const eighthLocal = (beat * 2) % 1;

    // Choose evolving section by timestamp
    // 0..102s: Intro & Estrada Alegre
    // 102..152s: Junho Baião / Forró Groove
    // 152..224s: Warm Acoustic Road + Stork Bounce
    // 224..264s: Gala 80 Anos & Natal (D major lift!)
    // 264..285s: Triumphant Finale
    let section = 0;
    if (t >= 264) section = 4;
    else if (t >= 224) section = 3;
    else if (t >= 152) section = 2;
    else if (t >= 102) section = 1;

    const prog = section >= 3 ? progD : bar % 8 >= 4 ? progB : progA;
    const chordInfo = prog[bar % 4];

    // Section-specific melodic feel
    const melNotes = section >= 3 ? melodies[3] : melodies[(Math.floor(bar / 2) + section) % 3];
    const isWarm = section === 2 && t >= 164 && t < 216;

    // 1) Walking / Bouncy Bass
    const bassBeat = Math.floor(beatInBar);
    const bassLocal = beatInBar % 1;
    const bassMidi =
      section === 1
        ? chordInfo.bass[bassBeat === 2 ? 1 : 0] // Baião root-fifth bounce
        : chordInfo.bass[bassBeat];
    const bassHz = midiToHz(bassMidi);
    const bassEnv = Math.exp(-bassLocal * (isWarm ? 3.2 : 4.6));
    const bass = 0.30 * bassEnv * Math.sin(TWO_PI * bassHz * t);

    // 2) Warm Electric Piano / Rhodes Chords
    const chordPulse = section === 1 ? (beatInBar % 0.5) : (beatInBar % 1);
    const chordEnv = isWarm
      ? 0.65
      : 0.32 + 0.68 * Math.exp(-chordPulse * 4.2);
    let chords = 0;
    for (let c = 0; c < chordInfo.chord.length; c++) {
      const chHz = midiToHz(chordInfo.chord[c]);
      const p = TWO_PI * chHz * t;
      chords += 0.068 * chordEnv * (0.78 * Math.sin(p) + 0.22 * Math.sin(2 * p));
    }

    // 3) Cheerful Marimba / Bell Lead (skip occasional notes for playful syncopation)
    let lead = 0;
    const restPattern = (bar + eighthStep) % 7 === 0;
    if (!restPattern) {
      const melMidi = melNotes[eighthStep] + (section === 4 ? 12 : 0);
      const melHz = midiToHz(melMidi);
      const melEnv = Math.exp(-eighthLocal * (isWarm ? 4.0 : 5.8)) * (1 - Math.exp(-eighthLocal * 120));
      const lp = TWO_PI * melHz * t;
      const timbre =
        section === 1
          ? 0.65 * Math.sin(lp) + 0.25 * Math.sin(2 * lp) + 0.10 * Math.sin(3 * lp)
          : 0.80 * Math.sin(lp) + 0.20 * Math.sin(2 * lp);
      lead = (isWarm ? 0.16 : 0.23) * melEnv * timbre;
    }

    // 4) Percussion (Soft Kick, Brush Snare, Shaker/Triangle)
    let perc = 0;
    if (!isWarm) {
      // Kick on 0 & 2 (plus syncopated 1.5 in Baião section)
      const kickHit =
        beatInBar < 0.25 ||
        (beatInBar >= 2 && beatInBar < 2.25) ||
        (section === 1 && beatInBar >= 1.5 && beatInBar < 1.75);
      if (kickHit) {
        const kt = beatInBar < 0.25 ? beatInBar : beatInBar >= 2 ? beatInBar - 2 : beatInBar - 1.5;
        const kHz = 130 * Math.exp(-kt * 24) + 46;
        perc += 0.30 * Math.exp(-kt * 18) * Math.sin(TWO_PI * kHz * kt);
      }

      // Crisp snare/clap on beats 1 & 3
      if ((beatInBar >= 1 && beatInBar < 1.12) || (beatInBar >= 3 && beatInBar < 3.12)) {
        const st = beatInBar % 1;
        perc += 0.14 * Math.exp(-st * 36) * rand();
      }

      // Shaker / Triangle on off-beats
      const hatT = (beat + 0.5) % 1;
      if (hatT < 0.06) {
        const tri = section === 1 || section === 3 ? 0.05 * Math.sin(TWO_PI * 3600 * hatT) : 0;
        perc += 0.05 * Math.exp(-hatT * 70) * rand() + tri * Math.exp(-hatT * 45);
      }
    }

    // Master fade in (0.6s) & triumphant fade out (2.5s)
    const masterEnv = Math.min(1, t / 0.6, (DUR - t) / 2.5);
    out[i] = (bass + chords + lead + perc) * masterEnv;
  }

  writeWav(TMP_WAV, out);
  execFileSync(FFMPEG, [
    '-y',
    '-loglevel',
    'error',
    '-i',
    TMP_WAV,
    '-ar',
    '44100',
    '-codec:a',
    'libmp3lame',
    '-b:a',
    '192k',
    OUT_MP3,
  ]);
  fs.unlinkSync(TMP_WAV);
  const stats = fs.statSync(OUT_MP3);
  console.log(`[generate-audio] Continuous 4m45s alegre.mp3 ready (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
}

generateContinuousTrack();
