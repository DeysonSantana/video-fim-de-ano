import React from 'react';
import { AbsoluteFill, Sequence, Series, interpolate } from 'remotion';
import { SafeAudio } from '../components/SafeAudio';
import { V3Cena01Abertura } from '../v3/scenes/V3Cena01Abertura';
import { V3Cena02Fevereiro } from '../v3/scenes/V3Cena02Fevereiro';
import { V3Cena03MarcoAbril } from '../v3/scenes/V3Cena03MarcoAbril';
import { V3Cena04Maio } from '../v3/scenes/V3Cena04Maio';
import { V3Cena05Junho } from '../v3/scenes/V3Cena05Junho';
import { V3Cena06SeuMiguel } from '../v3/scenes/V3Cena06SeuMiguel';
import { V3Cena07JulhoAgosto } from '../v3/scenes/V3Cena07JulhoAgosto';
import { V3Cena08Setembro } from '../v3/scenes/V3Cena08Setembro';
import { V3Cena09Outubro } from '../v3/scenes/V3Cena09Outubro';
import { V3Cena10Novembro } from '../v3/scenes/V3Cena10Novembro';
import { V3Cena11Dezembro } from '../v3/scenes/V3Cena11Dezembro';
import { V3Cena12Encerramento } from '../v3/scenes/V3Cena12Encerramento';

export const SCENE_DURATIONS_V5 = {
  cena01: 660,
  cena02: 840,
  cena03: 720,
  cena04: 840,
  cena05: 840,
  cena06: 660,
  cena07: 720,
  cena08: 660,
  cena09: 780,
  cena10: 540,
  cena11: 660,
  cena12: 480,
} as const;

export const TOTAL_DURATION_FRAMES_V5 = 8400;

const fadeEnv = (f: number, dur: number, peak: number, fadeIn = 12, fadeOut = 15) =>
  interpolate(f, [0, fadeIn, Math.max(fadeIn + 1, dur - fadeOut), dur], [0, peak, peak, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const VideoRootV5: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B2241' }}>
      {/* 1) Abertura (0..660): Sitcom Slap-Bass & Woodblock */}
      <Sequence from={0} durationInFrames={660}>
        <SafeAudio
          category="trilha"
          name="v5-sitcom"
          loop
          volume={(f) => (f >= 220 ? fadeEnv(f, 660, 0.36) : fadeEnv(f, 660, 0.56))}
        />
      </Sequence>

      {/* 2) Fevereiro Carnaval (660..1500): Surdo + Marchinha Brass + Apito! */}
      <Sequence from={660} durationInFrames={840}>
        <SafeAudio
          category="trilha"
          name="v5-carnaval"
          loop
          volume={(f) => (f >= 600 ? fadeEnv(f, 840, 0.24) : fadeEnv(f, 840, 0.58))}
        />
      </Sequence>
      <Sequence from={665} durationInFrames={30}>
        <SafeAudio category="sfx" name="apito_carnaval" volume={0.85} />
      </Sequence>

      {/* 3) Março & Abril (1500..2220): Upbeat Sitcom Groove */}
      <Sequence from={1500} durationInFrames={720}>
        <SafeAudio
          category="trilha"
          name="v5-sitcom"
          loop
          volume={(f) => (f < 140 ? fadeEnv(f, 720, 0.36) : fadeEnv(f, 720, 0.56))}
        />
      </Sequence>

      {/* 4) Maio Turbo (2220..3060): 166 BPM Looney Tunes / Benny Hill Chase! */}
      <Sequence from={2220} durationInFrames={840}>
        <SafeAudio
          category="trilha"
          name="v5-chase"
          loop
          volume={(f) => (f < 140 ? fadeEnv(f, 840, 0.36) : fadeEnv(f, 840, 0.56))}
        />
      </Sequence>

      {/* 5) Junho São João, Pit-Stop & Jaquinson (3060..3900): Authentic Forró Pé-de-Serra! */}
      <Sequence from={3060} durationInFrames={840}>
        <SafeAudio
          category="trilha"
          name="v5-forro"
          loop
          volume={(f) => (f >= 600 ? fadeEnv(f, 840, 0.34) : fadeEnv(f, 840, 0.58))}
        />
      </Sequence>
      <Sequence from={3660} durationInFrames={25}>
        <SafeAudio category="sfx" name="boing" volume={0.8} />
      </Sequence>

      {/* 6) Cena 06 Seu Miguel (3900..4265): Sneaky Cartoon Tiptoe -> Dead Silence for Punchline! */}
      <Sequence from={3900} durationInFrames={365}>
        <SafeAudio category="trilha" name="v5-tiptoe" loop volume={(f) => fadeEnv(f, 365, 0.52, 10, 10)} />
      </Sequence>
      <Sequence from={4470} durationInFrames={38}>
        <SafeAudio category="sfx" name="ba_dum_tss" volume={0.88} />
      </Sequence>

      {/* 7) Julho, Agosto, Setembro & Outubro Cuidado (4560..6160): Sunny Bossa Nova */}
      <Sequence from={4560} durationInFrames={1600}>
        <SafeAudio
          category="trilha"
          name="v5-bossa"
          loop
          volume={(f) => {
            const inAugOrSetYellow = (f >= 390 && f < 720) || (f >= 1200 && f < 1380);
            const inHost = f < 130 || (f >= 720 && f < 840);
            if (inHost) return fadeEnv(f, 1600, 0.34);
            if (inAugOrSetYellow) return fadeEnv(f, 1600, 0.38);
            return fadeEnv(f, 1600, 0.54);
          }}
        />
      </Sequence>

      {/* 8) Outubro Despedida Goretti, Irani, Carla & Renan (6160..6470): Warm Heartfelt Piano/Music-Box */}
      <Sequence from={6160} durationInFrames={310}>
        <SafeAudio category="trilha" name="v5-emocao" loop volume={(f) => fadeEnv(f, 310, 0.52, 18, 18)} />
      </Sequence>

      {/* 9) Outubro Zenaide Stork (6470..6720): Snappy Sitcom Comedy + Boing! */}
      <Sequence from={6470} durationInFrames={250}>
        <SafeAudio category="trilha" name="v5-sitcom" loop volume={(f) => fadeEnv(f, 250, 0.54)} />
      </Sequence>
      <Sequence from={6475} durationInFrames={25}>
        <SafeAudio category="sfx" name="boing" volume={0.85} />
      </Sequence>

      {/* 10) Novembro 80 Anos, Dezembro Natal & Grande Final (6720..8400): Big-Band Swing & Sleigh Bells! */}
      <Sequence from={6720} durationInFrames={1680}>
        <SafeAudio
          category="trilha"
          name="v5-festa"
          loop
          volume={(f) =>
            f > 1580
              ? interpolate(f, [1580, 1680], [0.56, 0.04], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : fadeEnv(f, 1680, 0.56, 15, 20)
          }
        />
      </Sequence>

      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena01}>
          <V3Cena01Abertura />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena02}>
          <V3Cena02Fevereiro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena03}>
          <V3Cena03MarcoAbril />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena04}>
          <V3Cena04Maio />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena05}>
          <V3Cena05Junho />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena06}>
          <V3Cena06SeuMiguel />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena07}>
          <V3Cena07JulhoAgosto />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena08}>
          <V3Cena08Setembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena09}>
          <V3Cena09Outubro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena10}>
          <V3Cena10Novembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena11}>
          <V3Cena11Dezembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V5.cena12}>
          <V3Cena12Encerramento />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
