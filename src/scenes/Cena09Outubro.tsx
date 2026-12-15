import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { PhotoGalleryOverlay } from '../components/PhotoGalleryOverlay';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SafePhoto } from '../components/SafePhoto';
import { ComicBubble } from '../components/ComicBubble';
import { SafeAudio } from '../components/SafeAudio';
import { getSubEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export const Cena09Outubro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cuidadoPhotos = getSubEventPhotos('outubro_cuidado');
  const despedidaPhotos = getSubEventPhotos('outubro_despedidas');
  const zenaidePhotos = getSubEventPhotos('outubro_zenaide');

  // Timeline:
  // 0..145: Semana do Cuidado & Entrega de Certificados dos Convênios
  // 145..295: Emotional illuminated stop — Goretti steps down & waves as hearts float up
  // 295..450: Comic break — Carreta accelerates + SVG Stork drops parachute diapers: Chá de Fralda de Zenaide

  const phase = frame < 145 ? 'cuidado' : frame < 295 ? 'goretti' : 'zenaide';

  const speed =
    phase === 'cuidado'
      ? 0.85
      : phase === 'goretti'
        ? interpolate(frame, [145, 175], [0.85, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : interpolate(frame, [295, 340], [0, 1.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const travel =
    phase === 'cuidado'
      ? frame * 10
      : phase === 'goretti'
        ? 145 * 10 + 120
        : 145 * 10 + 120 + (frame - 295) * 14;

  const gorettiScale = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const storkX = interpolate(frame, [300, 445], [-340, 2060], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const storkFlap = Math.sin(frame * 0.45) * 18;

  const parachuteY = interpolate(frame, [330, 415], [220, 565], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <RoadBackground
        speed={speed}
        travel={travel}
        theme={phase === 'goretti' ? 'sunset' : 'day'}
      />

      <Sequence from={315} durationInFrames={60}>
        <SafeAudio category="sfx" name="whoosh" volume={0.75} />
      </Sequence>
      <Sequence from={370} durationInFrames={70}>
        <SafeAudio category="sfx" name="plim" volume={0.8} />
      </Sequence>

      <RoadSign
        month="OUTUBRO"
        title={
          phase === 'cuidado'
            ? 'SEMANA DO CUIDADO & CONVÊNIOS'
            : phase === 'goretti'
              ? 'ATÉ BREVE, GORETTI! ♥'
              : 'CHÁ DE FRALDA DA ZENAIDE!'
        }
        subtitle={
          phase === 'cuidado'
            ? 'Entrega de certificados dos convênios e bem-estar'
            : phase === 'goretti'
              ? 'Gratidão eterna por cada quilômetro juntas'
              : 'Entrega aérea especial direto para o teto da carreta!'
        }
        variant={phase === 'zenaide' ? 'festive' : 'milestone'}
        enterFrame={4}
      />

      {/* Phase 1: Semana do Cuidado & Convênios */}
      {phase === 'cuidado' && (
        <PhotoGalleryOverlay
          photos={cuidadoPhotos}
          fallbackLabels={['Semana do Cuidado', 'Certificados dos Convênios']}
          title="Outubro • Cuidado & Convênios"
          startFrame={8}
          framesPerPhoto={42}
          layout="polaroid-stack"
          width={450}
          height={340}
          style={{ position: 'absolute', right: 56, top: 44, zIndex: 26 }}
        />
      )}

      {/* Phase 2: Goretti Illuminated Farewell Stop */}
      {phase === 'goretti' && (
        <>
          {/* Warm Spotlight over stop */}
          <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, pointerEvents: 'none', zIndex: 14 }}>
            <defs>
              <linearGradient id="goretti-warm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points="1220,0 920,960 1520,960" fill="url(#goretti-warm)" />
          </svg>

          <ConfettiBurst
            startFrame={165}
            durationFrames={130}
            count={28}
            originX={620}
            originY={690}
            mode="hearts"
            spread={480}
            seed="goretti-hearts"
          />

          <div
            style={{
              position: 'absolute',
              left: 1120,
              top: 525,
              zIndex: 28,
              transform: `scale(${gorettiScale})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <SafePhoto
              characterId="goretti"
              variant="avatar"
              style={{
                width: 185,
                height: 185,
                border: '6px solid #E11D48',
                boxShadow: '0 0 0 5px #1E1B4B, 7px 7px 0px #1E1B4B',
              }}
            />
            <div
              style={{
                marginTop: -14,
                backgroundColor: '#E11D48',
                color: '#FFFFFF',
                border: '3.5px solid #1E1B4B',
                borderRadius: 999,
                padding: '4px 20px',
                fontFamily: FONT_BANGERS,
                fontSize: 28,
              }}
            >
              OBRIGADO, GORETTI! ❤️
            </div>
          </div>

          <div style={{ position: 'absolute', left: 950, top: 340, zIndex: 32 }}>
            <ComicBubble
              text="A gente vai sentir muita saudade! Sempre nossa!"
              speaker="EQUIPE SENAC"
              tailPosition="bottom-left"
              enterFrame={180}
              fontSize={25}
            />
          </div>

          <PhotoGalleryOverlay
            photos={despedidaPhotos}
            fallbackLabels={['Despedida de Goretti']}
            title="Homenagem & Gratidão"
            startFrame={160}
            framesPerPhoto={60}
            layout="polaroid-stack"
            width={380}
            height={285}
            style={{ position: 'absolute', right: 44, top: 44, zIndex: 28 }}
          />
        </>
      )}

      {/* Phase 3: Stork with Banner "Chá de Fralda de Zenaide" */}
      {phase === 'zenaide' && (
        <>
          <PhotoGalleryOverlay
            photos={zenaidePhotos}
            fallbackLabels={['Chá de Fralda de Zenaide']}
            title="Chá de Fralda • Zenaide"
            startFrame={305}
            framesPerPhoto={45}
            layout="polaroid-stack"
            width={400}
            height={295}
            style={{ position: 'absolute', right: 48, top: 42, zIndex: 28 }}
          />

          {/* Flying SVG Stork + Trailing Banner */}
          <div style={{ position: 'absolute', left: storkX, top: 185, zIndex: 35 }}>
            <svg viewBox="0 0 560 150" style={{ width: 560, height: 150, overflow: 'visible' }}>
              {/* Banner behind stork */}
              <line x1="190" y1="68" x2="250" y2="68" stroke="#1E1B4B" strokeWidth="4" />
              <rect x="-150" y="34" width="340" height="66" rx="14" fill="#FBCFE8" stroke="#1E1B4B" strokeWidth="5" />
              <text x="20" y="76" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="29" fill="#9D174D">
                CHÁ DE FRALDA DE ZENAIDE!
              </text>

              {/* Stork Body */}
              <ellipse cx="305" cy="70" rx="54" ry="28" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4.5" />
              {/* Flapping Wing */}
              <path
                d={`M285 60 Q310 ${15 + storkFlap} 340 55`}
                fill="#E2E8F0"
                stroke="#1E1B4B"
                strokeWidth="4.5"
              />
              {/* Neck & Head */}
              <path d="M350 64 Q382 40 392 28" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
              <path d="M350 64 Q382 40 392 28" fill="none" stroke="#1E1B4B" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="395" cy="26" r="14" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
              <circle cx="400" cy="24" r="3" fill="#1E1B4B" />
              {/* Long Orange Beak */}
              <polygon points="408,24 468,32 408,34" fill="#F97316" stroke="#1E1B4B" strokeWidth="3.5" />
              {/* Tail & Legs */}
              <line x1="252" y1="78" x2="208" y2="96" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Parachuting Diaper Packs */}
          {frame >= 330 && frame < 415 && (
            <div style={{ position: 'absolute', left: 530, top: parachuteY, zIndex: 25 }}>
              <svg viewBox="0 0 120 130" style={{ width: 120, height: 130 }}>
                <path d="M12 48 C12 8 108 8 108 48 Z" fill="#F472B6" stroke="#1E1B4B" strokeWidth="4" />
                <line x1="16" y1="48" x2="45" y2="85" stroke="#1E1B4B" strokeWidth="3" />
                <line x1="104" y1="48" x2="75" y2="85" stroke="#1E1B4B" strokeWidth="3" />
                <rect x="30" y="84" width="60" height="38" rx="8" fill="#BAE6FD" stroke="#1E1B4B" strokeWidth="4" />
                <text x="60" y="109" textAnchor="middle" fontFamily={FONT_FREDOKA} fontSize="14" fontWeight="700" fill="#1E1B4B">
                  FRALDA
                </text>
              </svg>
            </div>
          )}
        </>
      )}

      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={speed}
        travel={travel}
        decorations={phase === 'zenaide' && frame >= 405 ? ['diapers'] : []}
        bannerText={
          phase === 'goretti'
            ? 'DESPEDIDA DE GORETTI • OBRIGADO!'
            : phase === 'zenaide'
              ? 'CHÁ DE FRALDA DA ZENAIDE!'
              : 'SEMANA DO CUIDADO • OUTUBRO'
        }
        scale={0.93}
        style={{
          position: 'absolute',
          left: 260,
          top: 630,
          zIndex: 18,
        }}
      />
    </AbsoluteFill>
  );
};
