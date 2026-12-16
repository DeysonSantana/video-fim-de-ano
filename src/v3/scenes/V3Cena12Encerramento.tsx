import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { getSubEventPhotos } from '../../data/assets';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { V3Character } from '../components/V3Character';
import { FONT_MONTSERRAT } from '../../utils/fonts';

export const V3Cena12Encerramento: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const confraPhotos = getSubEventPhotos('dezembro_confraternizacao');
  // Remaining 6 unique Confraternização photos NOT shown in Cena 11!
  const finalPhotos = confraPhotos.slice(7, 13);

  const finalePop = spring({
    frame: Math.max(0, frame - 215),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <Sequence from={215} durationInFrames={160}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>
      <Sequence from={400} durationInFrames={78}>
        <SafeAudio category="sfx" name="buzina" volume={0.95} />
      </Sequence>

      {/* 0..210: TravelAlbumPolaroid with the final 6 unique Confraternização photos */}
      <Sequence from={0} durationInFrames={210}>
        <TravelAlbumPolaroid
          photos={finalPhotos}
          eyebrow="ÁLBUM DE VIAGEM • RETROSPECTIVA 2026"
          title="Memórias inesquecíveis!"
          caption="Equipe Senac 2026"
          dateLabel="12 / 2026"
          characterId="shirley"
          pose="laugh"
          durationFrames={210}
        />
      </Sequence>

      {/* 210..480: Grand Finale with Illustrated Full-Body Cast */}
      {frame >= 210 && (
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="festive"
            panSpeed={0.2}
            showCarreta
            carretaX={180}
            carretaY={605}
            carretaScale={0.62}
            carretaSparkle
            carretaLabel="CASTRO ALVES & TAPEROÁ • MISSÃO CUMPRIDA!"
            carretaAccent="taperoa"
          />

          <ConfettiBurst
            startFrame={215}
            durationFrames={260}
            count={76}
            originX={960}
            originY={300}
            spread={920}
            seed="v3-finale"
          />

          {/* Institutional Thank You Card */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 52,
              transform: `translateX(-50%) scale(${finalePop})`,
              zIndex: 35,
              width: 1460,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(11, 34, 65, 0.94)',
                border: '4px solid #F59E0B',
                borderRadius: 28,
                padding: '28px 54px',
                boxShadow: '0 24px 55px rgba(0,0,0,0.55)',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONTSERRAT,
                  fontSize: 50,
                  fontWeight: 800,
                  color: '#FBBF24',
                  lineHeight: 1.15,
                }}
              >
                “Obrigado por rodar cada quilômetro com a gente em 2026. Que venha 2027!”
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: FONT_MONTSERRAT,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#E2E8F0',
                  letterSpacing: '0.1em',
                }}
              >
                SENAC SANTO ANTÔNIO DE JESUS • RETROSPECTIVA 2026
              </div>
            </div>
          </div>

          {/* Full-Body Illustrated Cast Standing Proud */}
          <div
            style={{
              position: 'absolute',
              left: 160,
              right: 160,
              bottom: 10,
              zIndex: 32,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-around',
              transform: `scale(${finalePop})`,
            }}
          >
            <V3Character id="jefferson" pose="corpo" height={540} label="Jeferson" />
            <V3Character id="bruno" pose="corpo" height={540} label="Bruno (Castro Alves)" />
            <V3Character id="fernanda" pose="corpo" height={540} pfBadge label="Ag. Fernanda (PF)" />
            <V3Character id="shirley" pose="corpo" height={540} label="Shirlei (Taperoá)" />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
