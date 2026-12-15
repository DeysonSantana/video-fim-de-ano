import React from 'react';
import { useCurrentFrame } from 'remotion';
import { SafePhoto } from './SafePhoto';
import { getCharacterMeta } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export interface PassengerSlot {
  id?: string;
  label?: string;
  src?: string;
}

export type CarretaDecoration = 'cake' | 'christmas' | 'flags' | 'diapers';

export interface CarretaProps {
  variant?: 'carreta1' | 'carreta2';
  driverId?: string;
  driverSunglasses?: boolean;
  passengers?: PassengerSlot[];
  speed?: number;
  travel?: number;
  braking?: number;
  dirty?: number;
  sparkle?: boolean;
  decorations?: CarretaDecoration[];
  bannerText?: string;
  routeBadge?: string;
  headlights?: boolean;
  scale?: number;
  style?: React.CSSProperties;
}

export const Carreta: React.FC<CarretaProps> = ({
  variant = 'carreta1',
  driverId,
  driverSunglasses,
  passengers = [],
  speed = 1,
  travel,
  braking = 0,
  dirty = 0,
  sparkle = false,
  decorations = [],
  bannerText,
  routeBadge,
  headlights = false,
  scale = 1,
  style,
}) => {
  const frame = useCurrentFrame();

  const resolvedDriver = driverId ?? (variant === 'carreta1' ? 'bruno' : 'shirley');
  const isCarreta1 = variant === 'carreta1';

  const bodyPrimary = isCarreta1 ? '#1D4ED8' : '#E11D48';
  const bodySecondary = isCarreta1 ? '#FACC15' : '#FB923C';
  const trailerColor = isCarreta1 ? '#FFFFFF' : '#FEF3C7';
  const stripeColor = isCarreta1 ? '#2563EB' : '#DB2777';
  const driverName = getCharacterMeta(resolvedDriver).displayName.toUpperCase();

  // Engine bounce + braking nose dive
  const engineIdle = Math.sin(frame * (0.45 + speed * 0.2)) * (2.5 + speed * 1.4);
  const wheelSpin = travel !== undefined ? travel * 1.6 : frame * 18 * speed;
  const brakeTilt = braking * 7.5;
  const brakeSquash = 1 - braking * 0.04;

  const hasCake = decorations.includes('cake');
  const hasChristmas = decorations.includes('christmas');
  const hasFlags = decorations.includes('flags');
  const hasDiapers = decorations.includes('diapers');

  const displayPassengers = passengers.slice(0, 4);

  return (
    <div
      style={{
        position: 'relative',
        width: 780,
        height: 360,
        transform: `scale(${scale}) translateY(${engineIdle}px) rotate(${brakeTilt}deg) scaleY(${brakeSquash})`,
        transformOrigin: '60% 88%',
        ...style,
      }}
    >
      {/* Headlight glow */}
      {headlights && (
        <svg
          viewBox="0 0 980 360"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 980,
            height: 360,
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          <defs>
            <linearGradient id={`beam-${variant}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="738,242 990,170 990,325 738,266" fill={`url(#beam-${variant})`} />
        </svg>
      )}

      {/* Exhaust Puff Rings */}
      {speed > 0.05 && (
        <svg
          viewBox="0 0 200 160"
          style={{
            position: 'absolute',
            left: 410,
            top: -45,
            width: 170,
            height: 130,
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          {[0, 1, 2].map((idx) => {
            const life = ((frame * (0.06 + speed * 0.03) + idx * 0.33) % 1);
            const cx = 135 - life * 125;
            const cy = 115 - life * 75 - Math.sin(life * 5) * 8;
            const r = 10 + life * 24;
            const op = (1 - life) * 0.7;
            return (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={r}
                fill="#E2E8F0"
                stroke="#475569"
                strokeWidth="3"
                opacity={op}
              />
            );
          })}
        </svg>
      )}

      {/* Brake Tire Smoke */}
      {braking > 0.1 && (
        <svg
          viewBox="0 0 780 360"
          style={{
            position: 'absolute',
            inset: 0,
            width: 780,
            height: 360,
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          {[140, 250, 625].map((wx, i) => (
            <g key={i} opacity={braking * 0.85}>
              <circle
                cx={wx - 25 - (frame % 8) * 5}
                cy={308 - (frame % 6) * 3}
                r={20 + (i % 2) * 8}
                fill="#F1F5F9"
                stroke="#64748B"
                strokeWidth="3"
              />
              <circle
                cx={wx - 55 - (frame % 10) * 6}
                cy={298 - (frame % 7) * 4}
                r={15}
                fill="#CBD5E1"
                stroke="#64748B"
                strokeWidth="2.5"
              />
            </g>
          ))}
        </svg>
      )}

      {/* Main Truck Vector SVG */}
      <svg
        viewBox="0 0 780 360"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        {/* Ground Shadow */}
        <ellipse cx="385" cy="332" rx="345" ry="20" fill="#0F172A" opacity="0.35" />

        {/* Roof Decorations */}
        {hasCake && (
          <g transform="translate(225, 10)">
            {/* Giant Birthday Cake */}
            <rect x="0" y="45" width="120" height="45" rx="8" fill="#F472B6" stroke="#1E1B4B" strokeWidth="4" />
            <rect x="16" y="16" width="88" height="32" rx="8" fill="#FDE047" stroke="#1E1B4B" strokeWidth="4" />
            <path d="M0 55 Q15 68 30 55 Q45 68 60 55 Q75 68 90 55 Q105 68 120 55" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            {[32, 60, 88].map((cx, idx) => {
              const flicker = 1 + 0.2 * Math.sin(frame * 0.5 + idx * 2);
              return (
                <g key={idx} transform={`translate(${cx}, 16)`}>
                  <rect x="-4" y="-18" width="8" height="18" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="2.5" />
                  <ellipse
                    cx="0"
                    cy="-25"
                    rx={5 * flicker}
                    ry={9 * flicker}
                    fill="#F97316"
                    stroke="#FEF08A"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </g>
        )}

        {hasDiapers && (
          <g transform="translate(150, 32)">
            <rect x="0" y="25" width="70" height="42" rx="8" fill="#BAE6FD" stroke="#1E1B4B" strokeWidth="4" />
            <rect x="78" y="20" width="76" height="47" rx="8" fill="#FBCFE8" stroke="#1E1B4B" strokeWidth="4" />
            <rect x="38" y="-8" width="72" height="36" rx="8" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="4" />
            <text x="116" y="49" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="18" fill="#1E1B4B">
              FRALDAS
            </text>
          </g>
        )}

        {/* Exhaust Pipe */}
        <path
          d="M492 175 L492 68 Q492 52 478 52"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M492 175 L492 68 Q492 52 478 52"
          fill="none"
          stroke="#1E1B4B"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Chassis */}
        <rect
          x="65"
          y="265"
          width="645"
          height="26"
          rx="8"
          fill="#1E293B"
          stroke="#1E1B4B"
          strokeWidth="5"
        />

        {/* Trailer Box */}
        <rect
          x="36"
          y="92"
          width="454"
          height="180"
          rx="18"
          fill={trailerColor}
          stroke="#1E1B4B"
          strokeWidth="6"
        />

        {/* Trailer Decorative Stripes */}
        <rect x="39" y="220" width="448" height="28" fill={stripeColor} />
        <rect x="39" y="208" width="448" height="10" fill={bodySecondary} />

        {/* Trailer Top Banner */}
        <rect
          x="56"
          y="102"
          width="414"
          height="32"
          rx="10"
          fill={bodyPrimary}
          stroke="#1E1B4B"
          strokeWidth="3.5"
        />
        <text
          x="263"
          y="125"
          textAnchor="middle"
          fill="#FEF08A"
          fontFamily={FONT_BANGERS}
          fontSize="22"
          letterSpacing="1.5"
        >
          {bannerText ?? (isCarreta1 ? 'CARRETA SENAC 1 • NA ESTRADA 2026' : 'CARRETA SENAC 2 • RUMO AO FUTURO')}
        </text>

        {/* São João Bunting Flags */}
        {hasFlags && (
          <g>
            {Array.from({ length: 10 }).map((_, idx) => {
              const fx = 50 + idx * 42;
              const colors = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6', '#EC4899'];
              const sway = Math.sin(frame * 0.3 + idx) * 3;
              return (
                <polygon
                  key={idx}
                  points={`${fx},94 ${fx + 32},94 ${fx + 16 + sway},122`}
                  fill={colors[idx % colors.length]}
                  stroke="#1E1B4B"
                  strokeWidth="2.5"
                />
              );
            })}
          </g>
        )}

        {/* Christmas Lights & Santa Hat */}
        {hasChristmas && (
          <g>
            <path
              d="M42 94 Q150 112 260 94 Q375 112 485 94"
              fill="none"
              stroke="#15803D"
              strokeWidth="5"
            />
            {Array.from({ length: 11 }).map((_, idx) => {
              const lx = 54 + idx * 41;
              const ly = idx % 2 === 0 ? 102 : 97;
              const palette = ['#EF4444', '#FACC15', '#22C55E', '#38BDF8'];
              const glow = ((frame + idx * 3) % 12) < 6 ? 1 : 0.45;
              return (
                <circle
                  key={idx}
                  cx={lx}
                  cy={ly}
                  r="8"
                  fill={palette[idx % palette.length]}
                  stroke="#1E1B4B"
                  strokeWidth="2.5"
                  opacity={glow}
                />
              );
            })}
            {/* Giant Santa Hat on Cab */}
            <g transform="translate(535, 58) rotate(-10)">
              <path
                d="M10 64 C20 12, 85 0, 125 36 C100 38, 92 52, 94 64 Z"
                fill="#DC2626"
                stroke="#1E1B4B"
                strokeWidth="4.5"
              />
              <rect x="0" y="54" width="102" height="22" rx="11" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
              <circle cx="128" cy="36" r="13" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
            </g>
          </g>
        )}

        {/* Truck Cab */}
        <path
          d="M500 118 L630 118 C655 118 672 135 684 168 L724 190 C738 198 742 212 742 232 L742 272 L500 272 Z"
          fill={bodyPrimary}
          stroke="#1E1B4B"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Cab Accent Hood Stripe */}
        <path
          d="M503 218 L739 218 L739 238 L503 238 Z"
          fill={bodySecondary}
          stroke="#1E1B4B"
          strokeWidth="3"
        />

        {/* Cab Window Frame */}
        <path
          d="M526 136 L628 136 C645 136 656 148 665 174 L670 198 L526 198 Z"
          fill="#BAE6FD"
          stroke="#1E1B4B"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Front Grille & Bumper */}
        <rect x="708" y="230" width="38" height="36" rx="8" fill="#CBD5E1" stroke="#1E1B4B" strokeWidth="4" />
        <line x1="714" y1="240" x2="740" y2="240" stroke="#1E1B4B" strokeWidth="3" />
        <line x1="714" y1="250" x2="740" y2="250" stroke="#1E1B4B" strokeWidth="3" />
        {/* Headlight */}
        <ellipse cx="738" cy="252" rx="9" ry="12" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="3.5" />
        {/* Taillight */}
        <rect x="28" y="232" width="14" height="24" rx="4" fill="#EF4444" stroke="#1E1B4B" strokeWidth="3.5" />

        {/* Mud / Dirt Splatter when dirty > 0 */}
        {dirty > 0 && (
          <g opacity={dirty}>
            <ellipse cx="145" cy="242" rx="52" ry="18" fill="#78350F" opacity="0.82" />
            <ellipse cx="320" cy="236" rx="68" ry="20" fill="#92400E" opacity="0.78" />
            <ellipse cx="590" cy="250" rx="45" ry="16" fill="#78350F" opacity="0.82" />
            <circle cx="215" cy="182" r="14" fill="#92400E" opacity="0.65" />
            <circle cx="400" cy="175" r="18" fill="#78350F" opacity="0.6" />
          </g>
        )}

        {/* Wheels (3 big cartoon wheels) */}
        {[130, 232, 625].map((wx, idx) => (
          <g key={idx} transform={`translate(${wx}, 292)`}>
            <g transform={`rotate(${wheelSpin})`}>
              <circle r="40" fill="#1E293B" stroke="#0F172A" strokeWidth="5" />
              <circle r="22" fill="#E2E8F0" stroke="#1E1B4B" strokeWidth="4" />
              <circle r="8" fill={bodySecondary} stroke="#1E1B4B" strokeWidth="3" />
              <line x1="-18" y1="0" x2="18" y2="0" stroke="#1E1B4B" strokeWidth="3" />
              <line x1="0" y1="-18" x2="0" y2="18" stroke="#1E1B4B" strokeWidth="3" />
            </g>
          </g>
        ))}

        {/* Sparkle Stars (Carreta Zero / Pit-Stop Plim) */}
        {sparkle && (
          <g>
            {[
              { x: 95, y: 110, phase: 0 },
              { x: 350, y: 82, phase: 1.5 },
              { x: 640, y: 105, phase: 3.1 },
              { x: 470, y: 185, phase: 4.4 },
            ].map((sp, i) => {
              const s = 0.65 + 0.55 * Math.abs(Math.sin(frame * 0.22 + sp.phase));
              return (
                <g key={i} transform={`translate(${sp.x}, ${sp.y}) scale(${s})`}>
                  <path
                    d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z"
                    fill="#FEF08A"
                    stroke="#1E1B4B"
                    strokeWidth="2.5"
                  />
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* Driver Portrait inside Cab Window */}
      <div
        style={{
          position: 'absolute',
          left: 552,
          top: 136,
          width: 74,
          height: 62,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SafePhoto
          characterId={resolvedDriver}
          sunglasses={driverSunglasses}
          variant="avatar"
          style={{
            width: 62,
            height: 62,
            border: '3.5px solid #1E1B4B',
          }}
        />
      </div>

      {/* Driver Nameplate on Cab Door */}
      <div
        style={{
          position: 'absolute',
          left: 535,
          top: 244,
          backgroundColor: '#FFFFFF',
          border: '3px solid #1E1B4B',
          borderRadius: 8,
          padding: '1px 12px',
          fontFamily: FONT_BANGERS,
          fontSize: 18,
          color: '#1E1B4B',
          letterSpacing: '0.06em',
        }}
      >
        {driverName}
      </div>

      {/* Prominent Route / City Plaque on Trailer */}
      {routeBadge && (
        <div
          style={{
            position: 'absolute',
            left: 58,
            top: 48,
            backgroundColor: isCarreta1 ? '#FACC15' : '#FCE7F3',
            border: '4px solid #1E1B4B',
            borderRadius: 12,
            padding: '2px 18px',
            boxShadow: '4px 4px 0px #1E1B4B',
            fontFamily: FONT_BANGERS,
            fontSize: 25,
            color: '#1E1B4B',
            letterSpacing: '0.06em',
            whiteSpace: 'nowrap',
            zIndex: 8,
          }}
        >
          📍 {routeBadge} • {driverName}
        </div>
      )}

      {/* Passenger Windows on Trailer */}
      {displayPassengers.length > 0 && (
        <div
          style={{
            position: 'absolute',
            left: 58,
            top: 144,
            width: 410,
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            gap: 8,
          }}
        >
          {displayPassengers.map((p, idx) => (
            <div key={p.id ?? p.label ?? idx} className="flex flex-col items-center">
              <SafePhoto
                characterId={p.id}
                src={p.src}
                label={p.label}
                variant="avatar"
                style={{
                  width: 56,
                  height: 56,
                  border: '3.5px solid #1E1B4B',
                  boxShadow: '2px 2px 0px #1E1B4B',
                }}
              />
              {(p.label || p.id) && (
                <span
                  style={{
                    marginTop: -6,
                    backgroundColor: '#FACC15',
                    border: '2px solid #1E1B4B',
                    borderRadius: 999,
                    padding: '0 6px',
                    fontFamily: FONT_FREDOKA,
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#1E1B4B',
                  }}
                >
                  {p.label ?? p.id}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
