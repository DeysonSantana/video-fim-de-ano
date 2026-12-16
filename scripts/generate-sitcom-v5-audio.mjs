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

const SR = 44100;
const TWO_PI = Math.PI * 2;

function midiToHz(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function encodeMp3(floatBuf, outMp3, targetPeak = 0.92) {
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
    const s = Math.tanh(floatBuf[i] * scale * 1.15);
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
    '-codec:a',
    'libmp3lame',
    '-b:a',
    '192k',
    outMp3,
  ]);
  fs.unlinkSync(tmpWav);
}

function makeRand(seedInit) {
  let seed = seedInit >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 4294967296) * 2 - 1;
  };
}

function brass(p) {
  return 0.45 * Math.sin(p) + 0.28 * Math.sin(2 * p) + 0.17 * Math.sin(3 * p) + 0.10 * Math.sin(4 * p);
}

function sanfona(hz, t) {
  // Detuned double-reed accordion timbre!
  const p1 = TWO_PI * hz * t;
  const p2 = TWO_PI * (hz * 1.0065) * t;
  const w1 = 0.50 * Math.sin(p1) + 0.28 * Math.sin(2 * p1) + 0.14 * Math.sin(3 * p1) + 0.08 * Math.sin(5 * p1);
  const w2 = 0.50 * Math.sin(p2) + 0.28 * Math.sin(2 * p2) + 0.14 * Math.sin(3 * p2);
  return 0.55 * w1 + 0.45 * w2;
}

function xylophone(hz, lt) {
  const p = TWO_PI * hz * lt;
  return (0.72 * Math.sin(p) + 0.22 * Math.sin(3 * p) + 0.06 * Math.sin(4 * p)) * Math.exp(-lt * 16);
}

function slapBass(hz, lt) {
  // Comic sitcom plucked slap-bass twang!
  const bend = 1 + 0.22 * Math.exp(-lt * 38);
  const p = TWO_PI * hz * bend * lt;
  return (0.62 * Math.sin(p) + 0.28 * Math.sin(2 * p) + 0.10 * Math.sin(3 * p)) * Math.exp(-lt * 7.5);
}

// 1) v5-sitcom.mp3 — Bouncy Sitcom Slap-Bass + Pizzicato + Woodblock (136 BPM, G Major)
function genSitcom() {
  const beatDur = 60 / 136;
  const dur = beatDur * 32; // 8 bars (~14.1s seamless loop)
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);
  const rand = makeRand(101);

  const prog = [
    { bass: [43, 55, 50, 55], chord: [67, 71, 74] }, // G
    { bass: [40, 52, 47, 52], chord: [64, 67, 71] }, // Em
    { bass: [36, 48, 43, 48], chord: [60, 64, 67] }, // C
    { bass: [38, 50, 45, 50], chord: [62, 66, 69] }, // D
  ];
  const mel = [79, 83, 86, 83, 84, 83, 79, 74, 76, 79, 83, 86, 88, 86, 83, 79];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const bar = Math.floor(beat / 4);
    const bInBar = beat % 4;
    const step8 = Math.floor(beat * 2) % 16;
    const lt8 = (beat * 2) % 1 * (beatDur / 2);
    const ltBeat = (beat % 1) * beatDur;

    const c = prog[bar % 4];
    let s = 0;

    // Slap bass on every beat
    s += 0.42 * slapBass(midiToHz(c.bass[Math.floor(bInBar)]), ltBeat);

    // Staccato pizzicato strings on off-beats
    if ((beat % 1) >= 0.5) {
      const ltOff = ((beat % 1) - 0.5) * beatDur;
      for (const m of c.chord) {
        s += 0.11 * Math.exp(-ltOff * 18) * Math.sin(TWO_PI * midiToHz(m) * ltOff);
      }
    }

    // Playful cartoon melody + occasional woodblock "tok-tok!"
    if (step8 % 5 !== 4) {
      s += 0.25 * xylophone(midiToHz(mel[step8]), lt8);
    }
    if (Math.floor(beat * 2) % 8 === 6) {
      s += 0.20 * Math.exp(-lt8 * 32) * Math.sin(TWO_PI * 1240 * lt8);
    }

    // Crisp rimshot snare on beats 1 & 3 + kick on 0 & 2
    if (Math.floor(bInBar) % 2 === 0 && (beat % 1) < 0.25) {
      s += 0.34 * Math.exp(-ltBeat * 20) * Math.sin(TWO_PI * (140 * Math.exp(-ltBeat * 26) + 52) * ltBeat);
    }
    if (Math.floor(bInBar) % 2 === 1 && (beat % 1) < 0.2) {
      s += 0.22 * Math.exp(-ltBeat * 30) * rand();
    }

    buf[i] = s * Math.min(1, t / 0.02, (dur - t) / 0.02);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-sitcom.mp3'));
}

