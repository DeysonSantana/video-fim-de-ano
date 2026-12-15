import React from 'react';
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { FernandaRunner } from '../../components/FernandaRunner';
import { SafePhoto } from '../../components/SafePhoto';
import { SafeAudio } from '../../components/SafeAudio';
import { RoadSignV2 } from '../components/RoadSignV2';
import { getSubEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

interface MaioEventItem {
  title: string;
  tag: string;
  icon: 'bulb' | 'heart' | 'star' | 'trophy' | 'shoe' | 'city' | 'shop';
  accent: string;
  photos: string[];
}

const EventIcon: React.FC<{ icon: MaioEventItem['icon']; frame: number }> = ({ icon, frame }) => {
  const pulse = 1 + Math.sin(frame * 0.35) * 0.1;
  if (icon === 'bulb') {
    return (
      <svg viewBox="0 0 64 64" className="w-16 h-16" style={{ transform: `scale(${pulse})` }}>
        <circle cx="32" cy="24" r="16" fill="#FDE047" stroke="#1E1B4B" strokeWidth="4" />
        <rect x="24" y="40" width="16" height="12" rx="4" fill="#94A3B8" stroke="#1E1B4B" strokeWidth="3.5" />
      </svg>
    );
  }
  if (icon === 'heart') {
    return (
      <svg viewBox="0 0 64 64" className="w-16 h-16" style={{ transform: `scale(${pulse})` }}>
        <path
          d="M32 54 C10 38 6 18 20 12 C27 9 32 15 32 20 C32 15 37 9 44 12 C58 18 54 38 32 54 Z"
          fill="#EC4899"
          stroke="#1E1B4B"
          strokeWidth="4"
        />
      </svg>
    );
  }
  if (icon === 'trophy') {
    const bounce = Math.abs(Math.sin(frame * 0.3)) * -6;
    return (
      <svg viewBox="0 0 64 64" className="w-16 h-16" style={{ transform: `translateY(${bounce}px)` }}>
        <path d="M16 12 H48 V28 C48 40 38 44 32 44 C26 44 16 40 16 28 Z" fill="#FACC15" stroke="#1E1B4B" strokeWidth="4" />
        <rect x="27" y="44" width="10" height="10" fill="#EAB308" stroke="#1E1B4B" strokeWidth="3.5" />
        <rect x="19" y="52" width="26" height="7" rx="3" fill="#1E1B4B" />
      </svg>
    );
  }
  if (icon === 'shoe') {
    return (
      <svg viewBox="0 0 64 64" className="w-16 h-16" style={{ transform: `rotate(${Math.sin(frame * 0.45) * 8}deg)` }}>
        <path d="M8 42 L18 22 L30 26 L44 34 L56 36 C58 42 54 48 46 48 L10 48 Z" fill="#22C55E" stroke="#1E1B4B" strokeWidth="4" />
        <rect x="8" y="45" width="48" height="6" rx="3" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="3" />
      </svg>
    );
  }
  if (icon === 'city') {
    return (
      <svg viewBox="0 0 64 64" className="w-16 h-16">
        <rect x="10" y="24" width="14" height="30" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="3.5" />
        <rect x="26" y="14" width="16" height="40" fill="#F97316" stroke="#1E1B4B" strokeWidth="3.5" />
        <rect x="44" y="28" width="12" height="26" fill="#A855F7" stroke="#1E1B4B" strokeWidth="3.5" />
      </svg>
    );
  }
  if (icon === 'shop') {
    return (
      <svg viewBox="0 0 64 64" className="w-16 h-16">
        <rect x="12" y="26" width="40" height="28" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="3.5" />
        <polygon points="8,26 14,12 50,12 56,26" fill="#2563EB" stroke="#1E1B4B" strokeWidth="3.5" />
        <rect x="26" y="36" width="12" height="18" fill="#F97316" stroke="#1E1B4B" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16" style={{ transform: `scale(${pulse})` }}>
      <polygon points="32,8 39,24 56,26 43,38 47,55 32,46 17,55 21,38 8,26 25,24" fill="#FACC15" stroke="#1E1B4B" strokeWidth="4" />
    </svg>
  );
};

export const Cena04MaioV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const maratonaPhotos = getSubEventPhotos('maio_maratona');
  const maesPhotos = getSubEventPhotos('maio_maes');
  const mocaoPhotos = getSubEventPhotos('mocao_aplauso');

  // Strictly unique photo per billboard (never repeating across the 7 Maio beats or Abril!)
  const events: MaioEventItem[] = [
    {
      title: 'Maratona de Inovação',
      tag: 'IDEIAS BRILHANTES',
      icon: 'bulb',
      accent: '#FACC15',
      photos: maratonaPhotos.slice(0, 1),
    },
    {
      title: 'Dia das Mães',
      tag: 'CARINHO NA UNIDADE',
      icon: 'heart',
      accent: '#EC4899',
      photos: maesPhotos.slice(0, 1),
    },
    {
      title: 'Semana S',
      tag: 'SENAC & SESC EM AÇÃO',
      icon: 'star',
      accent: '#2563EB',
      photos: mocaoPhotos.slice(0, 1),
    },
    {
      title: 'Prêmio Melhores do Ano',
      tag: 'TROFÉU NO TOPO!',
      icon: 'trophy',
      accent: '#F59E0B',
      photos: mocaoPhotos.slice(1, 2),
    },
    {
      title: 'Circuito Sesc de Corrida',
      tag: 'PÉ NO ASFALTO!',
      icon: 'shoe',
      accent: '#16A34A',
      photos: mocaoPhotos.slice(2, 3),
    },
    {
      title: 'Aniversário da Cidade',
      tag: 'PRESENÇA NA COMUNIDADE',
      icon: 'city',
      accent: '#0284C7',
      photos: mocaoPhotos.slice(3, 4),
    },
    {
      title: 'Ação do Coonexo',
      tag: 'SALA DO EMPREENDEDOR',
      icon: 'shop',
      accent: '#7C3AED',
      photos: mocaoPhotos.slice(4, 5),
    },
  ];

  // Slower comfortable pacing: 118 frames (~3.9 seconds) per event across 840 frames!
  const slotDuration = 118;
  const currentIdx = Math.min(events.length - 1, Math.floor(Math.max(0, frame - 10) / slotDuration));
  const slotLocal = Math.max(0, (frame - 10) % slotDuration);
  const currentEvent = events[currentIdx];
  const eventPhoto = currentEvent.photos.length > 0 ? currentEvent.photos[0] : null;

  const needleDeg =
    interpolate(frame, [0, 50], [-110, 74], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) +
    Math.sin(frame * 0.55) * 4;

  const billboardPop = spring({
    frame: slotLocal,
    fps,
    config: { damping: 12, stiffness: 135 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground speed={1.25} theme="day" showSpeedLines />

      {events.map((_, idx) => (
        <Sequence key={idx} from={10 + idx * slotDuration} durationInFrames={35}>
          <SafeAudio category="sfx" name="whoosh" volume={0.6} />
        </Sequence>
      ))}

      <RoadSignV2
        month="MAIO"
        title="MÊS TURBO! 7 GRANDES ENTREGAS!"
        subtitle="Um mês inteiro de ação com tempo pra curtir cada foto"
        variant="warning"
        enterFrame={2}
      />

      {/* Speedometer HUD */}
      <div
        style={{
          position: 'absolute',
          top: 22,
          right: 44,
          zIndex: 35,
          backgroundColor: '#0F172A',
          border: '5px solid #1E1B4B',
          outline: '4px solid #FACC15',
          borderRadius: 24,
          padding: '10px 20px',
          boxShadow: '7px 7px 0px #1E1B4B',
        }}
      >
        <svg viewBox="0 0 180 115" style={{ width: 175, height: 112 }}>
          <path d="M20 95 A70 70 0 0 1 160 95" fill="none" stroke="#334155" strokeWidth="18" strokeLinecap="round" />
          <path d="M20 95 A70 70 0 0 1 118 32" fill="none" stroke="#22C55E" strokeWidth="18" strokeLinecap="round" />
          <path d="M118 32 A70 70 0 0 1 160 95" fill="none" stroke="#EF4444" strokeWidth="18" strokeLinecap="round" />
          <g transform={`translate(90, 92) rotate(${needleDeg})`}>
            <polygon points="-5,0 0,-64 5,0" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle r="10" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
          <text x="90" y="112" textAnchor="middle" fill="#EF4444" fontFamily={FONT_BANGERS} fontSize="24">
            MAIO TURBO!
          </text>
        </svg>
      </div>

      {/* GIANT Centered Event Photo Billboard */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 168,
          transform: `translateX(-50%) scale(${0.92 + billboardPop * 0.08})`,
          zIndex: 26,
          width: 1180,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '7px solid #1E1B4B',
            borderRadius: 28,
            padding: '18px 24px 20px 24px',
            boxShadow: '14px 14px 0px #1E1B4B',
          }}
        >
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-4">
              <div
                style={{
                  backgroundColor: currentEvent.accent,
                  border: '4px solid #1E1B4B',
                  borderRadius: 18,
                  padding: 8,
                }}
              >
                <EventIcon icon={currentEvent.icon} frame={frame} />
              </div>
              <div>
                <div style={{ fontFamily: FONT_FREDOKA, fontSize: 22, fontWeight: 700, color: '#DC2626' }}>
                  {currentEvent.tag}
                </div>
                <div style={{ fontFamily: FONT_BANGERS, fontSize: 52, color: '#1E1B4B', lineHeight: 1 }}>
                  {currentEvent.title}
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#1E1B4B',
                color: '#FACC15',
                borderRadius: 999,
                padding: '6px 20px',
                fontFamily: FONT_BANGERS,
                fontSize: 30,
              }}
            >
              {currentIdx + 1} / {events.length}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 445,
              borderRadius: 18,
              overflow: 'hidden',
              border: '5px solid #1E1B4B',
              backgroundColor: '#0F172A',
            }}
          >
            {eventPhoto ? (
              <>
                <Img
                  src={staticFile(eventPhoto)}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: -20,
                    width: 'calc(100% + 40px)',
                    height: 'calc(100% + 40px)',
                    objectFit: 'cover',
                    filter: 'blur(18px) brightness(0.65)',
                  }}
                />
                <Img
                  src={staticFile(eventPhoto)}
                  alt={currentEvent.title}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </>
            ) : (
              <SafePhoto
                src={null}
                label={currentEvent.title}
                subtitle={currentEvent.tag}
                accentColor={currentEvent.accent}
                variant="card"
                style={{ width: '100%', height: '100%', border: 'none', borderRadius: 0 }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Compact Carretas + Agente Fernanda (PF) along bottom road */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={1.25}
        routeBadge="CARRETA TAPEROÁ"
        bannerText="CARRETA TAPEROÁ • SHIRLEI!"
        scale={0.54}
        style={{ position: 'absolute', left: 40, top: 780, zIndex: 18, transformOrigin: 'left top' }}
      />
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={1.25}
        routeBadge="CARRETA CASTRO ALVES"
        bannerText="CARRETA CASTRO ALVES • BRUNO!"
        scale={0.62}
        style={{ position: 'absolute', left: 460, top: 805, zIndex: 20, transformOrigin: 'left top' }}
      />

      <FernandaRunner
        startFrame={0}
        durationFrames={840}
        y={800}
        sustainX={1240}
        propItem="coffee-megaphone"
        bubbleMode="spotlight-banner"
        bubbleTop={695}
        quote="Café na mão e equipe voando! Vamos entregar tudo!"
      />
    </AbsoluteFill>
  );
};
