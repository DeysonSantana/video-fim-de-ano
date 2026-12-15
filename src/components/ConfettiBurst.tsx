import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';

export interface ConfettiBurstProps {
  startFrame?: number;
  durationFrames?: number;
  count?: number;
  originX?: number;
  originY?: number;
  mode?: 'confetti' | 'fireworks' | 'hearts' | 'stars' | 'foam';
  colors?: string[];
  spread?: number;
  seed?: string;
}

const DEFAULT_COLORS = ['#EF4444', '#FACC15', '#22C55E', '#38BDF8', '#EC4899', '#A855F7'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
  startFrame = 0,
  durationFrames = 120,
  count = 40,
  originX = 960,
  originY = 400,
  mode = 'confetti',
  colors = DEFAULT_COLORS,
  spread = 520,
  seed = 'burst',
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;

  if (local < 0 || local > durationFrames) {
    return null;
  }

  const t = local / durationFrames;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 48 }}>
      <svg viewBox="0 0 1920 1080" className="w-full h-full block">
        {Array.from({ length: count }).map((_, i) => {
          const r1 = random(`${seed}-a-${i}`);
          const r2 = random(`${seed}-b-${i}`);
          const r3 = random(`${seed}-c-${i}`);
          const color = colors[i % colors.length];

          if (mode === 'fireworks') {
            const angle = r1 * Math.PI * 2;
            const dist = (60 + r2 * spread) * Math.pow(t, 0.55);
            const px = originX + Math.cos(angle) * dist;
            const py = originY + Math.sin(angle) * dist + t * t * 140;
            const op = interpolate(t, [0, 0.15, 0.8, 1], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <g key={i} opacity={op}>
                <line
                  x1={px - Math.cos(angle) * 18}
                  y1={py - Math.sin(angle) * 18}
                  x2={px}
                  y2={py}
                  stroke={color}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx={px} cy={py} r={4 + r3 * 4} fill={color} />
              </g>
            );
          }

          if (mode === 'hearts') {
            const px = originX + (r1 - 0.5) * spread;
            const py = originY - t * (260 + r2 * 220) + Math.sin(t * 8 + i) * 18;
            const sc = 0.65 + r3 * 0.7;
            const op = interpolate(t, [0, 0.15, 0.75, 1], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <g key={i} transform={`translate(${px}, ${py}) scale(${sc})`} opacity={op}>
                <path
                  d="M0 8 C-14 -4 -22 10 0 26 C22 10 14 -4 0 8 Z"
                  fill={i % 2 === 0 ? '#FB7185' : '#EC4899'}
                  stroke="#1E1B4B"
                  strokeWidth="2.5"
                />
              </g>
            );
          }

          if (mode === 'foam') {
            const px = originX + (r1 - 0.5) * spread * 2.2;
            const py = originY + (r2 - 0.5) * 680;
            const grow = interpolate(t, [0, 0.25, 0.75, 1], [0.2, 1.25, 1.25, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const radius = (42 + r3 * 78) * grow;
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r={radius}
                fill={i % 3 === 0 ? '#E0F2FE' : '#FFFFFF'}
                stroke="#38BDF8"
                strokeWidth="4"
                opacity="0.93"
              />
            );
          }

          if (mode === 'stars') {
            const angle = r1 * Math.PI * 2;
            const dist = (40 + r2 * spread) * t;
            const px = originX + Math.cos(angle) * dist;
            const py = originY + Math.sin(angle) * dist;
            const op = interpolate(t, [0, 0.2, 0.8, 1], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <g
                key={i}
                transform={`translate(${px}, ${py}) rotate(${local * 8 * (r3 - 0.5)}) scale(${0.6 + r3 * 0.7})`}
                opacity={op}
              >
                <polygon
                  points="0,-16 5,-5 16,-4 8,4 10,16 0,10 -10,16 -8,4 -16,-4 -5,-5"
                  fill={color}
                  stroke="#1E1B4B"
                  strokeWidth="2"
                />
              </g>
            );
          }

          // Default: confetti
          const vx = (r1 - 0.5) * spread * 2;
          const vy = -240 - r2 * 260;
          const px = originX + vx * t + Math.sin(local * 0.2 + i) * 18;
          const py = originY + vy * t + 950 * t * t;
          const rot = local * (8 + r3 * 14) * (i % 2 === 0 ? 1 : -1);
          const op = interpolate(t, [0, 0.08, 0.85, 1], [0, 1, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <rect
              key={i}
              x={px}
              y={py}
              width={14 + r3 * 8}
              height={8 + r1 * 6}
              rx="2"
              fill={color}
              stroke="#1E1B4B"
              strokeWidth="1.5"
              opacity={op}
              transform={`rotate(${rot} ${px} ${py})`}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
