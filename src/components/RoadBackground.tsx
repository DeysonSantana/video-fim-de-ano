import React from 'react';
import { AbsoluteFill, random, useCurrentFrame } from 'remotion';

export type RoadTheme = 'day' | 'sunset' | 'night' | 'festive';

export interface RoadBackgroundProps {
  speed?: number;
  travel?: number;
  theme?: RoadTheme;
  showSpeedLines?: boolean;
  roadsideExtras?: 'none' | 'sunflowers' | 'party';
}

const THEME_PALETTES: Record<
  RoadTheme,
  {
    skyTop: string;
    skyBottom: string;
    farHill: string;
    midHill: string;
    ground: string;
    asphalt: string;
    shoulder: string;
    cloud: string;
    cloudOpacity: number;
    sunColor: string;
    sunGlow: string;
    treeLeaf: string;
    treeLeafAlt: string;
  }
> = {
  day: {
    skyTop: '#0284C7',
    skyBottom: '#BAE6FD',
    farHill: '#60A5FA',
    midHill: '#34D399',
    ground: '#22C55E',
    asphalt: '#334155',
    shoulder: '#94A3B8',
    cloud: '#FFFFFF',
    cloudOpacity: 0.92,
    sunColor: '#FDE047',
    sunGlow: '#FEF08A',
    treeLeaf: '#16A34A',
    treeLeafAlt: '#15803D',
  },
  sunset: {
    skyTop: '#7C2D12',
    skyBottom: '#FDBA74',
    farHill: '#C084FC',
    midHill: '#A855F7',
    ground: '#65A30D',
    asphalt: '#3F3F46',
    shoulder: '#D6D3D1',
    cloud: '#FED7AA',
    cloudOpacity: 0.8,
    sunColor: '#FB923C',
    sunGlow: '#FDE047',
    treeLeaf: '#84CC16',
    treeLeafAlt: '#4D7C0F',
  },
  night: {
    skyTop: '#020617',
    skyBottom: '#1E1B4B',
    farHill: '#1E293B',
    midHill: '#0F172A',
    ground: '#064E3B',
    asphalt: '#1E293B',
    shoulder: '#475569',
    cloud: '#334155',
    cloudOpacity: 0.45,
    sunColor: '#FEF9C3',
    sunGlow: '#E0F2FE',
    treeLeaf: '#065F46',
    treeLeafAlt: '#047857',
  },
  festive: {
    skyTop: '#0F172A',
    skyBottom: '#312E81',
    farHill: '#3B0764',
    midHill: '#1E1B4B',
    ground: '#14532D',
    asphalt: '#1E293B',
    shoulder: '#64748B',
    cloud: '#DDD6FE',
    cloudOpacity: 0.55,
    sunColor: '#FEF08A',
    sunGlow: '#FDE047',
    treeLeaf: '#15803D',
    treeLeafAlt: '#DC2626',
  },
};

