import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { SenacRoadBackdrop } from '../../v3/components/SenacRoadBackdrop';
import { SenacSignPlate } from '../../v3/components/SenacSignPlate';
import { FullScreenPhotoBeat } from '../../v3/components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../../v3/components/TravelAlbumPolaroid';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena10Novembro: React.FC = () => {
  const frame = useCurrentFrame();
  const novembro = buildV6Reel('NOVEMBRO DE 2026', V6_MONTH_EVENTS.novembro);

  return (
    <AbsoluteFill>
      <Sequence from={15} durationInFrames={130}>
        <SafeAudio category="sfx" name="fogos" volume={0.85} />
      </Sequence>

      {/* 0..150: Starry Night Senac 80 Anos & Convênio Valença */}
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
          <ConfettiBurst startFrame={10} durationFrames={130} count={48} originX={1480} originY={230} mode="fireworks" spread={360} seed="v6-fw1" />
          <ConfettiBurst startFrame={60} durationFrames={90} count={45} originX={960} originY={190} mode="fireworks" spread={340} seed="v6-fw2" />
          <SenacSignPlate
            eyebrow="NOVEMBRO DE 2026 • GALA"
            headlineTop="SENAC 80 ANOS"
            headlineBottom="& CONVÊNIO VALENÇA"
            enterFrame={6}
          />
        </AbsoluteFill>
      )}

      {/* 150..360: First 2 November photos (Senac 80 Anos + Valença 1) */}
      <Sequence from={150} durationInFrames={210}>
        <FullScreenPhotoBeat
          photos={novembro.photos.slice(0, 2)}
          captions={novembro.captions.slice(0, 2)}
          eyebrows={novembro.eyebrows.slice(0, 2)}
          eyebrow="NOVEMBRO DE 2026"
          caption="Senac 80 Anos e Convênio Valença!"
          durationFrames={210}
        />
      </Sequence>

      {/* 360..540: 3rd November photo (Valença 2) */}
      <Sequence from={360} durationInFrames={180}>
        <TravelAlbumPolaroid
          photos={novembro.photos.slice(2, 3)}
          eyebrow="ÁLBUM DE VIAGEM • NOVEMBRO"
          title="Convênio Valença!"
          caption="Entrega de certificados"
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
