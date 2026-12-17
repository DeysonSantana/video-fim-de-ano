import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { FullScreenPhotoBeat } from '../../v3/components/FullScreenPhotoBeat';
import { CharacterHostBeat } from '../../v3/components/CharacterHostBeat';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena11Dezembro: React.FC = () => {
  const formatura = buildV6Reel('DEZEMBRO DE 2026', V6_MONTH_EVENTS.dezembro.slice(0, 1));
  const confra = buildV6Reel('DEZEMBRO DE 2026', V6_MONTH_EVENTS.dezembro.slice(1, 2));

  return (
    <AbsoluteFill>
      <Sequence from={10} durationInFrames={55}>
        <SafeAudio category="sfx" name="plim" volume={0.75} />
      </Sequence>
      <Sequence from={540} durationInFrames={55}>
        <SafeAudio category="sfx" name="whoosh" volume={0.7} />
      </Sequence>

      {/* 0..120: Agente Fernanda announces December */}
      <Sequence from={0} durationInFrames={120}>
        <CharacterHostBeat
          characterId="fernanda"
          pose1="explain"
          pose2="wave"
          poseSwitchFrame={60}
          pfBadge
          theme="festive"
          speakerTag="🛡️ AGENTE FERNANDA • DEZEMBRO"
          headline="Formatura 2026 e Confraternização SENAC SAJ!"
          subtext="Fechando o ano com conquistas, celebração e muito orgulho!"
          carretaLabel="CARRETA TAPEROÁ • SHIRLEI"
          carretaAccent="taperoa"
        />
      </Sequence>

      {/* 120..540: Formatura 2026 — 8 photos in order */}
      <Sequence from={120} durationInFrames={420}>
        <FullScreenPhotoBeat
          photos={formatura.photos}
          captions={formatura.captions}
          eyebrows={formatura.eyebrows}
          eyebrow="DEZEMBRO DE 2026 • FORMATURA 2026"
          caption="Turmas de Administração e Desenvolvimento de Sistemas!"
          durationFrames={420}
        />
      </Sequence>

      {/* 540..1200: Confraternização SENAC SAJ — 13 photos in order */}
      <Sequence from={540} durationInFrames={660}>
        <FullScreenPhotoBeat
          photos={confra.photos}
          captions={confra.captions}
          eyebrows={confra.eyebrows}
          eyebrow="DEZEMBRO DE 2026 • CONFRATERNIZAÇÃO"
          caption="Celebrando juntos cada conquista do ano!"
          durationFrames={660}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