export const RoadBackground: React.FC<RoadBackgroundProps> = ({
  speed = 1,
  travel,
  theme = 'day',
  showSpeedLines = false,
  roadsideExtras = 'none',
}) => {
  const frame = useCurrentFrame();
  const palette = THEME_PALETTES[theme];
  const dist = travel !== undefined ? travel : frame * 12 * speed;

  const cloudShift = (dist * 0.12) % 2400;
  const farHillShift = (dist * 0.22) % 1920;
  const midHillShift = (dist * 0.42) % 1920;
  const poleShift = (dist * 0.85) % 480;
  const dashShift = (dist * 1.45) % 220;
  const extraShift = (dist * 0.95) % 360;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <svg
        viewBox="0 0 1920 1080"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`sky-${theme}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="100%" stopColor={palette.skyBottom} />
          </linearGradient>
          <linearGradient id={`asphalt-${theme}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.asphalt} />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="1920" height="780" fill={`url(#sky-${theme})`} />

        {/* Stars in night/festive themes */}
        {(theme === 'night' || theme === 'festive') && (
          <g>
            {Array.from({ length: 42 }).map((_, i) => {
              const sx = random(`star-x-${i}`) * 1900 + 10;
              const sy = random(`star-y-${i}`) * 440 + 20;
              const twinkle = 0.45 + 0.55 * Math.sin(frame * 0.12 + i * 1.7);
              const r = 2 + random(`star-r-${i}`) * 3;
              return (
                <circle
                  key={`star-${i}`}
                  cx={sx}
                  cy={sy}
                  r={r}
                  fill="#FEF9C3"
                  opacity={twinkle}
                />
              );
            })}
          </g>
        )}

        {/* Sun or Moon */}
        <g transform={theme === 'sunset' ? 'translate(1540, 420)' : 'translate(1620, 170)'}>
          <circle r="112" fill={palette.sunGlow} opacity="0.28" />
          <circle r="76" fill={palette.sunColor} stroke="#1E1B4B" strokeWidth="5" />
          {theme === 'night' && (
            <g fill="#E2E8F0" opacity="0.6">
              <circle cx="-20" cy="-14" r="12" />
              <circle cx="24" cy="18" r="9" />
              <circle cx="-8" cy="28" r="6" />
            </g>
          )}
        </g>

        {/* Cartoon Clouds */}
        <g opacity={palette.cloudOpacity}>
          {[0, 1].map((rep) => (
            <g key={`clouds-${rep}`} transform={`translate(${rep * 2400 - cloudShift}, 0)`}>
              {[
                { x: 180, y: 120, s: 1.05 },
                { x: 640, y: 190, s: 0.85 },
                { x: 1120, y: 105, s: 1.2 },
                { x: 1620, y: 215, s: 0.9 },
                { x: 2050, y: 145, s: 1.1 },
              ].map((c, idx) => (
                <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${c.s})`}>
                  <path
                    d="M-75 20 C-95 20 -95 -12 -65 -14 C-55 -48 -5 -52 12 -22 C35 -36 74 -20 68 8 C92 10 90 36 62 36 L-62 36 C-85 36 -85 20 -75 20 Z"
                    fill={palette.cloud}
                    stroke="#1E1B4B"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                </g>
              ))}
            </g>
          ))}
        </g>

        {/* Far Mountains (parallax layer 1) */}
        {[0, 1].map((rep) => (
          <g key={`far-${rep}`} transform={`translate(${rep * 1920 - farHillShift}, 0)`}>
            <path
              d="M0 640 L0 500 Q220 340 460 470 Q720 290 980 460 Q1240 310 1520 450 Q1740 340 1920 470 L1920 640 Z"
              fill={palette.farHill}
              stroke="#1E1B4B"
              strokeWidth="4"
            />
          </g>
        ))}

        {/* Mid Hills & Stylized Trees (parallax layer 2) */}
        {[0, 1].map((rep) => (
          <g key={`mid-${rep}`} transform={`translate(${rep * 1920 - midHillShift}, 0)`}>
            <path
              d="M0 710 L0 565 Q300 470 640 555 Q1020 465 1380 560 Q1680 485 1920 565 L1920 710 Z"
              fill={palette.midHill}
              stroke="#1E1B4B"
              strokeWidth="4"
            />
            {[140, 420, 790, 1110, 1460, 1780].map((tx, idx) => (
              <g key={idx} transform={`translate(${tx}, ${idx % 2 === 0 ? 545 : 535})`}>
                <rect
                  x="-10"
                  y="20"
                  width="20"
                  height="65"
                  rx="4"
                  fill="#78350F"
                  stroke="#1E1B4B"
                  strokeWidth="4"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="42"
                  fill={idx % 2 === 0 ? palette.treeLeaf : palette.treeLeafAlt}
                  stroke="#1E1B4B"
                  strokeWidth="4"
                />
                <circle
                  cx="-16"
                  cy="-12"
                  r="14"
                  fill="#FFFFFF"
                  opacity="0.16"
                />
              </g>
            ))}
          </g>
        ))}

        {/* Grass Verge */}
        <rect x="0" y="655" width="1920" height="90" fill={palette.ground} stroke="#1E1B4B" strokeWidth="4" />

        {/* Roadside extras: Sunflowers (Setembro Amarelo) or Party Posts */}
        {roadsideExtras === 'sunflowers' && (
          <g>
            {Array.from({ length: 7 }).map((_, i) => {
              const x = i * 360 - extraShift;
              return (
                <g key={`sf-${i}`} transform={`translate(${x}, 695)`}>
                  <path d="M0 30 L0 -18" stroke="#15803D" strokeWidth="6" strokeLinecap="round" />
                  <ellipse cx="-12" cy="6" rx="11" ry="6" fill="#22C55E" stroke="#1E1B4B" strokeWidth="2.5" />
                  {Array.from({ length: 8 }).map((__, p) => (
                    <ellipse
                      key={p}
                      cx="0"
                      cy="-32"
                      rx="6"
                      ry="13"
                      fill="#FACC15"
                      stroke="#1E1B4B"
                      strokeWidth="2"
                      transform={`rotate(${p * 45} 0 -20)`}
                    />
                  ))}
                  <circle cx="0" cy="-20" r="10" fill="#78350F" stroke="#1E1B4B" strokeWidth="3" />
                </g>
              );
            })}
          </g>
        )}

        {/* Power Poles & Wires */}
        <g>
          {Array.from({ length: 6 }).map((_, i) => {
            const px = i * 480 - poleShift;
            return (
              <g key={`pole-${i}`}>
                <path
                  d={`M ${px} 440 Q ${px + 240} 510 ${px + 480} 440`}
                  fill="none"
                  stroke="#1E1B4B"
                  strokeWidth="3"
                  opacity="0.65"
                />
                <rect
                  x={px - 7}
                  y="415"
                  width="14"
                  height="255"
                  rx="4"
                  fill="#92400E"
                  stroke="#1E1B4B"
                  strokeWidth="4"
                />
                <rect
                  x={px - 32}
                  y="432"
                  width="64"
                  height="12"
                  rx="4"
                  fill="#B45309"
                  stroke="#1E1B4B"
                  strokeWidth="3.5"
                />
                {theme === 'festive' && (
                  <circle
                    cx={px}
                    cy="446"
                    r="8"
                    fill={i % 2 === 0 ? '#EF4444' : '#FACC15'}
                    stroke="#1E1B4B"
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}
        </g>

        {/* Highway Shoulder & Asphalt */}
        <rect x="0" y="730" width="1920" height="22" fill={palette.shoulder} stroke="#1E1B4B" strokeWidth="4" />
        <rect x="0" y="752" width="1920" height="328" fill={`url(#asphalt-${theme})`} />

        {/* Solid white edge lines */}
        <rect x="0" y="768" width="1920" height="10" fill="#F8FAFC" />
        <rect x="0" y="1050" width="1920" height="12" fill="#F8FAFC" />

        {/* Animated dashed yellow centerlines */}
        <g>
          {Array.from({ length: 11 }).map((_, i) => {
            const dx = i * 220 - dashShift;
            return (
              <rect
                key={`dash-${i}`}
                x={dx}
                y="904"
                width="124"
                height="18"
                rx="6"
                fill="#FACC15"
                stroke="#1E1B4B"
                strokeWidth="3"
              />
            );
          })}
        </g>

        {/* Looney Tunes Cartoon Speed Lines */}
        {showSpeedLines && (
          <g opacity="0.55">
            {Array.from({ length: 14 }).map((_, i) => {
              const ly = 120 + i * 68;
              const len = 180 + (i % 4) * 110;
              const lx = 1920 - (((frame * (42 + (i % 3) * 14) + i * 290) % 2400));
              return (
                <line
                  key={`sl-${i}`}
                  x1={lx}
                  y1={ly}
                  x2={lx + len}
                  y2={ly}
                  stroke="#FFFFFF"
                  strokeWidth={i % 2 === 0 ? '6' : '3.5'}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
