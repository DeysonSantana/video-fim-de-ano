import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const FFMPEG = path.join(ROOT, 'node_modules', '@remotion', 'compositor-linux-x64-gnu', 'ffmpeg');
const TRILHA_DIR = path.join(ROOT, 'public', 'audio', 'trilha');
const SFX_DIR = path.join(ROOT, 'public', 'audio', 'sfx');

const SR = 22050;
const TWO_PI = Math.PI * 2;

function midiToHz(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function encodeMp3(floatBuf, outMp3, targetPeak = 0.90) {
  fs.mkdirSync(path.dirname(outMp3), { recursive: true });
  const tmpWav = outMp3.replace(/\.mp3$/i, '.tmp.wav');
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
  const scale = targetPeak / peak;

  for (let i = 0; i < numSamples; i++) {
    const s = Math.tanh(floatBuf[i] * scale * 1.18);
    const val = Math.max(-32767, Math.min(32767, Math.round(s * 32767)));
    buf.writeInt16LE(val, 44 + i * 2);
  }

  fs.writeFileSync(tmpWav, buf);
  execFileSync(FFMPEG, [
    '-y',
    '-loglevel',
    'error',
    '-i',
    tmpWav,
    '-ar',
    '44100',
    '-codec:a',
    'libmp3lame',
    '-b:a',
    '192k',
    outMp3,
  ]);
  fs.unlinkSync(tmpWav);
}

function brassHarmonics(phase) {
  return (
    0.50 * Math.sin(phase) +
    0.26 * Math.sin(2 * phase) +
    0.15 * Math.sin(3 * phase) +
    0.09 * Math.sin(4 * phase)
  );
}

function accordionReed(phase) {
  return (
    0.55 * Math.sin(phase) +
    0.25 * Math.sin(2 * phase) +
    0.12 * Math.sin(3 * phase) +
    0.08 * Math.sin(5 * phase)
  );
}

function rhodesTone(phase) {
  return 0.78 * Math.sin(phase) + 0.17 * Math.sin(2 * phase) + 0.05 * Math.sin(3 * phase);
}

function generateBahiaDynamicTrack() {
  const DUR = 285; // 4m45s
  const N = SR * DUR;
  const out = new Float32Array(N);

  let seed = 202604;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 4294967296) * 2 - 1;
  };

  // Monthly scene timestamp map (exact match to 8,400 frames = 280s @ 30fps):
  // 0..22s:   Cena 01 Abertura (Sitcom Pop-Funk 132 BPM)
  // 22..50s:  Cena 02 Fevereiro Carnaval (Axé / Samba-Reggae 134 BPM)
  // 50..102s: Cena 03-04 Março/Abril/Maio Turbo (Nu-Disco Brass 136 BPM)
  // 102..152s:Cena 05-06 Junho São João + Seu Miguel (Forró / Baião 132 BPM)
  // 152..198s:Cena 07-08 Julho/Agosto/Setembro (Bossa-Pop / Samba-Funk 124 BPM; warm 164..176 & 192..198)
  // 198..224s:Cena 09 Outubro (Warm Despedida 205..216s -> Cartoon Stork Brass 216..224s)
  // 224..285s:Cena 10-12 Novembro 80 Anos + Dezembro + Final (Festive Pop-Brass in D Major 132 BPM)

  const C_MAJOR = [
    { root: 36, bassOct: [36, 48, 43, 48], chord: [60, 64, 67, 71] }, // Cmaj7
    { root: 43, bassOct: [43, 55, 47, 50], chord: [55, 59, 62, 67] }, // G
    { root: 45, bassOct: [45, 57, 52, 48], chord: [57, 60, 64, 69] }, // Am7
    { root: 41, bassOct: [41, 53, 48, 45], chord: [53, 57, 60, 65] }, // Fmaj7
  ];

  const BAIÃO_CHORDS = [
    { root: 38, bassOct: [38, 45, 38, 45], chord: [62, 66, 69, 72] }, // D7 (Mixolydian!)
    { root: 38, bassOct: [38, 45, 38, 45], chord: [62, 66, 69, 72] }, // D7
    { root: 43, bassOct: [43, 50, 43, 50], chord: [55, 59, 62, 67] }, // G
    { root: 36, bassOct: [36, 43, 36, 43], chord: [60, 64, 67, 70] }, // C7
  ];

  const D_FINALE = [
    { root: 38, bassOct: [38, 50, 45, 50], chord: [62, 66, 69, 73] }, // Dmaj7
    { root: 45, bassOct: [45, 57, 52, 49], chord: [57, 61, 64, 69] }, // A
    { root: 47, bassOct: [47, 59, 54, 50], chord: [59, 62, 66, 71] }, // Bm7
    { root: 43, bassOct: [43, 55, 50, 47], chord: [55, 59, 62, 67] }, // Gmaj7
  ];

  const MEL_FUNK = [72, 76, 79, 84, 83, 79, 76, 74, 72, 74, 76, 79, 81, 79, 76, 72];
  const MEL_AXE = [79, 79, 84, 81, 79, 76, 74, 72, 76, 79, 81, 84, 83, 81, 79, 76];
  const MEL_FORRO = [74, 78, 81, 84, 81, 78, 74, 72, 74, 76, 78, 81, 79, 76, 74, 72];
  const MEL_BOSSA = [76, 79, 83, 79, 74, 77, 81, 77, 72, 76, 79, 76, 74, 76, 79, 81];
  const MEL_FINALE = [74, 78, 81, 86, 85, 81, 78, 76, 74, 76, 78, 81, 83, 81, 78, 74];

  // Continuous beat accumulator so tempo changes never click!
  let beatAcc = 0;

  for (let i = 0; i < N; i++) {
    const t = i / SR;

    let bpm = 132;
    let genre = 'funk';
    let isWarm = false;

    if (t < 22) {
      bpm = 132;
      genre = 'funk';
    } else if (t < 50) {
      bpm = 134;
      genre = 'axe';
    } else if (t < 102) {
      bpm = t >= 74 ? 138 : 134; // Maio Turbo speeds up!
      genre = 'funk';
    } else if (t < 152) {
      bpm = 132;
      genre = 'forro';
    } else if (t < 198) {
      bpm = 124;
      genre = 'bossa';
      isWarm = (t >= 165 && t < 176) || (t >= 191 && t < 198);
    } else if (t < 224) {
      bpm = t >= 216 ? 132 : 116;
      genre = t >= 216 ? 'funk' : 'bossa';
      isWarm = t >= 205 && t < 216;
    } else {
      bpm = 132;
      genre = 'finale';
    }

    beatAcc += bpm / 60 / SR;
    const bar = Math.floor(beatAcc / 4);
    const beatInBar = beatAcc % 4;
    const step16 = Math.floor(beatAcc * 4) % 16; // 16th-note groove grid
    const sub16 = (beatAcc * 4) % 1;
    const step8 = Math.floor(beatAcc * 2) % 16;
    const sub8 = (beatAcc * 2) % 1;

    const prog =
      genre === 'forro'
        ? BAIÃO_CHORDS
        : genre === 'finale'
          ? D_FINALE
          : C_MAJOR;
    const cInfo = prog[bar % 4];

    // 1) Genre Bass / Surdo / Zabumba
    let bass = 0;
    if (genre === 'axe') {
      // Surdo Samba-Reggae bounce: strong hit on beat 0, 1.5, 2.5, 3
      const surdoHit =
        beatInBar < 0.35 ||
        (beatInBar >= 1.5 && beatInBar < 1.8) ||
        (beatInBar >= 2.5 && beatInBar < 2.8) ||
        (beatInBar >= 3.0 && beatInBar < 3.25);
      if (surdoHit) {
        const lt = beatInBar < 0.35 ? beatInBar : beatInBar < 2.0 ? beatInBar - 1.5 : beatInBar < 2.9 ? beatInBar - 2.5 : beatInBar - 3.0;
        const f = midiToHz(cInfo.root) * (1 + 0.35 * Math.exp(-lt * 22));
        bass = 0.38 * Math.exp(-lt * 5.2) * Math.sin(TWO_PI * f * lt);
      }
    } else if (genre === 'forro') {
      // Zabumba pattern: deep beat 0 & 1.75 + high rim tap on 2.5
      const zLow = beatInBar < 0.3 || (beatInBar >= 1.75 && beatInBar < 2.05);
      if (zLow) {
        const lt = beatInBar < 0.3 ? beatInBar : beatInBar - 1.75;
        bass = 0.38 * Math.exp(-lt * 5.5) * Math.sin(TWO_PI * midiToHz(cInfo.root) * lt);
      }
    } else {
      // Punchy Octave Funk Bass on 16th syncopations
      const funkBassActive = [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1][step16];
      if (funkBassActive) {
        const bMidi = cInfo.bassOct[Math.floor(beatInBar)];
        const bEnv = Math.exp(-sub16 * (isWarm ? 2.8 : 4.2));
        bass = 0.34 * bEnv * (0.8 * Math.sin(TWO_PI * midiToHz(bMidi) * t) + 0.2 * Math.sin(TWO_PI * midiToHz(bMidi + 12) * t));
      }
    }

    // 2) Chords / Brass Stabs / Piano Comping
    let chords = 0;
    const isStabBeat =
      genre === 'axe' || genre === 'funk' || genre === 'finale'
        ? step16 === 0 || step16 === 3 || step16 === 6 || step16 === 10 || step16 === 12
        : step8 % 2 === 1;
    const chordEnv = isWarm
      ? 0.55
      : isStabBeat
        ? Math.exp(-sub16 * 5.0)
        : 0.14;

    for (let k = 0; k < cInfo.chord.length; k++) {
      const hz = midiToHz(cInfo.chord[k]);
      const p = TWO_PI * hz * t;
      const voice =
        genre === 'funk' || genre === 'axe' || genre === 'finale'
          ? 0.65 * rhodesTone(p) + 0.35 * brassHarmonics(p)
          : rhodesTone(p);
      chords += 0.068 * chordEnv * voice;
    }

    // 3) Lead Hook (Brass / Accordion / Piano / Festive Bells)
    let lead = 0;
    const melArr =
      genre === 'axe'
        ? MEL_AXE
        : genre === 'forro'
          ? MEL_FORRO
          : genre === 'bossa'
            ? MEL_BOSSA
            : genre === 'finale'
              ? MEL_FINALE
              : MEL_FUNK;
    const skip = (bar + step8) % 6 === 5;
    if (!skip) {
      const mMidi = melArr[step8] + (genre === 'finale' && bar % 2 === 1 ? 12 : 0);
      const mHz = midiToHz(mMidi);
      const mEnv = Math.exp(-sub8 * (isWarm ? 3.8 : 5.4)) * (1 - Math.exp(-sub8 * 140));
      const lp = TWO_PI * mHz * t;
      const inst =
        genre === 'forro'
          ? accordionReed(lp)
          : genre === 'axe' || genre === 'funk' || genre === 'finale'
            ? 0.55 * brassHarmonics(lp) + 0.45 * rhodesTone(lp)
            : rhodesTone(lp);
      lead = (isWarm ? 0.15 : 0.24) * mEnv * inst;

      // Festive glockenspiel sparkle in Nov/Dez finale
      if (genre === 'finale' && step8 % 2 === 0) {
        lead += 0.10 * Math.exp(-sub8 * 8.5) * Math.sin(TWO_PI * midiToHz(mMidi + 12) * t);
      }
    }

    // 4) Energetic Percussion (Kick + Snare/Clap + Agogô/Timbau/Triângulo + Drum Fill every 8 bars!)
    let perc = 0;
    if (!isWarm) {
      // Kick
      if (step16 === 0 || step16 === 8 || (genre === 'funk' && step16 === 10)) {
        const kHz = 148 * Math.exp(-sub16 * 18) + 46;
        perc += 0.34 * Math.exp(-sub16 * 12) * Math.sin(TWO_PI * kHz * sub16);
      }

      // Snare + Clap backbeat on 4 & 12 (plus drum fill every 8th bar!)
      const isFillBar = bar % 8 === 7 && step16 >= 12;
      if (step16 === 4 || step16 === 12 || isFillBar) {
        const n = rand();
        const body = Math.sin(TWO_PI * (isFillBar ? 260 : 185) * sub16);
        perc += (0.22 * n + 0.14 * body) * Math.exp(-sub16 * 16);
      }

      // Hi-Hat / Forró Triângulo / Axé Agogô
      if (step16 % 2 === 1) {
        perc += 0.06 * Math.exp(-sub16 * 28) * rand();
      }
      if (genre === 'forro' && (step16 === 2 || step16 === 6 || step16 === 10 || step16 === 14)) {
        // Metallic Triângulo "tlim!"
        perc += 0.07 * Math.exp(-sub16 * 18) * Math.sin(TWO_PI * 3950 * sub16);
      }
      if (genre === 'axe' && (step16 === 3 || step16 === 7 || step16 === 11)) {
        // Agogô bell accent
        perc += 0.09 * Math.exp(-sub16 * 14) * Math.sin(TWO_PI * (step16 === 7 ? 1180 : 880) * sub16);
      }
    }

    const masterEnv = Math.min(1, t / 0.4, (DUR - t) / 2.5);
    out[i] = (bass + chords + lead + perc) * masterEnv;
  }

  const outPath = path.join(TRILHA_DIR, 'bahia-dinamica.mp3');
  encodeMp3(out, outPath, 0.90);
  const sizeMb = (fs.statSync(outPath).size / 1024 / 1024).toFixed(2);
  console.log(`[generate-bahia-audio] Generated bahia-dinamica.mp3 (${sizeMb} MB)`);
}

