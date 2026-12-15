import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export interface ComicBubbleProps {
  text: string;
  speaker?: string;
  tailPosition?: 'bottom-left' | 'bottom-right' | 'left' | 'right' | 'top-left' | 'none';
  variant?: 'speech' | 'shout' | 'dramatic';
  enterFrame?: number;
  fontSize?: number;
  maxWidth?: number;
  style?: React.CSSProperties;
}

export const ComicBubble: React.FC<ComicBubbleProps> = ({
  text,
  speaker,
  tailPosition = 'bottom-left',
  variant = 'speech',
  enterFrame = 0,
  fontSize = 28,
  maxWidth = 460,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  const isShout = variant === 'shout';
  const isDramatic = variant === 'dramatic';

  const bgColor = isDramatic ? '#FEF08A' : isShout ? '#FFFBEB' : '#FFFFFF';
  const speakerBg = isDramatic ? '#DC2626' : isShout ? '#F97316' : '#2563EB';

  return (
    <div
      style={{
        position: 'relative',
        maxWidth,
        transform: `scale(${scale})`,
        transformOrigin:
          tailPosition === 'bottom-right'
            ? 'bottom right'
            : tailPosition === 'left'
              ? 'left center'
              : 'bottom left',
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          backgroundColor: bgColor,
          border: '5px solid #1E1B4B',
          borderRadius: isShout ? 26 : 30,
          padding: speaker ? '24px 26px 18px 26px' : '18px 24px',
          boxShadow: '7px 7px 0px #1E1B4B',
        }}
      >
        {speaker && (
          <div
            style={{
              position: 'absolute',
              top: -18,
              left: 20,
              backgroundColor: speakerBg,
              color: '#FFFFFF',
              border: '3.5px solid #1E1B4B',
              borderRadius: 999,
              padding: '2px 14px',
              fontFamily: FONT_BANGERS,
              fontSize: 20,
              letterSpacing: '0.07em',
              boxShadow: '3px 3px 0px #1E1B4B',
            }}
          >
            {speaker}
          </div>
        )}

        <div
          style={{
            fontFamily: isDramatic ? FONT_BANGERS : FONT_FREDOKA,
            fontSize,
            fontWeight: isDramatic ? 400 : 700,
            color: '#1E1B4B',
            lineHeight: 1.18,
            letterSpacing: isDramatic ? '0.04em' : 'normal',
            textAlign: isDramatic ? 'center' : 'left',
          }}
        >
          {text}
        </div>
      </div>

      {/* Tail SVG */}
      {tailPosition === 'bottom-left' && (
        <svg
          width="42"
          height="32"
          viewBox="0 0 42 32"
          style={{ position: 'relative', left: 38, top: -6, display: 'block' }}
        >
          <polygon
            points="6,0 36,0 4,30"
            fill={bgColor}
            stroke="#1E1B4B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <line x1="8" y1="0" x2="34" y2="0" stroke={bgColor} strokeWidth="8" />
        </svg>
      )}
      {tailPosition === 'bottom-right' && (
        <svg
          width="42"
          height="32"
          viewBox="0 0 42 32"
          style={{ position: 'relative', marginLeft: 'auto', right: 38, top: -6, display: 'block' }}
        >
          <polygon
            points="6,0 36,0 38,30"
            fill={bgColor}
            stroke="#1E1B4B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <line x1="8" y1="0" x2="34" y2="0" stroke={bgColor} strokeWidth="8" />
        </svg>
      )}
      {tailPosition === 'left' && (
        <svg
          width="32"
          height="36"
          viewBox="0 0 32 36"
          style={{ position: 'absolute', left: -26, top: '38%' }}
        >
          <polygon
            points="32,4 32,32 2,18"
            fill={bgColor}
            stroke="#1E1B4B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <line x1="31" y1="6" x2="31" y2="30" stroke={bgColor} strokeWidth="8" />
        </svg>
      )}
    </div>
  );
};
