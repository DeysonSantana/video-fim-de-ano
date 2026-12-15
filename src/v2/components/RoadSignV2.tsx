import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export interface RoadSignV2Props {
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

export const RoadSignV2: React.FC<RoadSignV2Props> = ({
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
    config: { damping: 13, stiffness: 120 },
  });

  const palette = SIGN_STYLES[variant];

  const posStyle: React.CSSProperties =
    position === 'top-center'
      ? { top: 22, left: '50%', transform: `translateX(-50%) scale(${progress})` }
      : position === 'top-right'
        ? { top: 22, right: 44, transform: `scale(${progress})` }
        : { top: 22, left: 44, transform: `scale(${progress})` };

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 35,
        transformOrigin: 'top center',
        ...posStyle,
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: palette.bg,
          border: '6px solid #1E1B4B',
          outline: `4px solid ${palette.border}`,
          outlineOffset: -10,
          borderRadius: 22,
          padding: '14px 32px 16px 32px',
          boxShadow: '9px 9px 0px #1E1B4B',
          maxWidth: 1180,
        }}
      >
        <div className="flex items-center gap-4">
          <span
            style={{
              backgroundColor: palette.badgeBg,
              color: palette.badgeText,
              border: '3.5px solid #1E1B4B',
              borderRadius: 999,
              padding: '4px 20px',
              fontFamily: FONT_BANGERS,
              fontSize: 34,
              letterSpacing: '0.07em',
              whiteSpace: 'nowrap',
            }}
          >
            {month}
          </span>
          <span
            style={{
              fontFamily: FONT_BANGERS,
              fontSize: 48,
              color: palette.textColor,
              letterSpacing: '0.04em',
              lineHeight: 1.05,
              textShadow: variant === 'warning' ? 'none' : '3px 3px 0px #1E1B4B',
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
              fontSize: 25,
              fontWeight: 700,
              color: palette.textColor,
              opacity: 0.96,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
