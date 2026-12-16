import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { getSubEventPhotos } from '../../data/assets';
import { CharacterHostBeat } from '../components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { FONT_FREDOKA, FONT_MONTSERRAT } from '../../utils/fonts';

export const V3Cena08Setembro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exposajPhotos = getSubEventPhotos('setembro_exposaj');
  const merendeirasPhotos = getSubEventPhotos('setembro_merendeiras');

  const yellowScale = spring({
    frame: Math.max(0, frame - 486),
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <SafeAudio category="sfx" name="plim" volume={0.45} />

      {/* 0..120: Thaise introduces Setembro */}
      <Sequence from={0} durationInFrames={120}>
        <CharacterHostBeat
          characterId="thaise"
          pose1="wave"
          pose2="laugh"
          poseSwitchFrame={60}
          speakerTag="THAISE • SETEMBRO"
          headline="Chegou Setembro: ExpoSaj, Cozinha Show e Merendeiras!"
          subtext="Sabores incríveis, capacitação e cuidado com a vida!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
      </Sequence>

      {/* 120..330: FullScreenPhotoBeat — 6 unique ExpoSaj Cozinha Show photos */}
      <Sequence from={120} durationInFrames={210}>
        <FullScreenPhotoBeat
          photos={exposajPhotos}
          eyebrow="SETEMBRO DE 2026 • EXPOSAJ"
          caption="Cozinha Show — talentos e sabores que encantam!"
          durationFrames={210}
        />
      </Sequence>

      {/* 330..480: TravelAlbumPolaroid — 4 unique Merendeiras photos */}
      <Sequence from={330} durationInFrames={150}>
        <TravelAlbumPolaroid
          photos={merendeirasPhotos}
          eyebrow="ÁLBUM DE VIAGEM • SETEMBRO"
          title="Capacitação das Merendeiras!"
          caption="Certificado entregue com muito orgulho"
          dateLabel="09 / 2026"
          characterId="max"
          pose="laugh"
          durationFrames={150}
        />
      </Sequence>

      {/* 480..660: Setembro Amarelo Sunset Awareness Card */}
      <Sequence from={480} durationInFrames={180}>
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="sunset"
            panSpeed={0.35}
            showCarreta
            carretaX={180}
            carretaY={605}
            carretaScale={0.6}
            carretaLabel="SETEMBRO AMARELO • A VIDA VALE MUITO"
            carretaAccent="taperoa"
          />

          <SenacSignPlate
            eyebrow="SETEMBRO AMARELO • 2026"
            headlineTop="VALORIZAÇÃO DA VIDA 🌻"
            enterFrame={4}
          />

          <div
            style={{
              position: 'absolute',
              right: 72,
              top: 300,
              transform: `scale(${yellowScale})`,
              backgroundColor: '#FEF08A',
              border: '6px solid #0B2241',
              borderRadius: 28,
              padding: '28px 44px',
              maxWidth: 820,
              boxShadow: '0 22px 46px rgba(11,34,65,0.45)',
            }}
          >
            <div style={{ fontFamily: FONT_MONTSERRAT, fontSize: 44, fontWeight: 800, color: '#0B2241', lineHeight: 1.1 }}>
              Empatia, escuta e acolhimento!
            </div>
            <div style={{ fontFamily: FONT_FREDOKA, fontSize: 28, fontWeight: 600, color: '#78350F', marginTop: 10 }}>
              Cada colega importa — seguimos juntos na estrada da vida.
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
