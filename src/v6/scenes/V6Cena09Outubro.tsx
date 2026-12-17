import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { CharacterHostBeat } from '../../v3/components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../../v3/components/FullScreenPhotoBeat';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena09Outubro: React.FC = () => {
  const outubro = buildV6Reel('OUTUBRO DE 2026', V6_MONTH_EVENTS.outubro);

  return (
    <AbsoluteFill>
      <Sequence from={8} durationInFrames={50}>
        <SafeAudio category="sfx" name="plim" volume={0.8} />
      </Sequence>
      <Sequence from={120} durationInFrames={45}>
        <SafeAudio category="sfx" name="whoosh" volume={0.7} />
      </Sequence>

      {/* 0..120: Agente Fernanda announces Outubro */}
      <Sequence from={0} durationInFrames={120}>
        <CharacterHostBeat
          characterId="fernanda"
          pose1="explain"
          pose2="wave"
          poseSwitchFrame={60}
          pfBadge
          speakerTag="🛡️ AGENTE FERNANDA • OUTUBRO"
          headline="Outubro: Cuidado, Zenaide, Mostra SENAC e Equipe 80 Anos!"
          subtext="9 registros em ordem cronológica, do cuidado à celebração!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
      </Sequence>

      {/* 120..840: All 9 October photos in chronological folder/event order */}
      <Sequence from={120} durationInFrames={720}>
        <FullScreenPhotoBeat
          photos={outubro.photos}
          captions={outubro.captions}
          eyebrows={outubro.eyebrows}
          eyebrow="OUTUBRO DE 2026"
          caption="Registros de Outubro!"
          durationFrames={720}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
