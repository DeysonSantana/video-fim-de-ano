import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { SafePhoto } from '../../components/SafePhoto';
import { ComicBubble } from '../../components/ComicBubble';
import { SafeAudio } from '../../components/SafeAudio';
import { RoadSignV2 } from '../components/RoadSignV2';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

const DAYS_OF_WEEK = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];

export const Cena06SeuMiguelV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slower 660-frame pacing:
  // 0..220: Seu Miguel arrives smiling with suitcase, team throws confetti, he boards
  // 220..355: Giant calendar tears 7 days
  // 355..660: Door opens at SAME stop, Seu Miguel steps down with suitcase & breaks 4th wall

  const miguelBoarded = frame >= 200 && frame < 355;
  const miguelExited = frame >= 355;

  const miguelX =
    frame < 200
      ? interpolate(frame, [20, 175], [1340, 760], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : frame >= 355
        ? interpolate(frame, [355, 440], [760, 1180], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 760;

  const calendarVisible = frame >= 220 && frame <= 365;
  const calendarScale = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: { damping: 11, stiffness: 145 },
  });

  const tornIndex = Math.min(6, Math.max(0, Math.floor((frame - 245) / 11)));

  const miguelZoom =
    frame >= 430
      ? spring({
          frame: frame - 430,
          fps,
          config: { damping: 12, stiffness: 130 },
        })
      : 0;

  return (
    <AbsoluteFill>
      <RoadBackground speed={0} theme="day" />

      <Sequence from={410} durationInFrames={160}>
        <SafeAudio category="falas" name="seu_miguel" volume={1} />
      </Sequence>
      <Sequence from={465} durationInFrames={90}>
        <SafeAudio category="sfx" name="trombone" volume={0.95} />
      </Sequence>
      <Sequence from={530} durationInFrames={120}>
        <SafeAudio category="sfx" name="risadas" volume={0.85} />
      </Sequence>

      <RoadSignV2
        month="JUNHO / JULHO"
        title="O RETORNO RELÂMPAGO DE SEU MIGUEL"
        subtitle="Uma semana que durou um piscar de olhos!"
        variant="milestone"
        enterFrame={4}
      />

      <ConfettiBurst
        startFrame={25}
        durationFrames={160}
        count={48}
        originX={540}
        originY={500}
        spread={640}
        seed="miguel-v2"
      />

      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={0}
        routeBadge="CARRETA CASTRO ALVES"
        passengers={
          miguelBoarded
            ? [{ id: 'miguel', label: 'Seu Miguel' }]
            : [{ id: 'thaise', label: 'Equipe' }]
        }
        bannerText="CARRETA CASTRO ALVES • PONTO CENTRAL"
        scale={0.95}
        style={{ position: 'absolute', left: 210, top: 615, zIndex: 18 }}
      />

      {!miguelBoarded && (
        <div
          style={{
            position: 'absolute',
            left: miguelX,
            top: 540,
            zIndex: 25,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 12,
            transform: `scale(${1 + miguelZoom * 0.25})`,
            transformOrigin: 'center bottom',
          }}
        >
          <div className="flex flex-col items-center">
            <SafePhoto
              characterId="miguel"
              variant="avatar"
              style={{
                width: 180,
                height: 180,
                border: '6px solid #1E1B4B',
                boxShadow: '8px 8px 0px #1E1B4B',
              }}
            />
            <div
              style={{
                marginTop: -14,
                backgroundColor: '#7C3AED',
                color: '#FEF08A',
                border: '4px solid #1E1B4B',
                borderRadius: 999,
                padding: '3px 20px',
                fontFamily: FONT_BANGERS,
                fontSize: 30,
              }}
            >
              SEU MIGUEL
            </div>
          </div>

          <svg viewBox="0 0 90 90" style={{ width: 92, height: 92 }}>
            <rect x="30" y="6" width="30" height="16" rx="5" fill="none" stroke="#1E1B4B" strokeWidth="6" />
            <rect x="10" y="20" width="70" height="58" rx="10" fill="#B45309" stroke="#1E1B4B" strokeWidth="5" />
            <line x1="28" y1="22" x2="28" y2="76" stroke="#FACC15" strokeWidth="6" />
            <line x1="62" y1="22" x2="62" y2="76" stroke="#FACC15" strokeWidth="6" />
          </svg>
        </div>
      )}

      {calendarVisible && (
        <div
          style={{
            position: 'absolute',
            right: 95,
            top: 120,
            zIndex: 40,
            transform: `scale(${calendarScale})`,
          }}
        >
          <div
            style={{
              width: 330,
              backgroundColor: '#FFFFFF',
              border: '6px solid #1E1B4B',
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: '12px 12px 0px #1E1B4B',
            }}
          >
            <div
              style={{
                backgroundColor: '#DC2626',
                color: '#FFFFFF',
                padding: '12px 0',
                textAlign: 'center',
                fontFamily: FONT_BANGERS,
                fontSize: 38,
                borderBottom: '5px solid #1E1B4B',
              }}
            >
              CALENDÁRIO 2026
            </div>
            <div
              style={{
                height: 230,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#FEF9C3',
              }}
            >
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 96, color: '#1E1B4B', lineHeight: 1 }}>
                {DAYS_OF_WEEK[tornIndex]}
              </div>
              <div style={{ fontFamily: FONT_FREDOKA, fontSize: 26, fontWeight: 700, color: '#DC2626' }}>
                7 DIAS DEPOIS...
              </div>
            </div>
          </div>
        </div>
      )}

      {miguelExited && frame >= 410 && (
        <div style={{ position: 'absolute', left: 940, top: 270, zIndex: 42 }}>
          <ComicBubble
            text="Vou precisar me desafastar novamente."
            speaker="SEU MIGUEL"
            variant="dramatic"
            tailPosition="bottom-left"
            enterFrame={410}
            fontSize={48}
            maxWidth={640}
          />
        </div>
      )}

      {frame >= 468 && (
        <div
          style={{
            position: 'absolute',
            left: 1140,
            top: 140,
            zIndex: 44,
            transform: `rotate(-7deg) scale(${spring({ frame: frame - 468, fps, config: { damping: 10, stiffness: 150 } })})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '6px solid #1E1B4B',
              borderRadius: 20,
              padding: '8px 28px',
              boxShadow: '8px 8px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 48,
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