// 2) v5-carnaval.mp3 — Loud Surdo, Repinique, Marchinha Brass + Apito! (144 BPM, F Major)
function genCarnaval() {
  const beatDur = 60 / 144;
  const dur = beatDur * 32; // 8 bars (~13.3s seamless loop)
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);
  const rand = makeRand(202);

  const prog = [
    { root: 41, chord: [65, 69, 72] }, // F
    { root: 36, chord: [60, 64, 67] }, // C
    { root: 38, chord: [62, 65, 69] }, // Dm
    { root: 36, chord: [60, 64, 67, 70] }, // C7
  ];
  const hornMel = [77, 81, 84, 84, 82, 81, 79, 77, 79, 81, 84, 86, 84, 81, 79, 77];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const bar = Math.floor(beat / 4);
    const bInBar = beat % 4;
    const step16 = Math.floor(beat * 4) % 16;
    const lt16 = (beat * 4) % 1 * (beatDur / 4);
    const step8 = Math.floor(beat * 2) % 16;
    const lt8 = (beat * 2) % 1 * (beatDur / 2);

    const c = prog[bar % 4];
    let s = 0;

    // Booming Bahia Surdo (beat 0 deep + beat 2 loud!)
    const surdoHit = bInBar < 0.45 || (bInBar >= 2.0 && bInBar < 2.45) || (bInBar >= 3.5);
    if (surdoHit) {
      const lt = bInBar < 0.45 ? bInBar * beatDur : bInBar < 3.0 ? (bInBar - 2.0) * beatDur : (bInBar - 3.5) * beatDur;
      const hz = bInBar < 0.45 ? 62 : 76;
      s += 0.52 * Math.exp(-lt * 6.5) * Math.sin(TWO_PI * hz * lt);
    }

    // Rattling Samba Caixinha 16th-note groove
    const accent = step16 % 4 === 0 || step16 === 6 || step16 === 10 || step16 === 14 ? 0.24 : 0.08;
    s += accent * Math.exp(-lt16 * 26) * rand();

    // Festive Carnival Brass Fanfare
    const mHz = midiToHz(hornMel[step8]);
    s += 0.30 * Math.exp(-lt8 * 6) * brass(TWO_PI * mHz * t);
    for (const cm of c.chord) {
      if (step8 % 2 === 1) {
        s += 0.08 * Math.exp(-lt8 * 10) * brass(TWO_PI * midiToHz(cm) * t);
      }
    }

    // Iconic Samba Whistle (Apito) on bar 3 & bar 7!
    if (bar % 4 === 3 && bInBar < 1.8) {
      const trill = 1 + 0.05 * Math.sin(TWO_PI * 28 * t);
      const env = Math.sin(Math.PI * Math.min(1, bInBar / 1.8));
      s += 0.22 * env * Math.sin(TWO_PI * 2750 * trill * t);
    }

    buf[i] = s * Math.min(1, t / 0.02, (dur - t) / 0.02);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-carnaval.mp3'));
}

// 3) v5-chase.mp3 — Benny Hill / Looney Tunes 166 BPM Chase Ragtime! (Bb Major)
function genChase() {
  const beatDur = 60 / 166;
  const dur = beatDur * 32; // 8 bars (~11.5s loop)
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);
  const rand = makeRand(303);

  const prog = [
    { bass: [34, 41], chord: [58, 62, 65] }, // Bb
    { bass: [34, 41], chord: [58, 62, 65] }, // Bb
    { bass: [39, 46], chord: [63, 67, 70] }, // Eb
    { bass: [41, 36], chord: [65, 69, 72] }, // F
  ];
  const chaseRuns = [70, 72, 74, 77, 79, 82, 84, 82, 79, 77, 75, 74, 72, 74, 75, 77];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const bar = Math.floor(beat / 4);
    const bInBar = beat % 4;
    const step8 = Math.floor(beat * 2) % 16;
    const lt8 = (beat * 2) % 1 * (beatDur / 2);
    const ltBeat = (beat % 1) * beatDur;

    const c = prog[bar % 4];
    let s = 0;

    // Tuba OOM-PAH! (OOM on 0 & 2, PAH chord on 1 & 3)
    if (Math.floor(bInBar) % 2 === 0) {
      const bMidi = bInBar < 1 ? c.bass[0] : c.bass[1];
      s += 0.45 * Math.exp(-ltBeat * 9) * brass(TWO_PI * midiToHz(bMidi) * ltBeat);
    } else {
      for (const m of c.chord) {
        s += 0.12 * Math.exp(-ltBeat * 14) * brass(TWO_PI * midiToHz(m) * ltBeat);
      }
      s += 0.16 * Math.exp(-ltBeat * 28) * rand(); // Snare PAH!
    }

    // Crazy fast cartoon xylophone runs
    s += 0.34 * xylophone(midiToHz(chaseRuns[step8] + (bar % 2 === 1 ? 2 : 0)), lt8);

    buf[i] = s * Math.min(1, t / 0.02, (dur - t) / 0.02);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-chase.mp3'));
}

