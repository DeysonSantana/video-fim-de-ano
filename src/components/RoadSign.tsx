import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export interface RoadSignProps {
  month: string;
  title: string;
  subtitle?: string;
  variant?: 'highway' | 'warning' | 'festive' | 'milestone';
  enterFrame?: number;
  position?: 'top-left' | 'top-right' | 'top-center';
  style?: React.CSSProperties;
}

const SIGN_STYLES = {
  highway: {
    bg: '#15803D',
    border: '#FFFFFF',
    badgeBg: '#FACC15',
    badgeText: '#1E1B4B',
    textColor: '#FFFFFF',
  },
  warning: {
    bg: '#FACC15',
    border: '#1E1B4B',
    badgeBg: '#DC2626',
    badgeText: '#FFFFFF',
    textColor: '#1E1B4B',
  },
  festive: {
    bg: '#BE123C',
    border: '#FDE047',
    badgeBg: '#16A34A',
    badgeText: '#FFFFFF',
    textColor: '#FFFFFF',
  },
  milestone: {
    bg: '#1D4ED8',
    border: '#FDE047',
    badgeBg: '#FACC15',
    badgeText: '#1E1B4B',
    textColor: '#FFFFFF',
  },
};

export const RoadSign: React.FC<RoadSignProps> = ({
  month,
  title,
  subtitle,
  variant = 'highway',
  enterFrame = 0,
  position = 'top-left',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  const palette = SIGN_STYLES[variant];
  const wobble = Math.sin(Math.max(0, frame - enterFrame) * 0.25) * (1 - progress) * 12;

  const posStyle: React.CSSProperties =
    position === 'top-center'
      ? { top: 28, left: '50%', transform: `translateX(-50%) scale(${progress}) rotate(${wobble}deg)` }
      : position === 'top-right'
        ? { top: 28, right: 44, transform: `scale(${progress}) rotate(${wobble}deg)` }
        : { top: 28, left: 44, transform: `scale(${progress}) rotate(${wobble}deg)` };

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 30,
        transformOrigin: 'top center',
        ...posStyle,
        ...style,
      }}
    >
      {/* Steel Sign Posts */}
      <div className="flex justify-around px-10 -mb-2">
        <div
          style={{
            width: 14,
            height: 22,
            backgroundColor: '#94A3B8',
            border: '3px solid #1E1B4B',
          }}
        />
        <div
          style={{
            width: 14,
            height: 22,
            backgroundColor: '#94A3B8',
            border: '3px solid #1E1B4B',
          }}
        />
      </div>

      {/* Sign Board */}
      <div
        style={{
          backgroundColor: palette.bg,
          border: `6px solid #1E1B4B`,
          outline: `4px solid ${palette.border}`,
          outlineOffset: -10,
          borderRadius: 20,
          padding: '14px 28px 16px 28px',
          boxShadow: '8px 8px 0px #1E1B4B',
          minWidth: 320,
          maxWidth: 640,
        }}
      >
        <div className="flex items-center gap-3">
          <span
            style={{
              backgroundColor: palette.badgeBg,
              color: palette.badgeText,
              border: '3px solid #1E1B4B',
              borderRadius: 999,
              padding: '2px 14px',
              fontFamily: FONT_BANGERS,
              fontSize: 26,
              letterSpacing: '0.07em',
              whiteSpace: 'nowrap',
            }}
          >
            {month}
          </span>
          <span
            style={{
              fontFamily: FONT_BANGERS,
              fontSize: 38,
              color: palette.textColor,
              letterSpacing: '0.04em',
              lineHeight: 1.05,
              textShadow: variant === 'warning' ? 'none' : '2px 2px 0px #1E1B4B',
            }}
          >
            {title}
          </span>
        </div>
        {subtitle && (
          <div
            style={{
              marginTop: 4,
              fontFamily: FONT_FREDOKA,
              fontSize: 20,
              fontWeight: 600,
              color: palette.textColor,
              opacity: 0.95,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
