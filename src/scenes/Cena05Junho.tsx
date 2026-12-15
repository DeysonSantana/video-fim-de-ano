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
import { getEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export const Cena05Junho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const junePhotos = getEventPhotos('06_junho_festas');

  // Timeline:
  // 0..175: São João, Copa, Formatura RH + Jaquinson boards at stop (~120..190)
  // 195..390: Pit-stop Gag (Carreta covered in dust, F1 pitstop, Renan & Moisés wash it)
  // 285..345: Giant foam cloud covers screen for 2 full seconds (60 frames!)
  // 345..450: Foam clears -> Carreta shines with PLIM!

  const stoppedForPit = frame >= 180;
  const speed = stoppedForPit ? 0 : frame < 115 ? 1 : interpolate(frame, [115, 180], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dirty = frame < 160 ? 0 : frame < 320 ? interpolate(frame, [160, 210], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const isClean = frame >= 335;

  const jaquinsonPop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  const pitCrewPop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: { damping: 10, stiffness: 160 },
  });

  const plimPop = spring({
    frame: Math.max(0, frame - 350),
    fps,
    config: { damping: 8, stiffness: 170 },
  });

  // Foam cloud opacity: covers screen 285..345 (60 frames = 2s)
  const foamOpacity =
    frame < 275
      ? 0
      : frame < 290
        ? interpolate(frame, [275, 290], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : frame <= 345
          ? 1
          : interpolate(frame, [345, 365], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} theme="day" />

      {/* SFX */}
      <Sequence from={210} durationInFrames={130}>
        <SafeAudio category="sfx" name="pitstop" volume={0.9} />
      </Sequence>
      <Sequence from={348} durationInFrames={70}>
        <SafeAudio category="sfx" name="plim" volume={0.95} />
      </Sequence>

      <RoadSign
        month="JUNHO"
        title="SÃO JOÃO, COPA, FORMATURA RH & PIT-STOP!"
        subtitle="Jaquinson embarca e a equipe faz lavagem Fórmula 1"
        variant="festive"
        enterFrame={4}
      />

      {/* Top São João Bunting + Copa Soccer Balls + Flying Grad Caps */}
      <svg viewBox="0 0 1920 320" style={{ position: 'absolute', top: 0, left: 0, width: 1920, height: 320, pointerEvents: 'none', zIndex: 14 }}>
        {/* String */}
        <path d="M0 135 Q480 215 960 140 Q1440 215 1920 135" fill="none" stroke="#1E1B4B" strokeWidth="5" />
        {Array.from({ length: 22 }).map((_, i) => {
          const bx = 40 + i * 86;
          const by = 148 + Math.sin((bx / 960) * Math.PI) * 45;
          const colors = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6', '#F97316'];
          return (
            <polygon
              key={i}
              points={`${bx},${by} ${bx + 42},${by} ${bx + 21},${by + 48}`}
              fill={colors[i % colors.length]}
              stroke="#1E1B4B"
              strokeWidth="3"
            />
          );
        })}

        {/* Bouncing Copa Soccer Balls */}
        {[820, 1020].map((bx, i) => {
          const bounceY = 235 - Math.abs(Math.sin(frame * 0.2 + i * 1.4)) * 55;
          return (
            <g key={i} transform={`translate(${bx}, ${bounceY}) rotate(${frame * 6})`}>
              <circle r="28" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
              <polygon points="0,-12 11,-4 7,10 -7,10 -11,-4" fill="#1E1B4B" />
            </g>
          );
        })}

        {/* Flying Graduation Caps (Formatura RH) */}
        {[720, 910, 1140].map((cx, i) => {
          const capY = 240 - ((frame * 2.5 + i * 45) % 160);
          return (
            <g key={i} transform={`translate(${cx}, ${capY}) rotate(${Math.sin(frame * 0.15 + i) * 18})`}>
              <polygon points="-28,0 0,-14 28,0 0,14" fill="#1E293B" stroke="#FACC15" strokeWidth="3" />
              <rect x="-14" y="6" width="28" height="10" fill="#1E293B" stroke="#FACC15" strokeWidth="2" />
            </g>
          );
        })}
      </svg>

      {/* June Photos Overlay */}
      {frame < 275 && (
        <PhotoGalleryOverlay
          photos={junePhotos}
          fallbackLabels={['São João & Copa', 'Formatura Turma de RH']}
          title="Junho • Festas & Formatura RH"
          startFrame={10}
          framesPerPhoto={38}
          layout="polaroid-stack"
          maxPhotos={8}
          width={395}
          height={295}
          style={{ position: 'absolute', right: 44, top: 34, zIndex: 28 }}
        />
      )}

      {/* Carreta */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={speed}
        dirty={dirty}
        sparkle={isClean}
        decorations={['flags']}
        passengers={frame >= 140 ? [{ id: 'jaquinson', label: 'Jaquinson' }] : []}
        bannerText={isClean ? 'CARRETA BRILHANDO • PIT-STOP 10/10!' : 'ARRAIÁ DA CARRETA SENAC!'}
        scale={0.96}
        style={{
          position: 'absolute',
          left: 300,
          top: 615,
          zIndex: 18,
        }}
      />

      {/* Jaquinson Boarding (95..200) */}
      {frame >= 95 && frame < 200 && (
        <div
          style={{
            position: 'absolute',
            left: 1120,
            top: 565,
            zIndex: 26,
            transform: `scale(${jaquinsonPop})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <SafePhoto
            characterId="jaquinson"
            variant="avatar"
            style={{ width: 130, height: 130, border: '5px solid #1E1B4B', boxShadow: '5px 5px 0px #1E1B4B' }}
          />
          <div
            style={{
              marginTop: 6,
              backgroundColor: '#EA580C',
              color: '#FFFFFF',
              border: '3.5px solid #1E1B4B',
              borderRadius: 999,
              padding: '3px 16px',
              fontFamily: FONT_BANGERS,
              fontSize: 24,
            }}
          >
            JAQUINSON EMBARCOU!
          </div>
        </div>
      )}

      {/* Pit-Stop Gag: Renan & Moisés frantic car wash (210..345) */}
      {frame >= 205 && frame < 350 && (
        <>
          <div style={{ position: 'absolute', left: 520, top: 330, zIndex: 32 }}>
            <ComicBubble
              text="PIT-STOP FÓRMULA 1! VAI, RENAN E MOISÉS!"
              speaker="BOXES SENAC"
              variant="shout"
              tailPosition="bottom-left"
              enterFrame={208}
              fontSize={30}
            />
          </div>

          <div
            style={{
              position: 'absolute',
              left: 1100,
              top: 530,
              zIndex: 28,
              display: 'flex',
              gap: 28,
              transform: `scale(${pitCrewPop})`,
            }}
          >
            {[
              { id: 'renan', label: 'Renan (Mangueira)' },
              { id: 'moises', label: 'Moisés (Balde)' },
            ].map((crew, i) => {
              const frantic = Math.sin(frame * 0.9 + i * 2) * 14;
              return (
                <div
                  key={crew.id}
                  className="flex flex-col items-center"
                  style={{ transform: `translateX(${frantic}px) rotate(${frantic * 0.6}deg)` }}
                >
                  <SafePhoto
                    characterId={crew.id}
                    variant="avatar"
                    style={{
                      width: 150,
                      height: 150,
                      border: '5px solid #1E1B4B',
                      boxShadow: '6px 6px 0px #1E1B4B',
                    }}
                  />
                  <div
                    style={{
                      marginTop: 6,
                      backgroundColor: '#38BDF8',
                      color: '#1E1B4B',
                      border: '3.5px solid #1E1B4B',
                      borderRadius: 999,
                      padding: '2px 14px',
                      fontFamily: FONT_FREDOKA,
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    {crew.label}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Giant Soap Foam Cloud covering screen for 2 seconds (285..345) */}
      {foamOpacity > 0 && (
        <AbsoluteFill style={{ opacity: foamOpacity, zIndex: 44, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(224, 242, 254, 0.92)' }} />
          <ConfettiBurst
            startFrame={275}
            durationFrames={95}
            count={65}
            originX={960}
            originY={540}
            mode="foam"
            spread={900}
            seed="pitstop-foam"
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '6px solid #1E1B4B',
                borderRadius: 28,
                padding: '16px 44px',
                boxShadow: '8px 8px 0px #1E1B4B',
                fontFamily: FONT_BANGERS,
                fontSize: 64,
                color: '#0284C7',
                transform: `rotate(${Math.sin(frame * 0.4) * 4}deg)`,
              }}
            >
              ESPUMA TOTAL!! SHHHHHHH!
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PLIM! Sparkle Effect after foam clears */}
      {frame >= 350 && (
        <div
          style={{
            position: 'absolute',
            left: 840,
            top: 430,
            zIndex: 45,
            transform: `scale(${plimPop}) rotate(-8deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FEF08A',
              border: '6px solid #1E1B4B',
              borderRadius: 24,
              padding: '10px 36px',
              boxShadow: '8px 8px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 68,
              color: '#16A34A',
              letterSpacing: '0.06em',
            }}
          >
            ✨ PLIM!! BRILHANDO! ✨
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
