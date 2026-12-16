import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_MONTSERRAT } from '../../utils/fonts';

export interface SenacSignPlateProps {
  eyebrow: string;
  headlineTop: string;
  headlineBottom?: string;
  enterFrame?: number;
  style?: React.CSSProperties;
}

export const SenacSignPlate: React.FC<SenacSignPlateProps> = ({
  eyebrow,
  headlineTop,
  headlineBottom,
  enterFrame = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        top: 54,
        zIndex: 30,
        transform: `translateX(${(1 - progress) * -80}px) scale(${0.92 + progress * 0.08})`,
        opacity: progress,
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: '#0B2241',
          border: '3px solid #F59E0B',
          outline: '6px solid #0B2241',
          borderRadius: 24,
          padding: '22px 44px',
          boxShadow: '0 16px 36px rgba(11, 34, 65, 0.45)',
          minWidth: 520,
          maxWidth: 1080,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONTSERRAT,
            fontSize: 22,
            fontWeight: 700,
            color: '#93C5FD',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 8,
            paddingBottom: 10,
            borderBottom: '2px solid rgba(245, 158, 11, 0.45)',
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: FONT_MONTSERRAT,
            fontSize: 64,
            fontWeight: 800,
            color: '#FBBF24',
            lineHeight: 1.04,
            letterSpacing: '0.02em',
          }}
        >
          {headlineTop}
        </div>
        {headlineBottom && (
          <div
            style={{
              fontFamily: FONT_MONTSERRAT,
              fontSize: 64,
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.06,
              letterSpacing: '0.02em',
            }}
          >
            {headlineBottom}
          </div>
        )}
      </div>
    </div>
  );
};