// 4) v5-forro.mp3 — Authentic Forró Pé-de-Serra (Zabumba + Triângulo + Sanfona!) (128 BPM, A Major)
function genForro() {
  const beatDur = 60 / 128;
  const dur = beatDur * 32; // 8 bars (15s loop)
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);

  const prog = [
    { root: 45, chord: [69, 73, 76] }, // A
    { root: 40, chord: [64, 68, 71, 74] }, // E7
    { root: 38, chord: [62, 66, 69] }, // D
    { root: 40, chord: [64, 68, 71, 74] }, // E7
  ];
  const sanfonaMel = [81, 85, 88, 85, 83, 81, 78, 76, 78, 81, 83, 85, 83, 81, 76, 73];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const bar = Math.floor(beat / 4);
    const bInBar = beat % 4;
    const step16 = Math.floor(beat * 4) % 16;
    const lt16 = (beat * 4) % 1 * (beatDur / 4);
    const step8 = Math.floor(beat * 2) % 16;
    const lt8 = (beat * 2) % 1 * (beatDur / 2);

    const c = prog[bar % 4];
    let s = 0;

    // Zabumba: DUM (0) ... ta (1.5) DUM (2) ...
    if (bInBar < 0.35 || (bInBar >= 1.5 && bInBar < 1.85) || (bInBar >= 2.0 && bInBar < 2.35)) {
      const lt = bInBar < 0.35 ? bInBar * beatDur : bInBar < 1.9 ? (bInBar - 1.5) * beatDur : (bInBar - 2.0) * beatDur;
      const hz = bInBar >= 1.5 && bInBar < 1.9 ? 140 : 64;
      s += 0.48 * Math.exp(-lt * 7.5) * Math.sin(TWO_PI * hz * lt);
    }

    // Metallic Forró Triângulo ("TIN-tiki-TIN-TIN!")
    const triOpen = step16 === 0 || step16 === 6 || step16 === 10 || step16 === 14;
    s += (triOpen ? 0.22 : 0.08) * Math.exp(-lt16 * (triOpen ? 10 : 34)) * Math.sin(TWO_PI * 4120 * lt16);

    // Detuned Double-Reed Sanfona (Accordion) Melody & Chords
    s += 0.30 * Math.exp(-lt8 * 4.5) * sanfona(midiToHz(sanfonaMel[step8]), t);
    if (step8 % 2 === 1) {
      for (const m of c.chord) {
        s += 0.06 * Math.exp(-lt8 * 9) * sanfona(midiToHz(m - 12), t);
      }
    }

    buf[i] = s * Math.min(1, t / 0.02, (dur - t) / 0.02);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-forro.mp3'));
}

// 5) v5-tiptoe.mp3 — Cartoon Sneaky Tiptoe Pizzicato (108 BPM, E Minor)
function genTiptoe() {
  const beatDur = 60 / 108;
  const dur = beatDur * 24; // ~13.3s
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);

  // Classic cartoon tiptoe notes: E - F# - G - A - G - F# - E ...
  const pattern = [52, 54, 55, 57, 55, 54, 52, 47, 52, 54, 55, 59, 57, 55, 54, 52];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const step = Math.floor(beat * 2) % pattern.length;
    const lt = (beat * 2) % 1 * (beatDur / 2);

    const hz = midiToHz(pattern[step]);
    const pizz = 0.45 * Math.exp(-lt * 16) * (0.75 * Math.sin(TWO_PI * hz * lt) + 0.25 * Math.sin(2 * TWO_PI * hz * lt));
    const highPluck = step % 4 === 2 ? 0.22 * xylophone(hz * 4, lt) : 0;

    buf[i] = (pizz + highPluck) * Math.min(1, t / 0.02, (dur - t) / 0.05);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-tiptoe.mp3'));
}

