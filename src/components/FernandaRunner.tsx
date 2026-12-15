import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SafePhoto } from './SafePhoto';
import { ComicBubble } from './ComicBubble';
import { FONT_BANGERS } from '../utils/fonts';

export interface FernandaRunnerProps {
  startFrame?: number;
  durationFrames?: number;
  direction?: 'left-to-right' | 'right-to-left';
  y?: number;
  quote?: string;
  propItem?: 'clipboard' | 'coffee-megaphone' | 'red-carpet';
  sustainX?: number;
  bubbleMode?: 'attached' | 'spotlight-banner';
  bubbleTop?: number;
}

export const FernandaRunner: React.FC<FernandaRunnerProps> = ({
  startFrame = 0,
  durationFrames = 90,
  direction = 'left-to-right',
  y = 650,
  quote,
  propItem = 'clipboard',
  sustainX,
  bubbleMode = 'attached',
  bubbleTop = 165,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > durationFrames) {
    return null;
  }

  const progress = Math.min(1, Math.max(0, localFrame / durationFrames));
  const x =
    sustainX !== undefined
      ? sustainX + Math.sin(localFrame * 0.28) * 38
      : direction === 'left-to-right'
        ? interpolate(progress, [0, 1], [-260, 2120], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : interpolate(progress, [0, 1], [2120, -260], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

  const bob = Math.abs(Math.sin(localFrame * 0.85)) * -18;
  const flipX = direction === 'right-to-left' ? -1 : 1;
  const sirenRed = localFrame % 12 < 6;

  return (
    <>
      {/* Giant stationary high-visibility PF Speech Banner */}
      {quote && bubbleMode === 'spotlight-banner' && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: bubbleTop,
            transform: 'translateX(-50%)',
            zIndex: 55,
            pointerEvents: 'none',
          }}
        >
          <ComicBubble
            text={quote}
            speaker="🛡️ AGENTE FERNANDA • POLÍCIA FEDERAL"
            variant="dramatic"
            tailPosition="none"
            enterFrame={startFrame + 4}
            fontSize={38}
            maxWidth={960}
          />
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          left: x,
          top: y + bob,
          zIndex: 45,
          pointerEvents: 'none',
        }}
      >
        {/* Attached comic bubble (for V1 compatibility) */}
        {quote && bubbleMode === 'attached' && (
          <div
            style={{
              position: 'absolute',
              bottom: 195,
              left: direction === 'left-to-right' ? -40 : -140,
              width: 420,
            }}
          >
            <ComicBubble
              text={quote}
              speaker="🛡️ AGENTE FERNANDA • PF"
              variant="dramatic"
              tailPosition="bottom-left"
              enterFrame={startFrame + 6}
              fontSize={26}
              maxWidth={420}
            />
          </div>
        )}

        {/* Polícia Federal Running Character + Speed Blur + Dust Cloud */}
        <div style={{ transform: `scaleX(${flipX})`, position: 'relative', width: 220, height: 210 }}>
          <svg viewBox="0 0 240 210" style={{ width: 240, height: 210, overflow: 'visible' }}>
            {/* Dust Puffs Behind */}
            {[0, 1, 2].map((i) => {
              const p = (localFrame * 0.18 + i * 0.33) % 1;
              return (
                <g key={i} opacity={(1 - p) * 0.85}>
                  <circle
                    cx={45 - p * 145}
                    cy={175 - p * 38}
                    r={14 + p * 22}
                    fill="#FDE68A"
                    stroke="#78350F"
                    strokeWidth="3"
                  />
                </g>
              );
            })}

            {/* Horizontal Speed Streaks */}
            {[70, 96, 124, 150].map((sy, idx) => (
              <line
                key={idx}
                x1={-120 - idx * 25}
                y1={sy}
                x2={38}
                y2={sy}
                stroke="#FFFFFF"
                strokeWidth={idx % 2 === 0 ? '6' : '4'}
                strokeLinecap="round"
                opacity="0.85"
              />
            ))}

            {/* Flashing Red/Blue PF Beacon on shoulder */}
            <circle
              cx="112"
              cy="82"
              r="11"
              fill={sirenRed ? '#EF4444' : '#3B82F6'}
              stroke="#1E1B4B"
              strokeWidth="3"
            />
            <circle
              cx="112"
              cy="82"
              r="22"
              fill={sirenRed ? '#EF4444' : '#3B82F6'}
              opacity="0.28"
            />

            {/* Spinning Figure-8 Cartoon Legs (Dark Tactical Boots) */}
            <g transform={`translate(115, 165) rotate(${localFrame * 48})`}>
              <ellipse
                cx="0"
                cy="0"
                rx="42"
                ry="18"
                fill="#0F172A"
                opacity="0.4"
                stroke="#1E1B4B"
                strokeWidth="4"
                strokeDasharray="16 10"
              />
              <ellipse cx="32" cy="8" rx="16" ry="8" fill="#1E293B" stroke="#FACC15" strokeWidth="3" />
              <ellipse cx="-30" cy="-8" rx="16" ry="8" fill="#1E293B" stroke="#FACC15" strokeWidth="3" />
            </g>

            {/* Dark Navy Polícia Federal Tactical Vest */}
            <path
              d="M88 145 L118 82 L156 90 L134 152 Z"
              fill="#0F172A"
              stroke="#1E1B4B"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Gold PF Shield on Vest */}
            <polygon
              points="126,104 138,110 135,124 126,129 117,124 114,110"
              fill="#FACC15"
              stroke="#1E1B4B"
              strokeWidth="2.5"
            />
            <text x="126" y="121" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily={FONT_BANGERS}>
              PF
            </text>

            {/* Held Props */}
            {propItem === 'clipboard' && (
              <g transform="translate(154, 86) rotate(14)">
                <rect x="0" y="0" width="40" height="52" rx="5" fill="#1E293B" stroke="#FACC15" strokeWidth="4" />
                <rect x="6" y="8" width="28" height="36" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.5" />
                <line x1="11" y1="18" x2="29" y2="18" stroke="#1E1B4B" strokeWidth="2.5" />
                <line x1="11" y1="27" x2="29" y2="27" stroke="#1E1B4B" strokeWidth="2.5" />
                <line x1="11" y1="36" x2="24" y2="36" stroke="#1E1B4B" strokeWidth="2.5" />
              </g>
            )}

            {propItem === 'coffee-megaphone' && (
              <g>
                <g transform="translate(162, 74) rotate(-10)">
                  <polygon points="0,14 42,0 42,32 0,18" fill="#1E293B" stroke="#FACC15" strokeWidth="3.5" />
                  <rect x="-8" y="12" width="12" height="16" rx="3" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3" />
                </g>
                <g transform="translate(148, 118)">
                  <rect x="0" y="0" width="22" height="26" rx="4" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="3.5" />
                  <path d="M5 -8 Q11 -16 5 -22" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                </g>
              </g>
            )}
          </svg>

          {/* Fernanda Head Avatar */}
          <div style={{ position: 'absolute', left: 98, top: 8, width: 84, height: 84 }}>
            <SafePhoto
              characterId="fernanda"
              sunglasses
              variant="avatar"
              style={{
                width: 84,
                height: 84,
                border: '4px solid #FACC15',
                boxShadow: '0 0 0 3px #1E1B4B, 4px 4px 0px #1E1B4B',
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};