function generateComedySfx() {
  // 1) sirene_pf.mp3 (~0.9s funny cartoon police siren WEE-OO! WEE-OO!)
  {
    const dur = 0.92;
    const n = Math.floor(SR * dur);
    const buf = new Float32Array(n);
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const hz = 760 + 360 * Math.sin(TWO_PI * 4.4 * t);
      phase += (TWO_PI * hz) / SR;
      const env = Math.min(1, t / 0.05, (dur - t) / 0.12);
      buf[i] = 0.55 * env * (0.7 * Math.sin(phase) + 0.3 * Math.sin(2 * phase));
    }
    encodeMp3(buf, path.join(SFX_DIR, 'sirene_pf.mp3'), 0.85);
  }

  // 2) pop.mp3 (~0.22s crisp speech bubble pop!)
  {
    const dur = 0.22;
    const n = Math.floor(SR * dur);
    const buf = new Float32Array(n);
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const p = t / dur;
      const hz = 320 + 680 * Math.pow(p, 0.65);
      phase += (TWO_PI * hz) / SR;
      const env = Math.exp(-t * 22) * Math.min(1, t / 0.008);
      buf[i] = 0.8 * env * Math.sin(phase);
    }
    encodeMp3(buf, path.join(SFX_DIR, 'pop.mp3'), 0.88);
  }

  // 3) record_scratch.mp3 (~0.65s sitcom vinyl scratch!)
  {
    const dur = 0.65;
    const n = Math.floor(SR * dur);
    const buf = new Float32Array(n);
    let seed = 777;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return (seed / 4294967296) * 2 - 1;
    };
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const p = t / dur;
      const wobble = Math.sin(TWO_PI * 7.5 * t);
      const hz = Math.max(80, 920 * (1 - p * 0.72) + 340 * wobble);
      phase += (TWO_PI * hz) / SR;
      const env = Math.min(1, t / 0.02, (dur - t) / 0.08);
      const grit = 0.65 * Math.sin(phase) + 0.25 * Math.sin(3 * phase) + 0.2 * rand();
      buf[i] = 0.65 * env * grit;
    }
    encodeMp3(buf, path.join(SFX_DIR, 'record_scratch.mp3'), 0.88);
  }

  console.log('[generate-bahia-audio] Generated sirene_pf.mp3, pop.mp3, record_scratch.mp3');
}

generateBahiaDynamicTrack();
generateComedySfx();
