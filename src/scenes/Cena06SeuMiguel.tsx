import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SafePhoto } from '../components/SafePhoto';
import { ComicBubble } from '../components/ComicBubble';
import { SafeAudio } from '../components/SafeAudio';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

const DAYS_OF_WEEK = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];

export const Cena06SeuMiguel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline:
  // 0..145: Carreta parked at bus stop. Seu Miguel smiles with suitcase, team throws confetti, he boards.
  // 150..210: Giant wall calendar pops up and tears 7 pages in ~1.2s!
  // 220..450: Door opens at the SAME stop. Seu Miguel steps out with same suitcase, looks at camera:
  //           "Vou precisar me desafastar novamente." + Trombone + Sitcom Laughs!

  const miguelBoarded = frame >= 120 && frame < 225;
  const miguelExited = frame >= 225;

  const miguelX =
    frame < 120
      ? interpolate(frame, [15, 110], [1280, 760], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : frame >= 225
        ? interpolate(frame, [225, 290], [760, 1210], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 760;

  const calendarVisible = frame >= 140 && frame <= 235;
  const calendarScale = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 10, stiffness: 160 },
  });

  // 7 sheets torn in ~35 frames (frames 155..195)
  const tornIndex = Math.min(6, Math.max(0, Math.floor((frame - 155) / 5)));

  const miguelZoom =
    frame >= 290
      ? spring({
          frame: frame - 290,
          fps,
          config: { damping: 11, stiffness: 140 },
        })
      : 0;

  return (
    <AbsoluteFill>
      <RoadBackground speed={0} theme="day" />

      {/* SFX */}
      <Sequence from={255} durationInFrames={130}>
        <SafeAudio category="falas" name="seu_miguel" volume={1} />
      </Sequence>
      <Sequence from={305} durationInFrames={90}>
        <SafeAudio category="sfx" name="trombone" volume={0.95} />
      </Sequence>
      <Sequence from={345} durationInFrames={105}>
        <SafeAudio category="sfx" name="risadas" volume={0.85} />
      </Sequence>

      <RoadSign
        month="JUNHO / JULHO"
        title="O RETORNO RELÂMPAGO DE SEU MIGUEL"
        subtitle="Uma semana que durou 1 segundo na linha do tempo"
        variant="milestone"
        enterFrame={4}
      />

      {/* Welcome Confetti when Seu Miguel arrives */}
      <ConfettiBurst
        startFrame={20}
        durationFrames={105}
        count={42}
        originX={540}
        originY={520}
        spread={620}
        seed="miguel-welcome"
      />

      {/* Carreta parked at the exact same stop the whole time */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={0}
        passengers={
          miguelBoarded
            ? [{ id: 'miguel', label: 'Seu Miguel' }]
            : [{ id: 'thaise', label: 'Equipe' }]
        }
        bannerText="PONTO CENTRAL • EMBARQUE & DESEMBARQUE"
        scale={0.95}
        style={{
          position: 'absolute',
          left: 220,
          top: 615,
          zIndex: 18,
        }}
      />

      {/* Seu Miguel with Suitcase */}
      {!miguelBoarded && (
        <div
          style={{
            position: 'absolute',
            left: miguelX,
            top: 560,
            zIndex: 25,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 10,
            transform: `scale(${1 + miguelZoom * 0.28})`,
            transformOrigin: 'center bottom',
          }}
        >
          <div className="flex flex-col items-center">
            <SafePhoto
              characterId="miguel"
              variant="avatar"
              style={{
                width: 165,
                height: 165,
                border: '6px solid #1E1B4B',
                boxShadow: '7px 7px 0px #1E1B4B',
              }}
            />
            <div
              style={{
                marginTop: -12,
                backgroundColor: '#7C3AED',
                color: '#FEF08A',
                border: '3.5px solid #1E1B4B',
                borderRadius: 999,
                padding: '2px 16px',
                fontFamily: FONT_BANGERS,
                fontSize: 26,
              }}
            >
              SEU MIGUEL
            </div>
          </div>

          {/* Cartoon Suitcase */}
          <svg viewBox="0 0 90 90" style={{ width: 88, height: 88 }}>
            <rect x="30" y="6" width="30" height="16" rx="5" fill="none" stroke="#1E1B4B" strokeWidth="6" />
            <rect x="10" y="20" width="70" height="58" rx="10" fill="#B45309" stroke="#1E1B4B" strokeWidth="5" />
            <line x1="28" y1="22" x2="28" y2="76" stroke="#FACC15" strokeWidth="6" />
            <line x1="62" y1="22" x2="62" y2="76" stroke="#FACC15" strokeWidth="6" />
          </svg>
        </div>
      )}

      {/* Giant Wall Calendar Tearing 7 Days in 1 Second */}
      {calendarVisible && (
        <div
          style={{
            position: 'absolute',
            right: 95,
            top: 85,
            zIndex: 40,
            transform: `scale(${calendarScale})`,
          }}
        >
          <div
            style={{
              width: 290,
              backgroundColor: '#FFFFFF',
              border: '6px solid #1E1B4B',
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '10px 10px 0px #1E1B4B',
            }}
          >
            <div
              style={{
                backgroundColor: '#DC2626',
                color: '#FFFFFF',
                padding: '10px 0',
                textAlign: 'center',
                fontFamily: FONT_BANGERS,
                fontSize: 34,
                borderBottom: '5px solid #1E1B4B',
              }}
            >
              CALENDÁRIO 2026
            </div>
            <div
              style={{
                height: 210,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#FEF9C3',
              }}
            >
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 82, color: '#1E1B4B', lineHeight: 1 }}>
                {DAYS_OF_WEEK[tornIndex]}
              </div>
              <div style={{ fontFamily: FONT_FREDOKA, fontSize: 22, fontWeight: 700, color: '#DC2626' }}>
                7 DIAS DEPOIS...
              </div>
            </div>
          </div>

          {/* Flying torn pages */}
          {frame >= 155 && frame <= 215 && (
            <div
              style={{
                position: 'absolute',
                top: 90 - ((frame - 155) * 4) % 90,
                left: -120 - ((frame - 155) * 6) % 160,
                transform: `rotate(${(frame - 155) * -14}deg)`,
                width: 110,
                height: 90,
                backgroundColor: '#FFFFFF',
                border: '4px solid #1E1B4B',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_BANGERS,
                fontSize: 28,
                color: '#DC2626',
              }}
            >
              {DAYS_OF_WEEK[Math.max(0, tornIndex - 1)]}
            </div>
          )}
        </div>
      )}

      {/* Fourth-Wall Sitcom Speech Bubble */}
      {miguelExited && frame >= 265 && (
        <div style={{ position: 'absolute', left: 960, top: 270, zIndex: 42 }}>
          <ComicBubble
            text="Vou precisar me desafastar novamente."
            speaker="SEU MIGUEL"
            variant="dramatic"
            tailPosition="bottom-left"
            enterFrame={265}
            fontSize={40}
            maxWidth={540}
          />
        </div>
      )}

      {/* Trombone Womp Womp Womp Visual */}
      {frame >= 310 && (
        <div
          style={{
            position: 'absolute',
            left: 1120,
            top: 155,
            zIndex: 44,
            transform: `rotate(-8deg) scale(${spring({ frame: frame - 310, fps, config: { damping: 9, stiffness: 160 } })})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '5px solid #1E1B4B',
              borderRadius: 18,
              padding: '6px 24px',
              boxShadow: '6px 6px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 40,
              color: '#7C3AED',
            }}
          >
            🎺 WOMP, WOMP, WOMP!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
