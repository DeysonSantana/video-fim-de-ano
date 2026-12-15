import React from 'react';
import { AbsoluteFill, Series, interpolate } from 'remotion';
import { SafeAudio } from '../components/SafeAudio';
import { Cena01AberturaV2 } from './scenes/Cena01AberturaV2';
import { Cena02FevereiroV2 } from './scenes/Cena02FevereiroV2';
import { Cena03MarcoAbrilV2 } from './scenes/Cena03MarcoAbrilV2';
import { Cena04MaioV2 } from './scenes/Cena04MaioV2';
import { Cena05JunhoV2 } from './scenes/Cena05JunhoV2';
import { Cena06SeuMiguelV2 } from './scenes/Cena06SeuMiguelV2';
import { Cena07JulhoAgostoV2 } from './scenes/Cena07JulhoAgostoV2';
import { Cena08SetembroV2 } from './scenes/Cena08SetembroV2';
import { Cena09OutubroV2 } from './scenes/Cena09OutubroV2';
import { Cena10NovembroV2 } from './scenes/Cena10NovembroV2';
import { Cena11DezembroV2 } from './scenes/Cena11DezembroV2';
import { Cena12EncerramentoV2 } from './scenes/Cena12EncerramentoV2';

export const SCENE_DURATIONS_V2 = {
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

// 660+840+720+840+840+660+720+660+780+540+660+480 = 8400 frames = 4m40s @ 30fps
export const TOTAL_DURATION_FRAMES_V2 = 8400;

export const VideoRootV2: React.FC = () => {
  // Continuous 4m45s fun evolving soundtrack with gentle ducking on emotional/punchline beats
  const alegreVolume = (frame: number) => {
    // Gentle dip during Seu Edson shout (1250..1490), Seu Miguel punchline (4300..4560),
    // Agosto reflection (4910..5290), and Goretti/Irani/Carla/Renan farewell (6180..6470)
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
    <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
      {/* Continuous 4m45s evolving soundtrack — never cuts out or restarts! */}
      <SafeAudio category="trilha" name="alegre" volume={alegreVolume} />

      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena01}>
          <Cena01AberturaV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena02}>
          <Cena02FevereiroV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena03}>
          <Cena03MarcoAbrilV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena04}>
          <Cena04MaioV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena05}>
          <Cena05JunhoV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena06}>
          <Cena06SeuMiguelV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena07}>
          <Cena07JulhoAgostoV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena08}>
          <Cena08SetembroV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena09}>
          <Cena09OutubroV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena10}>
          <Cena10NovembroV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena11}>
          <Cena11DezembroV2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS_V2.cena12}>
          <Cena12EncerramentoV2 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
