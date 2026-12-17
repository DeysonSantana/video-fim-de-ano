import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { CharacterHostBeat } from '../../v3/components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../../v3/components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../../v3/components/TravelAlbumPolaroid';
import { SenacRoadBackdrop } from '../../v3/components/SenacRoadBackdrop';
import { SenacSignPlate } from '../../v3/components/SenacSignPlate';
import { FONT_FREDOKA, FONT_MONTSERRAT } from '../../utils/fonts';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena08Setembro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exposaj = buildV6Reel('SETEMBRO DE 2026', V6_MONTH_EVENTS.setembro.slice(0, 1));
  const merendeiras = buildV6Reel('SETEMBRO DE 2026', V6_MONTH_EVENTS.setembro.slice(1, 2));

  const yellowScale = spring({
    frame: Math.max(0, (frame - 540) - 6),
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

      {/* 120..370: ExpoSaj e Cozinha Show — 4 photos in order */}
      <Sequence from={120} durationInFrames={250}>
        <FullScreenPhotoBeat
          photos={exposaj.photos}
          captions={exposaj.captions}
          eyebrows={exposaj.eyebrows}
          eyebrow="SETEMBRO DE 2026 • EXPOSAJ"
          caption="Cozinha Show — talentos e sabores que encantam!"
          durationFrames={250}
        />
      </Sequence>

      {/* 370..540: Certificação das Merendeiras — 4 photos in order */}
      <Sequence from={370} durationInFrames={170}>
        <TravelAlbumPolaroid
          photos={merendeiras.photos}
          eyebrow="ÁLBUM DE VIAGEM • SETEMBRO"
          title="Capacitação das Merendeiras!"
          caption="Certificado entregue com muito orgulho"
          dateLabel="09 / 2026"
          characterId="max"
          pose="laugh"
          durationFrames={170}
        />
      </Sequence>

      {/* 540..720: Setembro Amarelo Sunset Awareness Card */}
      <Sequence from={540} durationInFrames={180}>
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
