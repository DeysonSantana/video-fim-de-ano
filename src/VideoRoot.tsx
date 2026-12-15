import React from 'react';
import { AbsoluteFill, Sequence, Series, interpolate } from 'remotion';
import { SafeAudio } from './components/SafeAudio';
import { Cena01Abertura } from './scenes/Cena01Abertura';
import { Cena02Fevereiro } from './scenes/Cena02Fevereiro';
import { Cena03MarcoAbril } from './scenes/Cena03MarcoAbril';
import { Cena04Maio } from './scenes/Cena04Maio';
import { Cena05Junho } from './scenes/Cena05Junho';
import { Cena06SeuMiguel } from './scenes/Cena06SeuMiguel';
import { Cena07JulhoAgosto } from './scenes/Cena07JulhoAgosto';
import { Cena08Setembro } from './scenes/Cena08Setembro';
import { Cena09Outubro } from './scenes/Cena09Outubro';
import { Cena10Novembro } from './scenes/Cena10Novembro';
import { Cena11Dezembro } from './scenes/Cena11Dezembro';
import { Cena12Encerramento } from './scenes/Cena12Encerramento';

export const SCENE_DURATIONS = {
  cena01: 360,
  cena02: 540,
  cena03: 450,
  cena04: 450,
  cena05: 450,
  cena06: 450,
  cena07: 450,
  cena08: 300,
  cena09: 450,
  cena10: 300,
  cena11: 450,
  cena12: 300,
} as const;

export const TOTAL_DURATION_FRAMES = 4950;

export const VideoRoot: React.FC = () => {
  // Emotional soft soundtrack windows:
  // - Agosto (within Cena07: starts at 2700 + 215 = 2915..3150)
  // - Despedida de Goretti (within Cena09: starts at 3450 + 145 = 3595..3745)
  const alegreVolume = (frame: number) => {
    const inAug = frame >= 2905 && frame <= 3155;
    const inGoretti = frame >= 3585 && frame <= 3755;
    if (inAug || inGoretti) {
      return 0.08;
    }
    if (frame > 4860) {
      return interpolate(frame, [4860, 4950], [0.35, 0.05], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.35;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
      {/* Main Upbeat Soundtrack across entire timeline */}
      <SafeAudio category="trilha" name="alegre" loop volume={alegreVolume} />

      {/* Soft Emotional Soundtrack for Agosto & Despedida de Goretti */}
      <Sequence from={2905} durationInFrames={250}>
        <SafeAudio
          category="trilha"
          name="suave"
          volume={(f) =>
            interpolate(f, [0, 20, 225, 250], [0, 0.45, 0.45, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>
      <Sequence from={3585} durationInFrames={170}>
        <SafeAudio
          category="trilha"
          name="suave"
          volume={(f) =>
            interpolate(f, [0, 20, 145, 170], [0, 0.48, 0.48, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena01}>
          <Cena01Abertura />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena02}>
          <Cena02Fevereiro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena03}>
          <Cena03MarcoAbril />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena04}>
          <Cena04Maio />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena05}>
          <Cena05Junho />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena06}>
          <Cena06SeuMiguel />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena07}>
          <Cena07JulhoAgosto />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena08}>
          <Cena08Setembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena09}>
          <Cena09Outubro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena10}>
          <Cena10Novembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena11}>
          <Cena11Dezembro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cena12}>
          <Cena12Encerramento />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
