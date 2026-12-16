import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { getEventPhotos } from '../../data/assets';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';
import { CharacterHostBeat } from '../components/CharacterHostBeat';
import { V3Character } from '../components/V3Character';

const PASSENGERS = [
  { id: 'thaise', label: 'Thaise' },
  { id: 'laize', label: 'Laíze' },
  { id: 'max', label: 'Max' },
  { id: 'alessandra', label: 'Alessandra' },
  { id: 'karina', label: 'Karina' },
  { id: 'edson', label: 'Seu Edson' },
];

export const V3Cena02Fevereiro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const carnivalPhotos = getEventPhotos('02_fevereiro_carnaval');

  return (
    <AbsoluteFill>
      <Sequence from={445} durationInFrames={65}>
        <SafeAudio category="sfx" name="freio" volume={0.85} />
      </Sequence>
      <Sequence from={625} durationInFrames={130}>
        <SafeAudio category="sfx" name="fanfarra" volume={0.9} />
      </Sequence>
      <Sequence from={645} durationInFrames={160}>
        <SafeAudio category="sfx" name="aplausos" volume={0.8} />
      </Sequence>
      <Sequence from={655} durationInFrames={160}>
        <SafeAudio category="falas" name="seu_edson" volume={1} />
      </Sequence>

      {/* 0..280: FullScreenPhotoBeat — first 7 unique Carnival photos */}
      <Sequence from={0} durationInFrames={280}>
        <FullScreenPhotoBeat
          photos={carnivalPhotos.slice(0, 7)}
          eyebrow="FEVEREIRO DE 2026 • ALMOÇO DE CARNAVAL"
          caption="Folia e alegria antes de pegar a estrada!"
          durationFrames={280}
        />
      </Sequence>

      {/* 280..440: TravelAlbumPolaroid — remaining 7 unique Carnival photos */}
      <Sequence from={280} durationInFrames={160}>
        <TravelAlbumPolaroid
          photos={carnivalPhotos.slice(7, 14)}
          eyebrow="ÁLBUM DE VIAGEM • FEVEREIRO"
          title="Olha a folia aí!"
          caption="Almoço de Carnaval da Equipe"
          dateLabel="02 / 2026"
          characterId="bruno"
          pose="laugh"
          durationFrames={160}
        />
      </Sequence>

      {/* 440..620: Full-body cartoon lineup of Novos Passageiros */}
      {frame >= 440 && frame < 620 && (
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="day"
            panSpeed={0}
            showCarreta
            carretaX={120}
            carretaY={635}
            carretaScale={0.56}
            carretaLabel="PONTO: NOVOS PASSAGEIROS"
            carretaAccent="castro-alves"
          />

          <SenacSignPlate
            eyebrow="FEVEREIRO • NOVOS PASSAGEIROS"
            headlineTop="BEM-VINDOS A BORDO!"
            enterFrame={444}
          />

          <div
            style={{
              position: 'absolute',
              left: 360,
              right: 48,
              bottom: 18,
              zIndex: 28,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-around',
            }}
          >
            {PASSENGERS.map((p, idx) => {
              const pStart = 450 + idx * 18;
              if (frame < pStart) return <div key={p.id} style={{ width: 180 }} />;
              const pop = spring({
                frame: frame - pStart,
                fps,
                config: { damping: 12, stiffness: 140 },
              });
              return (
                <div key={p.id} style={{ transform: `scale(${pop})` }}>
                  <V3Character id={p.id} pose="corpo" height={450} label={p.label} />
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* 620..840: Spotlight CharacterHostBeat on Seu Edson! */}
      <Sequence from={620} durationInFrames={220}>
        <CharacterHostBeat
          characterId="edson"
          pose1="wave"
          pose2="laugh"
          poseSwitchFrame={100}
          speakerTag="⭐ SEU EDSON • PATRIMÔNIO OFICIAL!"
          headline="Agora eu sou Efetivado!"
          subtext="Palmas e chuva de confete para o nosso querido Seu Edson!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
        <ConfettiBurst
          startFrame={10}
          durationFrames={200}
          count={72}
          originX={960}
          originY={250}
          spread={850}
          seed="v3-edson"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
