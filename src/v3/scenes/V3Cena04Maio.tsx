import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { getSubEventPhotos } from '../../data/assets';
import { CharacterHostBeat } from '../components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';

export const V3Cena04Maio: React.FC = () => {
  const maratonaPhotos = getSubEventPhotos('maio_maratona');
  const maesPhotos = getSubEventPhotos('maio_maes');
  const mocaoPhotos = getSubEventPhotos('mocao_aplauso');

  // 7 strictly unique photos (zero overlap with Abril!)
  const maioPhotos = [
    maratonaPhotos[0],
    maesPhotos[0],
    mocaoPhotos[0],
    mocaoPhotos[1],
    mocaoPhotos[2],
    mocaoPhotos[3],
    mocaoPhotos[4],
  ].filter((p): p is string => Boolean(p));

  const maioCaptions = [
    'Maratona de Inovação — ideias que transformam!',
    'Dia das Mães — carinho em toda a unidade!',
    'Semana S — Senac & Sesc em movimento!',
    'Prêmio Melhores do Ano — troféu merecido!',
    'Circuito Sesc de Corrida — energia total!',
    'Aniversário da Cidade — presentes na comunidade!',
    'Ação do Coonexo — Sala do Empreendedor!',
  ];

  return (
    <AbsoluteFill>
      <Sequence from={8} durationInFrames={60}>
        <SafeAudio category="sfx" name="whoosh" volume={0.8} />
      </Sequence>
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
        <Sequence key={idx} from={140 + idx * 100} durationInFrames={30}>
          <SafeAudio category="sfx" name="whoosh" volume={0.55} />
        </Sequence>
      ))}

      {/* 0..140: Agente Fernanda (PF) announces Maio */}
      <Sequence from={0} durationInFrames={140}>
        <CharacterHostBeat
          characterId="fernanda"
          pose1="explain"
          pose2="wave"
          poseSwitchFrame={70}
          pfBadge
          speakerTag="🛡️ AGENTE FERNANDA • MAIO"
          headline="Maio turbo! 7 grandes entregas no mês!"
          subtext="De Maratona de Inovação ao Coonexo — cada registro sem pressa!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
      </Sequence>

      {/* 140..840: 7 Full-Screen Real Photos (100 frames = 3.3s each) */}
      <Sequence from={140} durationInFrames={700}>
        <FullScreenPhotoBeat
          photos={maioPhotos}
          eyebrow="MAIO DE 2026 • AGENDA TURBO"
          caption="Grandes entregas do mês"
          captions={maioCaptions}
          durationFrames={700}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
