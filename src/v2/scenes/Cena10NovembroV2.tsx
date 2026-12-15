import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { SafeAudio } from '../../components/SafeAudio';
import { RoadSignV2 } from '../components/RoadSignV2';
import { HeroPhotoStage } from '../components/HeroPhotoStage';
import { getEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export const Cena10NovembroV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const novPhotos = getEventPhotos('11_novembro_senac80');

  const archX = interpolate(frame, [0, 540], [1340, 880], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const forumScale = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 12, stiffness: 135 },
  });

  const bulbPulse = 0.65 + 0.35 * Math.sin(frame * 0.4);

  return (
    <AbsoluteFill>
      <RoadBackground speed={0.7} theme="night" />

      <Sequence from={30} durationInFrames={160}>
        <SafeAudio category="sfx" name="fogos" volume={0.85} />
      </Sequence>
      <Sequence from={250} durationInFrames={160}>
        <SafeAudio category="sfx" name="fogos" volume={0.85} />
      </Sequence>

      <RoadSignV2
        month="NOVEMBRO"
        title="SENAC 80 ANOS & FÓRUM EMPRESARIAL"
        subtitle="Noite de gala, fogos e reconhecimento histórico!"
        variant="milestone"
        enterFrame={4}
      />

      {/* Fireworks */}
      <ConfettiBurst startFrame={25} durationFrames={115} count={45} originX={340} originY={230} mode="fireworks" spread={320} seed="fw-v2-1" />
      <ConfettiBurst startFrame={140} durationFrames={115} count={45} originX={1580} originY={220} mode="fireworks" spread={340} seed="fw-v2-2" />
      <ConfettiBurst startFrame={270} durationFrames={130} count={52} originX={960} originY={180} mode="fireworks" spread={380} seed="fw-v2-3" />

      {/* Fórum Empresarial Badge Top-Right */}
      <div
        style={{
          position: 'absolute',
          right: 48,
          top: 22,
          zIndex: 35,
          transform: `scale(${forumScale})`,
          backgroundColor: '#0F172A',
          border: '6px solid #FACC15',
          borderRadius: 22,
          padding: '12px 30px',
          boxShadow: '9px 9px 0px #1E1B4B',
          color: '#FFFFFF',
        }}
      >
        <div style={{ fontFamily: FONT_BANGERS, fontSize: 40, color: '#FACC15', letterSpacing: '0.06em', lineHeight: 1 }}>
          ✨ FÓRUM EMPRESARIAL 2026
        </div>
        <div style={{ fontFamily: FONT_FREDOKA, fontSize: 22, fontWeight: 700, color: '#E2E8F0', marginTop: 4 }}>
          SENAC 80 ANOS • Conquistas da nossa unidade!
        </div>
      </div>

      {/* Illuminated Archway in Background */}
      <div style={{ position: 'absolute', left: archX, top: 380, zIndex: 14, pointerEvents: 'none', opacity: 0.9 }}>
        <svg viewBox="0 0 640 480" style={{ width: 640, height: 480, overflow: 'visible' }}>
          <rect x="40" y="110" width="38" height="360" rx="8" fill="#1D4ED8" stroke="#FACC15" strokeWidth="5" />
          <rect x="562" y="110" width="38" height="360" rx="8" fill="#1D4ED8" stroke="#FACC15" strokeWidth="5" />
          <rect x="20" y="30" width="600" height="100" rx="22" fill="#0F172A" stroke="#FACC15" strokeWidth="6" />
          {Array.from({ length: 15 }).map((_, i) => (
            <circle key={i} cx={52 + i * 38} cy={44} r="6" fill={i % 2 === 0 ? '#FEF08A' : '#FB923C'} opacity={bulbPulse} />
          ))}
          <text x="320" y="96" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="62" fill="#FACC15" letterSpacing="4">
            SENAC 80 ANOS
          </text>
        </svg>
      </div>

      {/* GIANT Hero Photo Stage (3 unique Novembro photos, no repeats!) */}
      <HeroPhotoStage
        photos={novPhotos}
        fallbackLabels={['Senac 80 Anos', 'Título Cidadã Amargosense']}
        title="NOVEMBRO • SENAC 80 ANOS & CONQUISTAS"
        subtitle="3 registros únicos do mês"
        mode="single"
        startFrame={10}
        durationFrames={520}
        loop={false}
        width={1120}
        height={575}
        accentColor="#FACC15"
        style={{
          position: 'absolute',
          left: '50%',
          top: 170,
          transform: 'translateX(-50%)',
          zIndex: 25,
        }}
      />

      {/* Compact Illuminated Carretas below */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        headlights
        sparkle
        speed={0.7}
        routeBadge="CARRETA TAPEROÁ"
        bannerText="CARRETA TAPEROÁ • SHIRLEI!"
        scale={0.54}
        style={{ position: 'absolute', left: 50, top: 775, zIndex: 18, transformOrigin: 'left top' }}
      />
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        headlights
        sparkle
        speed={0.7}
        routeBadge="CARRETA CASTRO ALVES"
        bannerText="CARRETA CASTRO ALVES • BRUNO!"
        scale={0.6}
        style={{ position: 'absolute', left: 480, top: 800, zIndex: 20, transformOrigin: 'left top' }}
      />
    </AbsoluteFill>
  );
};
