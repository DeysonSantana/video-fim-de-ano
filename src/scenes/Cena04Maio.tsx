import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { FernandaRunner } from '../components/FernandaRunner';
import { SafePhoto } from '../components/SafePhoto';
import { SafeAudio } from '../components/SafeAudio';
import { getEventPhotos, getSubEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

interface MaioEventItem {
  title: string;
  tag: string;
  icon: 'bulb' | 'heart' | 'star' | 'trophy' | 'shoe' | 'city' | 'shop';
  accent: string;
  photos: string[];
}

const EventIcon: React.FC<{ icon: MaioEventItem['icon']; frame: number }> = ({ icon, frame }) => {
  const pulse = 1 + Math.sin(frame * 0.4) * 0.12;
  if (icon === 'bulb') {
    return (
      <svg viewBox="0 0 64 64" className="w-16 h-16" style={{ transform: `scale(${pulse})` }}>
        <circle cx="32" cy="24" r="16" fill="#FDE047" stroke="#1E1B4B" strokeWidth="4" />
        <rect x="24" y="40" width="16" height="12" rx="4" fill="#94A3B8" stroke="#1E1B4B" strokeWidth="3.5" />
        <line x1="8" y1="12" x2="14" y2="18" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
        <line x1="56" y1="12" x2="50" y2="18" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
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
    const bounce = Math.abs(Math.sin(frame * 0.35)) * -6;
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
      <svg viewBox="0 0 64 64" className="w-16 h-16" style={{ transform: `rotate(${Math.sin(frame * 0.6) * 10}deg)` }}>
        <path
          d="M8 42 L18 22 L30 26 L44 34 L56 36 C58 42 54 48 46 48 L10 48 Z"
          fill="#22C55E"
          stroke="#1E1B4B"
          strokeWidth="4"
        />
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
      <polygon
        points="32,8 39,24 56,26 43,38 47,55 32,46 17,55 21,38 8,26 25,24"
        fill="#FACC15"
        stroke="#1E1B4B"
        strokeWidth="4"
      />
    </svg>
  );
};

export const Cena04Maio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const maratonaPhotos = getSubEventPhotos('maio_maratona');
  const maesPhotos = getSubEventPhotos('maio_maes');
  const mocaoPhotos = getSubEventPhotos('mocao_aplauso');
  const maioAll = getEventPhotos('05_maio_eventos');

  const events: MaioEventItem[] = [
    {
      title: 'Maratona de Inovação',
      tag: 'IDEIAS BRILHANTES',
      icon: 'bulb',
      accent: '#FACC15',
      photos: maratonaPhotos.length ? maratonaPhotos : maioAll,
    },
    {
      title: 'Dia das Mães',
      tag: 'CARINHO NA UNIDADE',
      icon: 'heart',
      accent: '#EC4899',
      photos: maesPhotos.length ? maesPhotos : maioAll,
    },
    {
      title: 'Semana S',
      tag: 'SENAC & SESC EM AÇÃO',
      icon: 'star',
      accent: '#2563EB',
      photos: maioAll,
    },
    {
      title: 'Prêmio Melhores do Ano',
      tag: 'TROFÉU NO TOPO!',
      icon: 'trophy',
      accent: '#F59E0B',
      photos: mocaoPhotos.length ? mocaoPhotos : maioAll,
    },
    {
      title: 'Circuito Sesc de Corrida',
      tag: 'PÉ NO ASFALTO!',
      icon: 'shoe',
      accent: '#16A34A',
      photos: maioAll,
    },
    {
      title: 'Aniversário da Cidade',
      tag: 'PRESENÇA NA COMUNIDADE',
      icon: 'city',
      accent: '#0284C7',
      photos: maioAll,
    },
    {
      title: 'Ação do Coonexo',
      tag: 'SALA DO EMPREENDEDOR',
      icon: 'shop',
      accent: '#7C3AED',
      photos: maioAll,
    },
  ];

  // 7 billboards across 450 frames (~62 frames each starting at frame 12)
  const slotDuration = 62;
  const currentIdx = Math.min(events.length - 1, Math.floor(Math.max(0, frame - 10) / slotDuration));
  const slotLocal = Math.max(0, (frame - 10) % slotDuration);
  const currentEvent = events[currentIdx];
  const eventPhoto =
    currentEvent.photos.length > 0
      ? currentEvent.photos[currentIdx % currentEvent.photos.length]
      : null;

  // Speedometer needle slams into red zone
  const needleDeg = interpolate(frame, [0, 40], [-110, 82], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }) + Math.sin(frame * 0.8) * 6;

  const billboardX = interpolate(slotLocal, [0, 12, 48, 62], [1980, 1180, 1120, -680], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const billboardPop = spring({
    frame: slotLocal,
    fps,
    config: { damping: 11, stiffness: 160 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground speed={2.35} theme="day" showSpeedLines />

      {/* Whoosh SFX for rapid billboards */}
      {events.map((_, idx) => (
        <Sequence key={idx} from={10 + idx * slotDuration} durationInFrames={30}>
          <SafeAudio category="sfx" name="whoosh" volume={0.65} />
        </Sequence>
      ))}

      <RoadSign
        month="MAIO"
        title="MÊS TURBO! AGENDA A 200 KM/H!"
        subtitle="7 grandes entregas sem tirar o pé do acelerador"
        variant="warning"
        enterFrame={2}
      />

      {/* Animated Speedometer HUD in Top-Right */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          right: 44,
          zIndex: 35,
          backgroundColor: '#0F172A',
          border: '5px solid #1E1B4B',
          outline: '4px solid #FACC15',
          borderRadius: 24,
          padding: '10px 18px',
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
          <text x="90" y="112" textAnchor="middle" fill="#EF4444" fontFamily={FONT_BANGERS} fontSize="22">
            TURBO MAIO!
          </text>
        </svg>
      </div>

      {/* Passing Roadside Billboard for each May event */}
      <div
        style={{
          position: 'absolute',
          left: billboardX,
          top: 195,
          zIndex: 16,
          transform: `scale(${0.85 + billboardPop * 0.15})`,
        }}
      >
        <div
          style={{
            width: 560,
            backgroundColor: '#FFFFFF',
            border: '6px solid #1E1B4B',
            borderRadius: 24,
            padding: 18,
            boxShadow: '10px 10px 0px #1E1B4B',
          }}
        >
          <div className="flex items-center gap-4 mb-3">
            <div
              style={{
                backgroundColor: currentEvent.accent,
                border: '4px solid #1E1B4B',
                borderRadius: 16,
                padding: 6,
              }}
            >
              <EventIcon icon={currentEvent.icon} frame={frame} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_FREDOKA,
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#DC2626',
                }}
              >
                {currentEvent.tag}
              </div>
              <div
                style={{
                  fontFamily: FONT_BANGERS,
                  fontSize: 40,
                  color: '#1E1B4B',
                  lineHeight: 1,
                }}
              >
                {currentEvent.title}
              </div>
            </div>
          </div>

          <div style={{ width: '100%', height: 220, borderRadius: 14, overflow: 'hidden' }}>
            <SafePhoto
              src={eventPhoto}
              label={currentEvent.title}
              subtitle={currentEvent.tag}
              accentColor={currentEvent.accent}
              variant="card"
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
        <div
          style={{
            width: 24,
            height: 220,
            backgroundColor: '#475569',
            border: '4px solid #1E1B4B',
            margin: '0 auto',
          }}
        />
      </div>

      {/* Both Carretas speeding */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={2.2}
        bannerText="MAIO SEM FREIO!"
        scale={0.78}
        style={{ position: 'absolute', left: 100, top: 525, zIndex: 18 }}
      />
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={2.2}
        bannerText="CARRETA TURBO • MAIO 2026"
        scale={0.9}
        style={{ position: 'absolute', left: 310, top: 645, zIndex: 22 }}
      />

      {/* Fernanda running alongside with coffee and megaphone! */}
      <FernandaRunner
        startFrame={0}
        durationFrames={450}
        y={750}
        sustainX={1120}
        propItem="coffee-megaphone"
        quote="Café na mão, megafone ligado! Bora entregar tudo!"
      />
    </AbsoluteFill>
  );
};
