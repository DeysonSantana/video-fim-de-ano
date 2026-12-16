import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { getEventPhotos, getSubEventPhotos } from '../../data/assets';
import { CharacterHostBeat } from '../components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';

export const V3Cena03MarcoAbril: React.FC = () => {
  const marcoPhotos = getEventPhotos('03_marco_jornada');
  const abrilPhotos = getSubEventPhotos('abril_aniversario');
  const mocaoPhotos = getSubEventPhotos('mocao_aplauso');

  return (
    <AbsoluteFill>
      <Sequence from={12} durationInFrames={65}>
        <SafeAudio category="sfx" name="plim" volume={0.85} />
      </Sequence>
      <Sequence from={365} durationInFrames={150}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>

      {/* 0..140: Bruno Host Beat — Jornada Pedagógica SAJ <-> SSA */}
      <Sequence from={0} durationInFrames={140}>
        <CharacterHostBeat
          characterId="bruno"
          pose1="wave"
          pose2="explain"
          poseSwitchFrame={70}
          speakerTag="BRUNO • MARÇO"
          headline="Jornada Pedagógica SAJ ↔ SSA e Carreta Zero KM!"
          subtext="Partindo com a Carreta de Castro Alves novinha em folha!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
      </Sequence>

      {/* 140..360: FullScreenPhotoBeat — 3 unique Março photos */}
      <Sequence from={140} durationInFrames={220}>
        <FullScreenPhotoBeat
          photos={marcoPhotos}
          eyebrow="MARÇO DE 2026 • SAJ ↔ SSA"
          caption="Jornada Pedagógica & Senac 80 Anos na estrada"
          durationFrames={220}
        />
      </Sequence>

      {/* 360..540: FullScreenPhotoBeat — 5 unique Abril Aniversário photos */}
      <Sequence from={360} durationInFrames={180}>
        <FullScreenPhotoBeat
          photos={abrilPhotos}
          eyebrow="ABRIL DE 2026 • ANIVERSÁRIO DA UNIDADE"
          caption="Celebrando mais um ano da nossa unidade!"
          durationFrames={180}
        />
      </Sequence>

      {/* 540..720: TravelAlbumPolaroid — 2 unique Moção de Aplausos photos (indices 5..6) */}
      <Sequence from={540} durationInFrames={180}>
        <TravelAlbumPolaroid
          photos={mocaoPhotos.slice(5, 7)}
          eyebrow="ÁLBUM DE VIAGEM • ABRIL"
          title="Moção de Aplausos!"
          caption="Reconhecimento ao trabalho da equipe"
          dateLabel="04 / 2026"
          characterId="karina"
          pose="laugh"
          durationFrames={180}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
