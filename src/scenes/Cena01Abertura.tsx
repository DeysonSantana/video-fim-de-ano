import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { FernandaRunner } from '../components/FernandaRunner';
import { ComicBubble } from '../components/ComicBubble';
import { SafeAudio } from '../components/SafeAudio';
import { FONT_BANGERS, FONT_FREDOKA, FONT_MONTSERRAT } from '../utils/fonts';

export const Cena01Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  // Carretas roll in side-by-side and rev up
  const carreta1X = interpolate(frame, [0, 75], [-850, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carreta2X = interpolate(frame, [10, 85], [-950, 890], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Engine rev squash when honking around frames 120-165
  const revPulse =
    frame >= 120 && frame <= 165 ? Math.sin((frame - 120) * 0.8) * 6 : 0;

  return (
    <AbsoluteFill>
      <RoadBackground speed={1.1} theme="day" />

      {/* SFX cues */}
      <Sequence from={115} durationInFrames={65}>
        <SafeAudio category="sfx" name="buzina" volume={0.9} />
      </Sequence>
      <Sequence from={190} durationInFrames={90}>
        <SafeAudio category="sfx" name="whoosh" volume={0.85} />
      </Sequence>

      {/* Giant Welcome Arch Sign */}
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: '50%',
          transform: `translateX(-50%) scale(${bannerScale})`,
          zIndex: 25,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#15803D',
            border: '7px solid #1E1B4B',
            outline: '5px solid #FFFFFF',
            outlineOffset: -12,
            borderRadius: 28,
            padding: '18px 58px',
            boxShadow: '10px 10px 0px #1E1B4B',
          }}
        >
          <div
            style={{
              fontFamily: FONT_BANGERS,
              fontSize: 72,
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
              fontSize: 22,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.12em',
              marginTop: 6,
            }}
          >
            NA ESTRADA DE 2026: A VIAGEM DO ANO
          </div>
        </div>
      </div>

      {/* Carreta 2 (Shirley) slightly behind lane */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={1.15}
        bannerText="CARRETA 2 • SHIRLEY NO COMANDO!"
        scale={0.82}
        style={{
          position: 'absolute',
          left: carreta2X,
          top: 500 + revPulse,
          zIndex: 12,
        }}
      />

      {/* Carreta 1 (Bruno with sunglasses) foreground lane */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={1.15}
        bannerText="CARRETA 1 • BRUNO TURBO 2026"
        scale={0.94}
        style={{
          position: 'absolute',
          left: carreta1X,
          top: 635 - revPulse,
          zIndex: 18,
        }}
      />

      {/* Double Horn Comic Onomatopoeia */}
      {frame >= 118 && frame <= 178 && (
        <div
          style={{
            position: 'absolute',
            left: 720,
            top: 410,
            zIndex: 35,
            transform: `scale(${spring({ frame: frame - 118, fps, config: { damping: 9, stiffness: 180 } })}) rotate(-8deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '5px solid #1E1B4B',
              borderRadius: 20,
              padding: '8px 26px',
              boxShadow: '6px 6px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 54,
              color: '#DC2626',
              letterSpacing: '0.06em',
            }}
          >
            FÓÓÓM! FÓÓÓM!
          </div>
        </div>
      )}

      {/* Driver quick banter */}
      {frame >= 85 && frame <= 185 && (
        <div style={{ position: 'absolute', left: 560, top: 345, zIndex: 32 }}>
          <ComicBubble
            text="Motor roncando! Partiu rodar 2026!"
            speaker="BRUNO & SHIRLEY"
            tailPosition="bottom-left"
            enterFrame={85}
            fontSize={24}
          />
        </div>
      )}

      {/* Fernanda Papa-Léguas Gag crossing in supersonic speed */}
      <FernandaRunner
        startFrame={195}
        durationFrames={125}
        direction="left-to-right"
        y={745}
        propItem="clipboard"
        quote="Vamo, gente, que o ano tá apertado!"
      />

      {/* Bottom Episode Pill */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 44,
          zIndex: 30,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          border: '3px solid #FACC15',
          borderRadius: 999,
          padding: '6px 20px',
          fontFamily: FONT_FREDOKA,
          fontSize: 20,
          fontWeight: 600,
          color: '#FEF08A',
        }}
      >
        EP. 01 • LARGADA DA EQUIPE
      </div>
    </AbsoluteFill>
  );
};
