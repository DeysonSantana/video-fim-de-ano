import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { CharacterHostBeat } from '../../v3/components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../../v3/components/FullScreenPhotoBeat';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena03MarcoAbril: React.FC = () => {
  const marco = buildV6Reel('MARÇO DE 2026', V6_MONTH_EVENTS.marco);
  const abril = buildV6Reel('ABRIL DE 2026', V6_MONTH_EVENTS.abril);

  return (
    <AbsoluteFill>
      <Sequence from={12} durationInFrames={65}>
        <SafeAudio category="sfx" name="plim" volume={0.85} />
      </Sequence>
      <Sequence from={690} durationInFrames={150}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>

      {/* 0..140: Bruno Host Beat */}
      <Sequence from={0} durationInFrames={140}>
        <CharacterHostBeat
          characterId="bruno"
          pose1="wave"
          pose2="explain"
          poseSwitchFrame={70}
          speakerTag="BRUNO • MARÇO E ABRIL"
          headline="Jornada Pedagógica, Carreta Taperoá e Aniversário da Unidade!"
          subtext="13 registros de Março e Abril na ordem cronológica das pastas!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
      </Sequence>

      {/* 140..520: Março (Jornada Pedagógica, Visita de Jaquison Beu, Carreta Taperoá) */}
      <Sequence from={140} durationInFrames={380}>
        <FullScreenPhotoBeat
          photos={marco.photos}
          captions={marco.captions}
          eyebrows={marco.eyebrows}
          eyebrow="MARÇO DE 2026"
          caption="Jornada Pedagógica, Visita de Jaquison Beu e Carreta Taperoá!"
          durationFrames={380}
        />
      </Sequence>

      {/* 520..900: Abril (Aniversário da Unidade, EJA SENAC) */}
      <Sequence from={520} durationInFrames={380}>
        <FullScreenPhotoBeat
          photos={abril.photos}
          captions={abril.captions}
          eyebrows={abril.eyebrows}
          eyebrow="ABRIL DE 2026"
          caption="Aniversário da Unidade e EJA SENAC!"
          durationFrames={380}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