// 6) v5-bossa.mp3 — Sunny Brazilian Bossa Nova (114 BPM, C Major)
function genBossa() {
  const beatDur = 60 / 114;
  const dur = beatDur * 32; // ~16.8s loop
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);
  const rand = makeRand(606);

  const prog = [
    { bass: [36, 43], chord: [60, 64, 67, 71] }, // Cmaj7
    { bass: [38, 45], chord: [62, 65, 69, 72] }, // Dm7
    { bass: [43, 38], chord: [59, 62, 65, 69] }, // G13
    { bass: [36, 43], chord: [60, 64, 67, 71] }, // Cmaj7
  ];
  const mel = [76, 79, 83, 79, 77, 74, 72, 74, 76, 79, 81, 79, 74, 76, 72, 71];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const bar = Math.floor(beat / 4);
    const bInBar = beat % 4;
    const step8 = Math.floor(beat * 2) % 16;
    const lt8 = (beat * 2) % 1 * (beatDur / 2);

    const c = prog[bar % 4];
    let s = 0;

    // Bossa bass (beat 0 & 2.5)
    if (bInBar < 0.7 || (bInBar >= 2.5 && bInBar < 3.2)) {
      const lt = bInBar < 0.7 ? bInBar * beatDur : (bInBar - 2.5) * beatDur;
      const bMidi = bInBar < 1 ? c.bass[0] : c.bass[1];
      s += 0.34 * Math.exp(-lt * 4.5) * Math.sin(TWO_PI * midiToHz(bMidi) * lt);
    }

    // Authentic Bossa Clave Comping (0, 1.5, 3, 4.5, 6, 7)
    const claveHit = [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0][Math.floor(beat * 2) % 16];
    if (claveHit) {
      for (const m of c.chord) {
        s += 0.08 * Math.exp(-lt8 * 9) * Math.sin(TWO_PI * midiToHz(m) * lt8);
      }
    }

    // Warm nylon/rhodes bossa melody + soft caxixi shaker
    if (step8 % 3 !== 2) {
      s += 0.22 * Math.exp(-lt8 * 6) * Math.sin(TWO_PI * midiToHz(mel[step8]) * lt8);
    }
    s += 0.05 * Math.exp(-lt8 * 24) * rand();

    buf[i] = s * Math.min(1, t / 0.02, (dur - t) / 0.02);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-bossa.mp3'));
}

// 7) v5-emocao.mp3 — Heartfelt Drumless Music-Box & Warm Piano Ballad (82 BPM, F Major)
function genEmocao() {
  const beatDur = 60 / 82;
  const dur = beatDur * 16; // ~11.7s
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);

  const chords = [
    [53, 60, 65, 69], // F
    [57, 64, 69, 72], // Am
    [58, 65, 70, 74], // Bb
    [48, 55, 60, 67], // C
  ];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const bar = Math.floor(beat / 4);
    const step = Math.floor(beat * 2) % 4;
    const lt = (beat * 2) % 1 * (beatDur / 2);

    const ch = chords[bar % 4];
    let s = 0;
    for (const m of ch) {
      s += 0.12 * Math.sin(TWO_PI * midiToHz(m) * t);
    }
    const bellMidi = ch[step] + 12;
    s += 0.26 * Math.exp(-lt * 4.5) * Math.sin(TWO_PI * midiToHz(bellMidi) * lt);

    buf[i] = s * Math.min(1, t / 0.2, (dur - t) / 0.2);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-emocao.mp3'));
}

