import React from 'react';
import { AbsoluteFill, Sequence, Series, interpolate } from 'remotion';
import { SafeAudio } from '../components/SafeAudio';
import { V6Cena01Abertura } from './scenes/V6Cena01Abertura';
import { V6Cena02Fevereiro } from './scenes/V6Cena02Fevereiro';
import { V6Cena03MarcoAbril } from './scenes/V6Cena03MarcoAbril';
import { V6Cena04Maio } from './scenes/V6Cena04Maio';
import { V6Cena05Junho } from './scenes/V6Cena05Junho';
import { V6Cena05BDespedidaCarlaRenan } from './scenes/V6Cena05BDespedidaCarlaRenan';
import { V6Cena06SeuMiguel } from './scenes/V6Cena06SeuMiguel';
import { V6Cena07JulhoGeovana } from './scenes/V6Cena07JulhoGeovana';
import { V6Cena07Agosto } from './scenes/V6Cena07Agosto';
import { V6Cena08Setembro } from './scenes/V6Cena08Setembro';
import { V6Cena09Outubro } from './scenes/V6Cena09Outubro';
import { V6Cena09BDespedidaGoretti } from './scenes/V6Cena09BDespedidaGoretti';
import { V6Cena10Novembro } from './scenes/V6Cena10Novembro';
import { V6Cena11Dezembro } from './scenes/V6Cena11Dezembro';
import { V6Cena12Encerramento } from './scenes/V6Cena12Encerramento';

export const SCENE_DURATIONS_V6 = {
  cena01: 660,
  cena02: 840,
  cena03: 900,
  cena04: 1280,
  cena05: 840,
  cena05B: 360,
  cena06: 660,
  cena07: 400,
  cena08: 720,
  cena08B: 720,
  cena09: 840,
  cena09B: 360,
  cena10: 540,
  cena11: 1200,
  cena12: 480,
} as const;

export const TOTAL_DURATION_FRAMES_V6 =
  SCENE_DURATIONS_V6.cena01 +
  SCENE_DURATIONS_V6.cena02 +
  SCENE_DURATIONS_V6.cena03 +
  SCENE_DURATIONS_V6.cena04 +
  SCENE_DURATIONS_V6.cena05 +
  SCENE_DURATIONS_V6.cena05B +
  SCENE_DURATIONS_V6.cena06 +
  SCENE_DURATIONS_V6.cena07 +
  SCENE_DURATIONS_V6.cena08 +
  SCENE_DURATIONS_V6.cena08B +
  SCENE_DURATIONS_V6.cena09 +
  SCENE_DURATIONS_V6.cena09B +
  SCENE_DURATIONS_V6.cena10 +
  SCENE_DURATIONS_V6.cena11 +
  SCENE_DURATIONS_V6.cena12;

// Scene start frames in the V6 timeline (total: 10800 frames / 6m00s at 30fps)
const S = {
  cena01: 0,
  cena02: 660,
  cena03: 1500,
  cena04: 2400,
  cena05: 3680,
  cena05B: 4520,
  cena06: 4880,
  cena07: 5540,
  cena08: 5940,
  cena08B: 6660,
  cena09: 7380,
  cena09B: 8220,
  cena10: 8580,
  cena11: 9120,
  cena12: 10320,
} as const;

