import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { CharacterHostBeat } from '../../v3/components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../../v3/components/FullScreenPhotoBeat';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena04Maio: React.FC = () => {
  const maio = buildV6Reel('MAIO DE 2026', V6_MONTH_EVENTS.maio);

  return (
    <AbsoluteFill>
      <Sequence from={8} durationInFrames={60}>
        <SafeAudio category="sfx" name="whoosh" volume={0.8} />
      </Sequence>
      <Sequence from={130} durationInFrames={45}>
        <SafeAudio category="sfx" name="pop" volume={0.6} />
      </Sequence>

      {/* 0..130: Agente Fernanda announces Maio */}
      <Sequence from={0} durationInFrames={130}>
        <CharacterHostBeat
          characterId="fernanda"
          pose1="explain"
          pose2="wave"
          poseSwitchFrame={65}
          pfBadge
          speakerTag="🛡️ AGENTE FERNANDA • MAIO"
          headline="Maio turbo! 10 eventos e 23 registros em ordem!"
          subtext="Do Dia das Mães à Carreta Castro Alves — cada entrega do mês!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
      </Sequence>

      {/* 130..1280: All 23 May photos in chronological folder/event order */}
      <Sequence from={130} durationInFrames={1150}>
        <FullScreenPhotoBeat
          photos={maio.photos}
          captions={maio.captions}
          eyebrows={maio.eyebrows}
          eyebrow="MAIO DE 2026"
          caption="Agenda completa de Maio!"
          durationFrames={1150}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
