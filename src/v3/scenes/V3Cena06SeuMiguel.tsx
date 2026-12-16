import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { ComicBubble } from '../../components/ComicBubble';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { V3Character } from '../components/V3Character';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

const DAYS_OF_WEEK = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];

export const V3Cena06SeuMiguel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const miguelBoarded = frame >= 200 && frame < 355;
  const miguelExited = frame >= 355;

  const miguelX =
    frame < 200
      ? interpolate(frame, [20, 175], [1480, 760], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : frame >= 355
        ? interpolate(frame, [355, 440], [760, 1260], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 760;

  const calendarVisible = frame >= 220 && frame <= 365;
  const calendarScale = spring({
    frame: Math.max(0, frame - 220),
    fps,
    config: { damping: 11, stiffness: 145 },
  });
  const tornIndex = Math.min(6, Math.max(0, Math.floor((frame - 245) / 11)));

  return (
    <AbsoluteFill>
      <Sequence from={360} durationInFrames={24}>
        <SafeAudio category="sfx" name="record_scratch" volume={0.9} />
      </Sequence>
      <Sequence from={410} durationInFrames={160}>
        <SafeAudio category="falas" name="seu_miguel" volume={1} />
      </Sequence>
      <Sequence from={465} durationInFrames={90}>
        <SafeAudio category="sfx" name="trombone" volume={0.95} />
      </Sequence>
      <Sequence from={530} durationInFrames={120}>
        <SafeAudio category="sfx" name="risadas" volume={0.85} />
      </Sequence>

      <SenacRoadBackdrop
        theme="day"
        panSpeed={0}
        showCarreta
        carretaX={120}
        carretaY={585}
        carretaScale={0.68}
        carretaLabel="CARRETA CASTRO ALVES • PONTO CENTRAL"
        carretaAccent="castro-alves"
      />

      <SenacSignPlate
        eyebrow="JUNHO / JULHO"
        headlineTop="O RETORNO RELÂMPAGO DE SEU MIGUEL"
        enterFrame={4}
      />

      <ConfettiBurst startFrame={25} durationFrames={150} count={45} originX={560} originY={460} spread={620} seed="v3-miguel" />

      {!miguelBoarded && (
        <div
          style={{
            position: 'absolute',
            left: miguelX,
            bottom: 36,
            zIndex: 25,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 16,
          }}
        >
          <V3Character id="miguel" pose={miguelExited ? 'sassy' : 'corpo'} height={540} label="Seu Miguel" />
          <svg viewBox="0 0 90 90" style={{ width: 92, height: 92 }}>
            <rect x="30" y="6" width="30" height="16" rx="5" fill="none" stroke="#0B2241" strokeWidth="6" />
            <rect x="10" y="20" width="70" height="58" rx="10" fill="#B45309" stroke="#0B2241" strokeWidth="5" />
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
              width: 340,
              backgroundColor: '#FFFFFF',
              border: '6px solid #0B2241',
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: '12px 12px 0px #0B2241',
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
                borderBottom: '5px solid #0B2241',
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
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 96, color: '#0B2241', lineHeight: 1 }}>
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
              border: '6px solid #0B2241',
              borderRadius: 20,
              padding: '8px 28px',
              boxShadow: '8px 8px 0px #0B2241',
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
