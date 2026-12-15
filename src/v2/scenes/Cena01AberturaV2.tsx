import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { FernandaRunner } from '../../components/FernandaRunner';
import { ComicBubble } from '../../components/ComicBubble';
import { SafePhoto } from '../../components/SafePhoto';
import { SafeAudio } from '../../components/SafeAudio';
import { FONT_BANGERS, FONT_FREDOKA, FONT_MONTSERRAT } from '../../utils/fonts';

export const Cena01AberturaV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frames 0..270: Jeferson maneuvers Carreta 1 & Carreta 2 into position!
  // Frames 270..470: Welcome sign + double horn
  // Frames 470..660: Fernanda runs past with clipboard

  const isManeuvering = frame < 270;
  const speed = frame < 235 ? 0.35 : interpolate(frame, [235, 310], [0.35, 0.75], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const travel = frame < 235 ? frame * 4.2 : 235 * 4.2 + (frame - 235) * 9.0;

  // Carretas maneuver smoothly from right/back into clean alignment
  const carreta2X = interpolate(frame, [0, 140, 220], [1160, 760, 840], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carreta1X = interpolate(frame, [0, 155, 240], [-360, 140, 210], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carreta2Y = interpolate(frame, [0, 120, 220], [450, 520, 505], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bannerScale = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const jefersonScale = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 135 },
  });

  const wandAngle = Math.sin(frame * 0.42) * 32;
  const revPulse = frame >= 340 && frame <= 410 ? Math.sin((frame - 340) * 0.65) * 5 : 0;

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} travel={travel} theme="day" />

      {/* SFX: Truck maneuver & reverse beeps + double horn + Fernanda whoosh */}
      <Sequence from={12} durationInFrames={110}>
        <SafeAudio category="sfx" name="manobra" volume={0.85} />
      </Sequence>
      <Sequence from={135} durationInFrames={110}>
        <SafeAudio category="sfx" name="manobra" volume={0.75} />
      </Sequence>
      <Sequence from={335} durationInFrames={70}>
        <SafeAudio category="sfx" name="buzina" volume={0.9} />
      </Sequence>
      <Sequence from={465} durationInFrames={95}>
        <SafeAudio category="sfx" name="whoosh" volume={0.85} />
      </Sequence>

      {/* Top Banner: Maneuver Phase vs Welcome Sign */}
      {isManeuvering ? (
        <div
          style={{
            position: 'absolute',
            top: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 30,
            backgroundColor: '#FACC15',
            border: '6px solid #1E1B4B',
            borderRadius: 24,
            padding: '12px 40px',
            boxShadow: '9px 9px 0px #1E1B4B',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: FONT_BANGERS, fontSize: 52, color: '#1E1B4B', letterSpacing: '0.05em', lineHeight: 1 }}>
            🚧 OPERAÇÃO PÁTIO 2026: MANOBRA INICIAL!
          </div>
          <div style={{ fontFamily: FONT_FREDOKA, fontSize: 24, fontWeight: 700, color: '#78350F', marginTop: 4 }}>
            Jeferson orienta as duas carretas antes da grande largada!
          </div>
        </div>
      ) : (
        <div
          style={{
            position: 'absolute',
            top: 30,
            left: '50%',
            transform: `translateX(-50%) scale(${bannerScale})`,
            zIndex: 28,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: '#15803D',
              border: '7px solid #1E1B4B',
              outline: '5px solid #FFFFFF',
              outlineOffset: -12,
              borderRadius: 30,
              padding: '20px 64px',
              boxShadow: '12px 12px 0px #1E1B4B',
            }}
          >
            <div
              style={{
                fontFamily: FONT_BANGERS,
                fontSize: 84,
                color: '#FACC15',
                letterSpacing: '0.06em',
                textShadow: '4px 4px 0px #1E1B4B',
                lineHeight: 1,
              }}
            >
              BEM-VINDOS A 2026!
            </div>
            <div
              style={{
                fontFamily: FONT_MONTSERRAT,
                fontSize: 28,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.1em',
                marginTop: 8,
              }}
            >
              NA ESTRADA DE 2026: A VIAGEM DO ANO
            </div>
          </div>
        </div>
      )}

      {/* Carreta 2 (Shirlei - Taperoá) */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={speed}
        travel={travel}
        routeBadge="CARRETA TAPEROÁ"
        bannerText="CARRETA DE TAPEROÁ • SHIRLEI NO COMANDO!"
        scale={0.8}
        style={{
          position: 'absolute',
          left: carreta2X,
          top: carreta2Y + revPulse,
          zIndex: 14,
        }}
      />

      {/* Carreta 1 (Bruno - Castro Alves) */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={speed}
        travel={travel}
        routeBadge="CARRETA CASTRO ALVES"
        bannerText="CARRETA DE CASTRO ALVES • BRUNO TURBO!"
        scale={0.92}
        style={{
          position: 'absolute',
          left: carreta1X,
          top: 635 - revPulse,
          zIndex: 18,
        }}
      />

      {/* Jeferson Maneuvering with Reflective Vest & Animated Orange Wands */}
      {frame < 330 && (
        <div
          style={{
            position: 'absolute',
            left: 1420,
            top: 565,
            zIndex: 32,
            transform: `scale(${jefersonScale})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Marshaling wands + vest SVG */}
          <div className="relative flex flex-col items-center">
            <SafePhoto
              characterId="jefferson"
              variant="avatar"
              style={{
                width: 170,
                height: 170,
                border: '6px solid #FACC15',
                boxShadow: '0 0 0 5px #1E1B4B, 7px 7px 0px #1E1B4B',
              }}
            />
            {/* Reflective Safety Vest & Glowing Wands */}
            <svg
              viewBox="0 0 260 150"
              style={{ width: 250, height: 145, marginTop: -24, overflow: 'visible' }}
            >
              {/* Vest */}
              <path
                d="M72 15 L188 15 L205 115 L55 115 Z"
                fill="#84CC16"
                stroke="#1E1B4B"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <rect x="66" y="48" width="128" height="14" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="3" />
              <rect x="62" y="78" width="136" height="14" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="3" />

              {/* Left Wand */}
              <g transform={`translate(56, 36) rotate(${-35 + wandAngle})`}>
                <rect x="-12" y="-76" width="16" height="72" rx="8" fill="#F97316" stroke="#1E1B4B" strokeWidth="4" />
                <rect x="-10" y="-12" width="12" height="22" rx="4" fill="#1E293B" stroke="#1E1B4B" strokeWidth="3" />
              </g>
              {/* Right Wand */}
              <g transform={`translate(204, 36) rotate(${35 - wandAngle})`}>
                <rect x="-4" y="-76" width="16" height="72" rx="8" fill="#F97316" stroke="#1E1B4B" strokeWidth="4" />
                <rect x="-2" y="-12" width="12" height="22" rx="4" fill="#1E293B" stroke="#1E1B4B" strokeWidth="3" />
              </g>
            </svg>

            <div
              style={{
                marginTop: -24,
                backgroundColor: '#0EA5E9',
                color: '#FFFFFF',
                border: '4px solid #1E1B4B',
                borderRadius: 999,
                padding: '4px 24px',
                fontFamily: FONT_BANGERS,
                fontSize: 32,
                letterSpacing: '0.06em',
                boxShadow: '4px 4px 0px #1E1B4B',
              }}
            >
              JEFERSON • BALIZAMENTO
            </div>
          </div>
        </div>
      )}

      {/* Jeferson Comic Bubble during maneuver */}
      {frame >= 20 && frame < 265 && (
        <div style={{ position: 'absolute', left: 820, top: 255, zIndex: 35 }}>
          <ComicBubble
            text="Vem devagar com a de Castro Alves, Bruno! Alinha a de Taperoá, Shirlei! Perfeito!"
            speaker="JEFERSON"
            variant="shout"
            tailPosition="bottom-right"
            enterFrame={20}
            fontSize={34}
            maxWidth={620}
          />
        </div>
      )}

      {/* Beep-Beep Reverse Signal Badge */}
      {frame >= 35 && frame < 235 && (
        <div
          style={{
            position: 'absolute',
            left: 1120,
            top: 470,
            zIndex: 30,
            opacity: frame % 28 < 16 ? 1 : 0.35,
            backgroundColor: '#FFFFFF',
            border: '4px solid #1E1B4B',
            borderRadius: 16,
            padding: '6px 20px',
            fontFamily: FONT_BANGERS,
            fontSize: 34,
            color: '#EA580C',
            boxShadow: '5px 5px 0px #1E1B4B',
          }}
        >
          🔊 BIP... BIP... BIP...
        </div>
      )}

      {/* Double Horn Comic Burst */}
      {frame >= 338 && frame <= 430 && (
        <div
          style={{
            position: 'absolute',
            left: 690,
            top: 390,
            zIndex: 36,
            transform: `scale(${spring({ frame: frame - 338, fps, config: { damping: 10, stiffness: 160 } })}) rotate(-6deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '6px solid #1E1B4B',
              borderRadius: 24,
              padding: '10px 34px',
              boxShadow: '8px 8px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 64,
              color: '#DC2626',
              letterSpacing: '0.06em',
            }}
          >
            FÓÓÓM! FÓÓÓM!
          </div>
        </div>
      )}

      {/* Fernanda Polícia Federal crossing with giant stationary readable banner */}
      <FernandaRunner
        startFrame={465}
        durationFrames={175}
        direction="left-to-right"
        y={735}
        propItem="clipboard"
        bubbleMode="spotlight-banner"
        bubbleTop={255}
        quote="Vamo, gente, que o ano tá apertado!"
      />

      {/* Bottom Episode Badge */}
      <div
        style={{
          position: 'absolute',
          bottom: 22,
          left: 44,
          zIndex: 30,
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          border: '3.5px solid #FACC15',
          borderRadius: 999,
          padding: '8px 26px',
          fontFamily: FONT_FREDOKA,
          fontSize: 24,
          fontWeight: 700,
          color: '#FEF08A',
        }}
      >
        EP. 01 • MANOBRA & LARGADA DA EQUIPE
      </div>
    </AbsoluteFill>
  );
};
