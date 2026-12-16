import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { SenacRoadBackdrop, V3RoadTheme } from './SenacRoadBackdrop';
import { V3Character, V3Pose } from './V3Character';
import { FONT_FREDOKA, FONT_MONTSERRAT } from '../../utils/fonts';

export interface CharacterHostBeatProps {
  characterId: string;
  pose1?: V3Pose;
  pose2?: V3Pose;
  poseSwitchFrame?: number;
  pfBadge?: boolean;
  speakerTag: string;
  headline: string;
  subtext?: string;
  theme?: V3RoadTheme;
  carretaLabel?: string;
  carretaAccent?: 'taperoa' | 'castro-alves';
  showCarreta?: boolean;
}

export const CharacterHostBeat: React.FC<CharacterHostBeatProps> = ({
  characterId,
  pose1 = 'wave',
  pose2 = 'explain',
  poseSwitchFrame = 65,
  pfBadge = false,
  speakerTag,
  headline,
  subtext,
  theme = 'day',
  carretaLabel,
  carretaAccent = 'taperoa',
  showCarreta = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const charIn = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  const bubbleIn = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 12, stiffness: 135 },
  });

  const activePose = frame >= poseSwitchFrame ? pose2 : pose1;
  const charX = interpolate(charIn, [0, 1], [-180, 65]);

  return (
    <AbsoluteFill>
      {/* Speech bubble pop SFX */}
      <Sequence from={8} durationInFrames={18}>
        <SafeAudio category="sfx" name="pop" volume={0.65} />
      </Sequence>
      {/* Funny PF siren SFX whenever Agente Fernanda appears */}
      {pfBadge && (
        <Sequence from={2} durationInFrames={32}>
          <SafeAudio category="sfx" name="sirene_pf" volume={0.55} />
        </Sequence>
      )}
      <SenacRoadBackdrop
        theme={theme}
        panSpeed={0.35}
        showCarreta={showCarreta}
        carretaX={960}
        carretaY={620}
        carretaScale={0.54}
        carretaLabel={carretaLabel}
        carretaAccent={carretaAccent}
      />

      {/* Soft dark vignette behind bubble for contrast */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(11,34,65,0.18) 0%, rgba(11,34,65,0) 60%)',
          pointerEvents: 'none',
        }}
      />

      {/* Illustrated Character on Bottom-Left */}
      <div
        style={{
          position: 'absolute',
          left: charX,
          bottom: 0,
          zIndex: 24,
        }}
      >
        <V3Character id={characterId} pose={activePose} height={770} pfBadge={pfBadge} />
      </div>

      {/* Clean Broadcast Rounded Speech Bubble */}
      <div
        style={{
          position: 'absolute',
          left: 690,
          top: 135,
          zIndex: 30,
          maxWidth: 1120,
          transform: `scale(${0.86 + bubbleIn * 0.14})`,
          opacity: bubbleIn,
          transformOrigin: 'left center',
        }}
      >
        <div
          style={{
            position: 'relative',
            backgroundColor: '#FFFFFF',
            border: '5px solid #0B2241',
            borderRadius: 36,
            padding: '34px 48px 36px 48px',
            boxShadow: '0 22px 46px rgba(11, 34, 65, 0.35)',
          }}
        >
          {/* Speaker Tag Pill */}
          <div
            style={{
              display: 'inline-block',
              backgroundColor: pfBadge ? '#0F172A' : '#FEF3C7',
              color: pfBadge ? '#FACC15' : '#D97706',
              border: pfBadge ? '3px solid #FACC15' : '2.5px solid #F59E0B',
              borderRadius: 999,
              padding: '6px 22px',
              fontFamily: FONT_MONTSERRAT,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            {speakerTag}
          </div>

          <div
            style={{
              fontFamily: FONT_MONTSERRAT,
              fontSize: 58,
              fontWeight: 800,
              color: '#0B2241',
              lineHeight: 1.1,
            }}
          >
            {headline}
          </div>

          {subtext && (
            <div
              style={{
                marginTop: 14,
                fontFamily: FONT_FREDOKA,
                fontSize: 32,
                fontWeight: 600,
                color: '#334155',
                lineHeight: 1.25,
              }}
            >
              {subtext}
            </div>
          )}

          {/* Clean Left Speech Pointer */}
          <svg
            width="58"
            height="48"
            viewBox="0 0 58 48"
            style={{ position: 'absolute', left: -46, bottom: 52 }}
          >
            <polygon
              points="58,4 58,44 4,28"
              fill="#FFFFFF"
              stroke="#0B2241"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <line x1="56" y1="7" x2="56" y2="41" stroke="#FFFFFF" strokeWidth="8" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
