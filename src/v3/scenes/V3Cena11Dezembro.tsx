import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { getSubEventPhotos } from '../../data/assets';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';
import { CharacterHostBeat } from '../components/CharacterHostBeat';

// ZERO spoiler of Chá de Fralda de Jeferson!
export const V3Cena11Dezembro: React.FC = () => {
  const devPhotos = getSubEventPhotos('dezembro_formatura_dev');
  const confraPhotos = getSubEventPhotos('dezembro_confraternizacao');

  return (
    <AbsoluteFill>
      <Sequence from={10} durationInFrames={55}>
        <SafeAudio category="sfx" name="plim" volume={0.75} />
      </Sequence>
      <Sequence from={245} durationInFrames={50}>
        <SafeAudio category="sfx" name="whoosh" volume={0.7} />
      </Sequence>

      {/* 0..160: FullScreenPhotoBeat — first 6 unique Formatura Dev & Adm photos */}
      <Sequence from={0} durationInFrames={160}>
        <FullScreenPhotoBeat
          photos={devPhotos.slice(0, 6)}
          eyebrow="DEZEMBRO DE 2026 • FORMATURA DEV & ADM"
          caption="Turma de Desenvolvimento de Sistemas e Administração!"
          durationFrames={160}
        />
      </Sequence>

      {/* 160..240: TravelAlbumPolaroid — remaining 3 unique Formatura Dev photos */}
      <Sequence from={160} durationInFrames={80}>
        <TravelAlbumPolaroid
          photos={devPhotos.slice(6, 9)}
          eyebrow="ÁLBUM DE VIAGEM • FORMATURA"
          title="Futuros profissionais!"
          caption="Formatura Dev & Administração"
          dateLabel="12 / 2026"
          characterId="bruno"
          pose="laugh"
          durationFrames={80}
        />
      </Sequence>

      {/* 240..360: Agente Fernanda (PF) announces Diretoras, Natal Solidário, Café Com Elas & Valença */}
      <Sequence from={240} durationInFrames={120}>
        <CharacterHostBeat
          characterId="fernanda"
          pose1="explain"
          pose2="wave"
          poseSwitchFrame={60}
          pfBadge
          theme="festive"
          speakerTag="🛡️ AGENTE FERNANDA • DEZEMBRO"
          headline="Visita das Diretoras, Natal Solidário, Café Com Elas e Valença!"
          subtext="Reta final emocionante de 2026 com nossa grande confraternização!"
          carretaLabel="CARRETA TAPEROÁ • SHIRLEI"
          carretaAccent="taperoa"
        />
      </Sequence>

      {/* 360..660: FullScreenPhotoBeat — first 7 unique Confraternização 2026 photos */}
      <Sequence from={360} durationInFrames={300}>
        <FullScreenPhotoBeat
          photos={confraPhotos.slice(0, 7)}
          eyebrow="DEZEMBRO DE 2026 • CONFRATERNIZAÇÃO"
          caption="Celebrando juntos cada conquista do ano!"
          durationFrames={300}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
