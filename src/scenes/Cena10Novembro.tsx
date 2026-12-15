import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { PhotoGalleryOverlay } from '../components/PhotoGalleryOverlay';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SafeAudio } from '../components/SafeAudio';
import { getEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export const Cena10Novembro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const novPhotos = getEventPhotos('11_novembro_senac80');

  // Both Carretas pass side-by-side through the illuminated SENAC 80 ANOS arch
  const archX = interpolate(frame, [0, 300], [1160, 740], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const carreta1X = interpolate(frame, [0, 260], [140, 420], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const carreta2X = interpolate(frame, [0, 260], [60, 320], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const forumScale = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 11, stiffness: 150 },
  });

  const bulbPulse = 0.65 + 0.35 * Math.sin(frame * 0.45);

  return (
    <AbsoluteFill>
      <RoadBackground speed={1.0} theme="night" />

      {/* Fireworks SFX */}
      <Sequence from={30} durationInFrames={140}>
        <SafeAudio category="sfx" name="fogos" volume={0.85} />
      </Sequence>
      <Sequence from={160} durationInFrames={130}>
        <SafeAudio category="sfx" name="fogos" volume={0.85} />
      </Sequence>

      <RoadSign
        month="NOVEMBRO"
        title="SENAC 80 ANOS & FÓRUM EMPRESARIAL"
        subtitle="Noite de gala, luzes e celebração histórica!"
        variant="milestone"
        enterFrame={4}
      />

      {/* Multiple Fireworks Bursts in the Night Sky */}
      <ConfettiBurst
        startFrame={25}
        durationFrames={95}
        count={42}
        originX={420}
        originY={210}
        mode="fireworks"
        spread={320}
        seed="fw-1"
      />
      <ConfettiBurst
        startFrame={85}
        durationFrames={95}
        count={42}
        originX={1480}
        originY={190}
        mode="fireworks"
        spread={340}
        seed="fw-2"
      />
      <ConfettiBurst
        startFrame={155}
        durationFrames={110}
        count={48}
        originX={960}
        originY={160}
        mode="fireworks"
        spread={360}
        seed="fw-3"
      />

      {/* Colossal Illuminated Pórtico "SENAC 80 ANOS" */}
      <div
        style={{
          position: 'absolute',
          left: archX,
          top: 170,
          zIndex: 15,
          pointerEvents: 'none',
        }}
      >
        <svg viewBox="0 0 740 580" style={{ width: 740, height: 580, overflow: 'visible' }}>
          {/* Pillars */}
          <rect x="40" y="130" width="46" height="450" rx="10" fill="#1D4ED8" stroke="#FACC15" strokeWidth="6" />
          <rect x="654" y="130" width="46" height="450" rx="10" fill="#1D4ED8" stroke="#FACC15" strokeWidth="6" />

          {/* Arch Beam */}
          <rect
            x="20"
            y="40"
            width="700"
            height="120"
            rx="24"
            fill="#0F172A"
            stroke="#FACC15"
            strokeWidth="7"
          />

          {/* Glowing Marquee Bulbs */}
          {Array.from({ length: 17 }).map((_, i) => (
            <circle
              key={i}
              cx={54 + i * 39.5}
              cy={54}
              r="7"
              fill={i % 2 === 0 ? '#FEF08A' : '#FB923C'}
              opacity={bulbPulse}
            />
          ))}
          {Array.from({ length: 17 }).map((_, i) => (
            <circle
              key={`b-${i}`}
              cx={54 + i * 39.5}
              cy={146}
              r="7"
              fill={i % 2 === 0 ? '#FB923C' : '#FEF08A'}
              opacity={bulbPulse}
            />
          ))}

          <text
            x="370"
            y="118"
            textAnchor="middle"
            fontFamily={FONT_BANGERS}
            fontSize="74"
            fill="#FACC15"
            letterSpacing="4"
          >
            SENAC 80 ANOS
          </text>
        </svg>
      </div>

      {/* Elegant Billboard: Fórum Empresarial */}
      <div
        style={{
          position: 'absolute',
          right: 48,
          top: 38,
          zIndex: 28,
          transform: `scale(${forumScale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 14,
        }}
      >
        <div
          style={{
            backgroundColor: '#0F172A',
            border: '5px solid #FACC15',
            borderRadius: 20,
            padding: '12px 26px',
            boxShadow: '8px 8px 0px #1E1B4B',
            color: '#FFFFFF',
          }}
        >
          <div style={{ fontFamily: FONT_BANGERS, fontSize: 34, color: '#FACC15', letterSpacing: '0.06em' }}>
            ✨ FÓRUM EMPRESARIAL 2026
          </div>
          <div style={{ fontFamily: FONT_FREDOKA, fontSize: 18, fontWeight: 600, color: '#E2E8F0' }}>
            Conexões, inovação e reconhecimento regional
          </div>
        </div>

        <PhotoGalleryOverlay
          photos={novPhotos}
          fallbackLabels={['Senac 80 Anos', 'Fórum Empresarial', 'Título Cidadã Amargosense']}
          title="Novembro • 80 Anos & Conquistas"
          startFrame={12}
          framesPerPhoto={42}
          layout="polaroid-stack"
          width={385}
          height={280}
        />
      </div>

      {/* Both Carretas side by side with Headlights ON */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        headlights
        sparkle
        speed={1.0}
        bannerText="CARRETA 2 • SENAC 80 ANOS!"
        scale={0.82}
        style={{
          position: 'absolute',
          left: carreta2X,
          top: 505,
          zIndex: 17,
        }}
      />
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        headlights
        sparkle
        speed={1.0}
        bannerText="CARRETA 1 • 80 ANOS DE HISTÓRIA!"
        scale={0.94}
        style={{
          position: 'absolute',
          left: carreta1X,
          top: 635,
          zIndex: 22,
        }}
      />
    </AbsoluteFill>
  );
};
