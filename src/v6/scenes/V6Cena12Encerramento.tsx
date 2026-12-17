import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { TravelAlbumPolaroid } from '../../v3/components/TravelAlbumPolaroid';
import { SenacRoadBackdrop } from '../../v3/components/SenacRoadBackdrop';
import { V3Character } from '../../v3/components/V3Character';
import { FONT_MONTSERRAT } from '../../utils/fonts';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena12Encerramento: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fernanda = buildV6Reel('DEZEMBRO DE 2026', V6_MONTH_EVENTS.dezembro.slice(2, 3));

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

      {/* 0..210: Título de Cidadã Amargosense — Fernanda (last December event, 2 photos) */}
      <Sequence from={0} durationInFrames={210}>
        <TravelAlbumPolaroid
          photos={fernanda.photos}
          eyebrow="DEZEMBRO DE 2026 • HOMENAGEM"
          title="Título de Cidadã Amargosense!"
          caption="Homenagem justa à nossa Agente Fernanda"
          dateLabel="12 / 2026"
          characterId="fernanda"
          pose="laugh"
          pfBadge
          durationFrames={210}
        />
      </Sequence>

      {/* 210..480: Grand Finale */}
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
            seed="v6-finale"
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