const fadeEnv = (f: number, dur: number, peak: number, fadeIn = 12, fadeOut = 15) =>
  interpolate(f, [0, fadeIn, Math.max(fadeIn + 1, dur - fadeOut), dur], [0, peak, peak, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

const AudioBlock: React.FC<{
  from: number;
  duration: number;
  name: string;
  peak?: number;
  fadeIn?: number;
  fadeOut?: number;
}> = ({ from, duration, name, peak = 0.56, fadeIn = 12, fadeOut = 15 }) => (
  <Sequence from={from} durationInFrames={duration}>
    <SafeAudio
      category="trilha"
      name={name}
      loop
      volume={(f) => fadeEnv(f, duration, peak, fadeIn, fadeOut)}
    />
  </Sequence>
);

const AudioSfx: React.FC<{ from: number; duration: number; name: string; volume?: number }> = ({
  from,
  duration,
  name,
  volume = 0.85,
}) => (
  <Sequence from={from} durationInFrames={duration}>
    <SafeAudio category="sfx" name={name} volume={volume} />
  </Sequence>
);

export const VideoRootV6: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B2241' }}>
      {/* 1) Abertura (0..660): Sitcom Slap-Bass & Woodblock */}
      <AudioBlock from={S.cena01} duration={SCENE_DURATIONS_V6.cena01} name="v5-sitcom" />

      {/* 2) Fevereiro Carnaval (660..1500): Surdo + Marchinha Brass + Apito */}
      <AudioBlock from={S.cena02} duration={SCENE_DURATIONS_V6.cena02} name="v5-carnaval" peak={0.58} />
      <AudioSfx from={S.cena02 + 5} duration={30} name="apito_carnaval" />

      {/* 3) Março & Abril (1500..2400): Upbeat Sitcom Groove */}
      <AudioBlock from={S.cena03} duration={SCENE_DURATIONS_V6.cena03} name="v5-sitcom" />

      {/* 4) Maio Turbo (2400..3680): 166 BPM Chase */}
      <AudioBlock from={S.cena04} duration={SCENE_DURATIONS_V6.cena04} name="v5-chase" />

      {/* 5) Junho São João, Pit-Stop & Jaquinson (3680..4520): Forró Pé-de-Serra */}
      <AudioBlock from={S.cena05} duration={SCENE_DURATIONS_V6.cena05} name="v5-forro" peak={0.58} />
      <AudioSfx from={S.cena05 + 600} duration={25} name="boing" volume={0.8} />

      {/* 5B) Pós-Jaquinson (4520..4880): Carla & Renan descem da carreta — emocional */}
      <AudioBlock
        from={S.cena05B}
        duration={SCENE_DURATIONS_V6.cena05B}
        name="v5-emocao"
        peak={0.52}
        fadeIn={14}
        fadeOut={18}
      />

      {/* 6) Seu Miguel (4880..5540): Tiptoe -> silêncio -> punchline */}
      <AudioBlock
        from={S.cena06}
        duration={365}
        name="v5-tiptoe"
        peak={0.52}
        fadeIn={10}
        fadeOut={10}
      />
      <AudioSfx from={S.cena06 + 570} duration={38} name="ba_dum_tss" volume={0.88} />

      {/* 7) Julho (5540..5940): Despedida da Geovana — emocional */}
      <AudioBlock
        from={S.cena07}
        duration={SCENE_DURATIONS_V6.cena07}
        name="v5-emocao"
        peak={0.52}
        fadeIn={14}
        fadeOut={18}
      />

      {/* 8) Agosto & Setembro (5940..7380): Sunny Bossa Nova */}
      <AudioBlock
        from={S.cena08}
        duration={SCENE_DURATIONS_V6.cena08 + SCENE_DURATIONS_V6.cena08B}
        name="v5-bossa"
        peak={0.52}
      />

      {/* 9) Outubro (7380..8220): Snappy Sitcom */}
      <AudioBlock from={S.cena09} duration={SCENE_DURATIONS_V6.cena09} name="v5-sitcom" peak={0.54} />

      {/* 9B) Outubro (8220..8580): Despedida da Goretti — emocional */}
      <AudioBlock
        from={S.cena09B}
        duration={SCENE_DURATIONS_V6.cena09B}
        name="v5-emocao"
        peak={0.52}
        fadeIn={14}
        fadeOut={18}
      />

      {/* 10..12) Novembro, Dezembro & Finale (8580..10800): Big-Band Swing com fade final */}
      <AudioBlock
        from={S.cena10}
        duration={TOTAL_DURATION_FRAMES_V6 - S.cena10}
        name="v5-festa"
        peak={0.56}
        fadeOut={180}
      />

      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena01}>
          <V6Cena01Abertura />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena02}>
          <V6Cena02Fevereiro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena03}>
          <V6Cena03MarcoAbril />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena04}>
          <V6Cena04Maio />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena05}>
          <V6Cena05Junho />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena05B}>
          <V6Cena05BDespedidaCarlaRenan />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena06}>
          <V6Cena06SeuMiguel />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena07}>
          <V6Cena07JulhoGeovana />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena08}>
          <V6Cena07Agosto />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena08B}>
          <V6Cena08Setembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena09}>
          <V6Cena09Outubro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena09B}>
          <V6Cena09BDespedidaGoretti />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena10}>
          <V6Cena10Novembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena11}>
          <V6Cena11Dezembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V6.cena12}>
          <V6Cena12Encerramento />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
