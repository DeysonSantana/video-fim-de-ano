import React from 'react';
import { AbsoluteFill, Series, interpolate } from 'remotion';
import { SafeAudio } from '../components/SafeAudio';
import { V3Cena01Abertura } from './scenes/V3Cena01Abertura';
import { V3Cena02Fevereiro } from './scenes/V3Cena02Fevereiro';
import { V3Cena03MarcoAbril } from './scenes/V3Cena03MarcoAbril';
import { V3Cena04Maio } from './scenes/V3Cena04Maio';
import { V3Cena05Junho } from './scenes/V3Cena05Junho';
import { V3Cena06SeuMiguel } from './scenes/V3Cena06SeuMiguel';
import { V3Cena07JulhoAgosto } from './scenes/V3Cena07JulhoAgosto';
import { V3Cena08Setembro } from './scenes/V3Cena08Setembro';
import { V3Cena09Outubro } from './scenes/V3Cena09Outubro';
import { V3Cena10Novembro } from './scenes/V3Cena10Novembro';
import { V3Cena11Dezembro } from './scenes/V3Cena11Dezembro';
import { V3Cena12Encerramento } from './scenes/V3Cena12Encerramento';

export const SCENE_DURATIONS_V3 = {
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

export const TOTAL_DURATION_FRAMES_V3 = 8400;

export const VideoRootV3: React.FC = () => {
  const alegreVolume = (frame: number) => {
    const inPunchline =
      (frame >= 1250 && frame <= 1490) || (frame >= 4300 && frame <= 4560);
    const inWarmMoment =
      (frame >= 4910 && frame <= 5290) || (frame >= 6180 && frame <= 6470);

    if (frame > 8300) {
      return interpolate(frame, [8300, 8400], [0.38, 0.05], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    if (inPunchline) return 0.24;
    if (inWarmMoment) return 0.28;
    return 0.38;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B2241' }}>
      <SafeAudio category="trilha" name="alegre" volume={alegreVolume} />

      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena01}>
          <V3Cena01Abertura />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena02}>
          <V3Cena02Fevereiro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena03}>
          <V3Cena03MarcoAbril />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena04}>
          <V3Cena04Maio />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena05}>
          <V3Cena05Junho />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena06}>
          <V3Cena06SeuMiguel />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena07}>
          <V3Cena07JulhoAgosto />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena08}>
          <V3Cena08Setembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena09}>
          <V3Cena09Outubro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena10}>
          <V3Cena10Novembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena11}>
          <V3Cena11Dezembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V3.cena12}>
          <V3Cena12Encerramento />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
