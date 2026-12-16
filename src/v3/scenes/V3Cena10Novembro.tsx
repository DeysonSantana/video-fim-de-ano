import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { getEventPhotos } from '../../data/assets';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';

export const V3Cena10Novembro: React.FC = () => {
  const frame = useCurrentFrame();
  const novPhotos = getEventPhotos('11_novembro_senac80');

  return (
    <AbsoluteFill>
      <Sequence from={15} durationInFrames={130}>
        <SafeAudio category="sfx" name="fogos" volume={0.85} />
      </Sequence>

      {/* 0..150: Starry Night Senac 80 Anos & Fórum Empresarial */}
      {frame < 150 && (
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="night"
            panSpeed={0.8}
            showCarreta
            carretaX={180}
            carretaY={585}
            carretaScale={0.68}
            carretaSparkle
            carretaLabel="CARRETA CASTRO ALVES & TAPEROÁ • 80 ANOS!"
            carretaAccent="taperoa"
          />

          <ConfettiBurst startFrame={10} durationFrames={130} count={48} originX={1480} originY={230} mode="fireworks" spread={360} seed="v3-fw1" />
          <ConfettiBurst startFrame={60} durationFrames={90} count={45} originX={960} originY={190} mode="fireworks" spread={340} seed="v3-fw2" />

          <SenacSignPlate
            eyebrow="NOVEMBRO DE 2026 • GALA"
            headlineTop="SENAC 80 ANOS"
            headlineBottom="& FÓRUM EMPRESARIAL"
            enterFrame={6}
          />
        </AbsoluteFill>
      )}

      {/* 150..360: FullScreenPhotoBeat — first 2 unique Novembro photos */}
      <Sequence from={150} durationInFrames={210}>
        <FullScreenPhotoBeat
          photos={novPhotos.slice(0, 2)}
          eyebrow="NOVEMBRO DE 2026 • RECONHECIMENTO"
          caption="Título de Cidadã Amargosense & Senac 80 Anos!"
          durationFrames={210}
        />
      </Sequence>

      {/* 360..540: TravelAlbumPolaroid — 3rd unique Novembro photo + Agente Fernanda PF */}
      <Sequence from={360} durationInFrames={180}>
        <TravelAlbumPolaroid
          photos={novPhotos.slice(2, 3)}
          eyebrow="ÁLBUM DE VIAGEM • NOVEMBRO"
          title="Orgulho da nossa equipe!"
          caption="80 anos transformando vidas"
          dateLabel="11 / 2026"
          characterId="fernanda"
          pose="laugh"
          pfBadge
          durationFrames={180}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