// 8) v5-festa.mp3 — Big-Band Swing + Sleigh Bells + Brass Gala (138 BPM, D Major)
function genFesta() {
  const beatDur = 60 / 138;
  const dur = beatDur * 32; // ~13.9s loop
  const n = Math.floor(SR * dur);
  const buf = new Float32Array(n);
  const rand = makeRand(808);

  const prog = [
    { walk: [38, 42, 45, 47], chord: [62, 66, 69, 73] }, // Dmaj7
    { walk: [45, 49, 52, 49], chord: [57, 61, 64, 69] }, // A
    { walk: [47, 50, 54, 50], chord: [59, 62, 66, 71] }, // Bm7
    { walk: [43, 47, 50, 45], chord: [55, 59, 62, 67] }, // G
  ];
  const mel = [74, 78, 81, 86, 85, 81, 78, 76, 74, 76, 78, 81, 83, 81, 78, 74];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = t / beatDur;
    const bar = Math.floor(beat / 4);
    const bInBar = beat % 4;
    const step8 = Math.floor(beat * 2) % 16;
    const lt8 = (beat * 2) % 1 * (beatDur / 2);
    const ltBeat = (beat % 1) * beatDur;

    const c = prog[bar % 4];
    let s = 0;

    // Walking swing bass
    s += 0.36 * slapBass(midiToHz(c.walk[Math.floor(bInBar)]), ltBeat);

    // Punchy Brass Stabs + Festive Sleigh Bells on every beat!
    for (const m of c.chord) {
      if (step8 % 3 === 0) {
        s += 0.08 * Math.exp(-lt8 * 8) * brass(TWO_PI * midiToHz(m) * t);
      }
    }
    s += 0.28 * Math.exp(-lt8 * 6) * brass(TWO_PI * midiToHz(mel[step8]) * t);
    s += 0.14 * Math.exp(-ltBeat * 14) * (0.6 * Math.sin(TWO_PI * 5200 * ltBeat) + 0.4 * Math.sin(TWO_PI * 6450 * ltBeat) + 0.35 * rand());

    // Kick & swing snare
    if (Math.floor(bInBar) % 2 === 0 && (beat % 1) < 0.25) {
      s += 0.30 * Math.exp(-ltBeat * 18) * Math.sin(TWO_PI * (135 * Math.exp(-ltBeat * 24) + 48) * ltBeat);
    }
    if (Math.floor(bInBar) % 2 === 1 && (beat % 1) < 0.2) {
      s += 0.18 * Math.exp(-ltBeat * 26) * rand();
    }

    buf[i] = s * Math.min(1, t / 0.02, (dur - t) / 0.02);
  }
  encodeMp3(buf, path.join(TRILHA_DIR, 'v5-festa.mp3'));
}

// New Comedy SFX: apito_carnaval, boing, ba_dum_tss
function genComedySfx() {
  // 1) apito_carnaval.mp3 (~0.85s)
  {
    const dur = 0.85;
    const n = Math.floor(SR * dur);
    const buf = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const trill = 1 + 0.06 * Math.sin(TWO_PI * 30 * t);
      const gate = t < 0.22 || (t >= 0.30 && t < 0.44) || t >= 0.52 ? 1 : 0.1;
      const env = gate * Math.min(1, t / 0.02, (dur - t) / 0.06);
      buf[i] = 0.55 * env * (0.75 * Math.sin(TWO_PI * 2680 * trill * t) + 0.25 * Math.sin(TWO_PI * 5360 * trill * t));
    }
    encodeMp3(buf, path.join(SFX_DIR, 'apito_carnaval.mp3'), 0.88);
  }

  // 2) boing.mp3 (~0.55s Looney Tunes spring!)
  {
    const dur = 0.55;
    const n = Math.floor(SR * dur);
    const buf = new Float32Array(n);
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const hz = 180 + 340 * Math.pow(t / dur, 0.55) + 95 * Math.sin(TWO_PI * 16 * t) * Math.exp(-t * 3);
      phase += (TWO_PI * hz) / SR;
      const env = Math.exp(-t * 4.5) * Math.min(1, t / 0.015);
      buf[i] = 0.72 * env * (0.75 * Math.sin(phase) + 0.25 * Math.sin(2 * phase));
    }
    encodeMp3(buf, path.join(SFX_DIR, 'boing.mp3'), 0.90);
  }

  // 3) ba_dum_tss.mp3 (~1.1s sitcom rimshot!)
  {
    const dur = 1.1;
    const n = Math.floor(SR * dur);
    const buf = new Float32Array(n);
    const rand = makeRand(919);
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      let s = 0;
      // BA (0.04s)
      if (t >= 0.04 && t < 0.22) {
        const lt = t - 0.04;
        s += 0.55 * Math.exp(-lt * 22) * (Math.sin(TWO_PI * 240 * lt) + 0.7 * rand());
      }
      // DUM (0.20s)
      if (t >= 0.20 && t < 0.42) {
        const lt = t - 0.20;
        s += 0.65 * Math.exp(-lt * 18) * (Math.sin(TWO_PI * 180 * lt) + 0.5 * rand());
      }
      // TSS! (0.40s crash cymbal)
      if (t >= 0.40) {
        const lt = t - 0.40;
        s += 0.50 * Math.exp(-lt * 4.5) * (0.75 * rand() + 0.25 * Math.sin(TWO_PI * 4800 * lt));
      }
      buf[i] = s;
    }
    encodeMp3(buf, path.join(SFX_DIR, 'ba_dum_tss.mp3'), 0.90);
  }
}

genSitcom();
genCarnaval();
genChase();
genForro();
genTiptoe();
genBossa();
genEmocao();
genFesta();
genComedySfx();
console.log('[generate-sitcom-v5-audio] Generated 8 distinct monthly tracks + 3 comedy SFX!');
