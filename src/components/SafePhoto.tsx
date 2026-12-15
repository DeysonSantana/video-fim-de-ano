import React from 'react';
import { Img, staticFile } from 'remotion';
import { getCharacterMeta, getCharacterPhoto } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export interface SafePhotoProps {
  characterId?: string;
  src?: string | null;
  label?: string;
  subtitle?: string;
  variant?: 'avatar' | 'card' | 'polaroid';
  sunglasses?: boolean;
  showLabel?: boolean;
  accentColor?: string;
  style?: React.CSSProperties;
  className?: string;
}

const CartoonAvatarSvg: React.FC<{
  characterId: string;
  label: string;
  sunglasses?: boolean;
  showLabel?: boolean;
}> = ({ characterId, label, sunglasses, showLabel }) => {
  const meta = getCharacterMeta(characterId);
  const useGlasses = sunglasses ?? meta.hasGlasses;
  const isPF = meta.id === 'fernanda';

  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full block select-none"
      style={{ overflow: 'hidden' }}
    >
      <defs>
        <radialGradient id={`bg-${meta.id}`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor={meta.secondaryColor} />
          <stop offset="100%" stopColor={meta.primaryColor} />
        </radialGradient>
        <pattern
          id={`dots-${meta.id}`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="2.2" fill="#FFFFFF" opacity="0.22" />
        </pattern>
      </defs>

      <rect width="200" height="200" fill={`url(#bg-${meta.id})`} />
      <rect width="200" height="200" fill={`url(#dots-${meta.id})`} />

      {/* Comic sunburst rays */}
      <g opacity="0.18" fill="#FFFFFF">
        <polygon points="100,100 10,0 45,0" />
        <polygon points="100,100 155,0 190,0" />
        <polygon points="100,100 200,75 200,115" />
        <polygon points="100,100 0,85 0,125" />
      </g>

      {/* Shoulders / Uniform */}
      <path
        d="M36 205 C40 150, 160 150, 164 205 Z"
        fill={isPF ? '#0F172A' : meta.primaryColor}
        stroke="#1E1B4B"
        strokeWidth="6"
      />
      {isPF ? (
        <g>
          {/* Polícia Federal Tactical Vest & Gold PF Shield */}
          <rect x="64" y="158" width="72" height="44" rx="8" fill="#1E293B" stroke="#020617" strokeWidth="4" />
          <polygon points="100,164 116,172 113,190 100,197 87,190 84,172" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3" />
          <text x="100" y="185" textAnchor="middle" fill="#0F172A" fontSize="14" fontFamily={FONT_BANGERS} letterSpacing="0.5">
            PF
          </text>
        </g>
      ) : (
        <path
          d="M78 156 L100 176 L122 156"
          fill="#FFFFFF"
          stroke="#1E1B4B"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}

      {/* Neck */}
      <rect
        x="84"
        y="132"
        width="32"
        height="30"
        rx="12"
        fill={meta.skinTone}
        stroke="#1E1B4B"
        strokeWidth="5"
      />

      {/* Back Hair for long/wavy styles */}
      {(meta.hairStyle === 'wavy' || meta.hairStyle === 'bob' || meta.hairStyle === 'curly') && (
        <ellipse
          cx="100"
          cy="94"
          rx="54"
          ry="56"
          fill={meta.hairColor}
          stroke="#1E1B4B"
          strokeWidth="5"
        />
      )}

      {/* Ears */}
      <circle
        cx="52"
        cy="95"
        r="11"
        fill={meta.skinTone}
        stroke="#1E1B4B"
        strokeWidth="4.5"
      />
      <circle
        cx="148"
        cy="95"
        r="11"
        fill={meta.skinTone}
        stroke="#1E1B4B"
        strokeWidth="4.5"
      />

      {/* Head */}
      <ellipse
        cx="100"
        cy="92"
        rx="46"
        ry="49"
        fill={meta.skinTone}
        stroke="#1E1B4B"
        strokeWidth="5.5"
      />

      {/* Cheek blush */}
      <ellipse cx="69" cy="105" rx="8" ry="4.5" fill="#FB7185" opacity="0.45" />
      <ellipse cx="131" cy="105" rx="8" ry="4.5" fill="#FB7185" opacity="0.45" />

      {/* Hair styles */}
      {meta.hairStyle === 'short' && (
        <path
          d="M54 84 C52 46, 148 44, 146 84 C132 64, 68 64, 54 84 Z"
          fill={meta.hairColor}
          stroke="#1E1B4B"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      )}
      {meta.hairStyle === 'spiky' && (
        <path
          d="M52 84 L58 50 L78 60 L98 34 L116 58 L138 45 L148 84 C128 66, 72 66, 52 84 Z"
          fill={meta.hairColor}
          stroke="#1E1B4B"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      )}
      {meta.hairStyle === 'bun' && (
        <g>
          <circle
            cx="100"
            cy="34"
            r="20"
            fill={meta.hairColor}
            stroke="#1E1B4B"
            strokeWidth="5"
          />
          <path
            d="M54 84 C56 46, 144 46, 146 84 C128 64, 72 64, 54 84 Z"
            fill={meta.hairColor}
            stroke="#1E1B4B"
            strokeWidth="5"
          />
        </g>
      )}
      {(meta.hairStyle === 'wavy' || meta.hairStyle === 'bob') && (
        <path
          d="M52 88 C52 44, 148 44, 148 88 C128 62, 102 68, 86 64 C68 62, 58 76, 52 88 Z"
          fill={meta.hairColor}
          stroke="#1E1B4B"
          strokeWidth="5"
        />
      )}
      {meta.hairStyle === 'curly' && (
        <g fill={meta.hairColor} stroke="#1E1B4B" strokeWidth="4.5">
          <circle cx="66" cy="54" r="16" />
          <circle cx="88" cy="44" r="18" />
          <circle cx="114" cy="44" r="18" />
          <circle cx="136" cy="56" r="16" />
        </g>
      )}
      {meta.hairStyle === 'bald-side' && (
        <g fill={meta.hairColor} stroke="#1E1B4B" strokeWidth="4">
          <path d="M51 86 C48 68, 60 66, 60 84 Z" />
          <path d="M149 86 C152 68, 140 66, 140 84 Z" />
          {/* Shine mark on head */}
          <path
            d="M84 54 C92 49, 106 49, 114 54"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Eyes or Sunglasses */}
      {useGlasses ? (
        <g>
          <rect
            x="61"
            y="76"
            width="34"
            height="22"
            rx="7"
            fill="#111827"
            stroke="#1E1B4B"
            strokeWidth="4.5"
          />
          <rect
            x="105"
            y="76"
            width="34"
            height="22"
            rx="7"
            fill="#111827"
            stroke="#1E1B4B"
            strokeWidth="4.5"
          />
          <line x1="95" y1="84" x2="105" y2="84" stroke="#1E1B4B" strokeWidth="4.5" />
          <line x1="67" y1="81" x2="77" y2="91" stroke="#FFFFFF" strokeWidth="3" opacity="0.65" />
          <line x1="111" y1="81" x2="121" y2="91" stroke="#FFFFFF" strokeWidth="3" opacity="0.65" />
        </g>
      ) : (
        <g>
          <ellipse cx="81" cy="87" rx="9" ry="11" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="3.5" />
          <ellipse cx="119" cy="87" rx="9" ry="11" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="3.5" />
          <circle cx="83" cy="88" r="5" fill="#1E1B4B" />
          <circle cx="121" cy="88" r="5" fill="#1E1B4B" />
          <circle cx="85" cy="85" r="2" fill="#FFFFFF" />
          <circle cx="123" cy="85" r="2" fill="#FFFFFF" />
          <path d="M69 72 Q81 66 92 72" fill="none" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
          <path d="M108 72 Q119 66 131 72" fill="none" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {/* Nose */}
      <path
        d="M98 92 Q106 102 96 106"
        fill="none"
        stroke="#1E1B4B"
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Mustache if applicable */}
      {meta.mustache && (
        <path
          d="M78 113 Q100 103 122 113 Q110 120 100 115 Q90 120 78 113 Z"
          fill={meta.hairColor}
          stroke="#1E1B4B"
          strokeWidth="3"
        />
      )}

      {/* Big cartoon smile */}
      <path
        d="M80 117 Q100 135 120 117 Z"
        fill="#FFFFFF"
        stroke="#1E1B4B"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Polícia Federal Tactical Cap for Fernanda */}
      {isPF && (
        <g>
          <path
            d="M48 64 C52 24, 148 24, 152 64 Z"
            fill="#0F172A"
            stroke="#1E1B4B"
            strokeWidth="4.5"
          />
          <path
            d="M44 64 Q100 54 166 67 Q132 76 44 64 Z"
            fill="#1E293B"
            stroke="#1E1B4B"
            strokeWidth="4"
          />
          <circle cx="100" cy="43" r="11" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3" />
          <text x="100" y="48" textAnchor="middle" fill="#0F172A" fontSize="12" fontFamily={FONT_BANGERS}>
            PF
          </text>
        </g>
      )}

      {/* Optional name ribbon */}
      {showLabel && (
        <g>
          <rect
            x="12"
            y="162"
            width="176"
            height="32"
            rx="10"
            fill="#FACC15"
            stroke="#1E1B4B"
            strokeWidth="4"
          />
          <text
            x="100"
            y="185"
            textAnchor="middle"
            fill="#1E1B4B"
            fontSize="20"
            fontFamily={FONT_BANGERS}
            letterSpacing="1"
          >
            {label.toUpperCase()}
          </text>
        </g>
      )}
    </svg>
  );
};

const EventCartoonCard: React.FC<{
  label: string;
  subtitle?: string;
  accentColor?: string;
}> = ({ label, subtitle, accentColor = '#F59E0B' }) => {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-4 text-center relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${accentColor} 0%, #FEF08A 100%)`,
        border: '5px solid #1E1B4B',
      }}
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
        style={{
          backgroundColor: '#FFFFFF',
          border: '4px solid #1E1B4B',
          boxShadow: '3px 3px 0px #1E1B4B',
        }}
      >
        <svg viewBox="0 0 48 48" className="w-10 h-10">
          <rect x="6" y="12" width="36" height="26" rx="5" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="3.5" />
          <circle cx="24" cy="25" r="7" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3.5" />
          <path d="M16 12 L20 7 L28 7 L32 12" fill="#F97316" stroke="#1E1B4B" strokeWidth="3" />
        </svg>
      </div>
      <div
        style={{
          fontFamily: FONT_BANGERS,
          fontSize: 28,
          color: '#1E1B4B',
          lineHeight: 1.05,
          letterSpacing: '0.04em',
        }}
      >
        {label}
      </div>
      {subtitle && (
        <div
          className="mt-1 px-2 py-0.5 rounded-full"
          style={{
            fontFamily: FONT_FREDOKA,
            fontSize: 15,
            fontWeight: 600,
            backgroundColor: '#1E1B4B',
            color: '#FEF08A',
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

export const SafePhoto: React.FC<SafePhotoProps> = ({
  characterId,
  src,
  label,
  subtitle,
  variant = 'avatar',
  sunglasses,
  showLabel = false,
  accentColor,
  style,
  className = '',
}) => {
  const resolvedPath = src ?? (characterId ? getCharacterPhoto(characterId) : null);
  const meta = characterId ? getCharacterMeta(characterId) : null;
  const displayLabel = label ?? meta?.displayName ?? 'Senac 2026';

  const borderRadius =
    variant === 'avatar' ? '9999px' : variant === 'polaroid' ? '12px' : '18px';

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        borderRadius,
        border: '4px solid #1E1B4B',
        backgroundColor: '#FEF9C3',
        ...style,
      }}
    >
      {resolvedPath ? (
        <Img
          src={staticFile(resolvedPath)}
          alt={displayLabel}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      ) : characterId ? (
        <CartoonAvatarSvg
          characterId={characterId}
          label={displayLabel}
          sunglasses={sunglasses}
          showLabel={showLabel && variant !== 'polaroid'}
        />
      ) : (
        <EventCartoonCard
          label={displayLabel}
          subtitle={subtitle}
          accentColor={accentColor}
        />
      )}

      {/* Comic sunglasses overlay even on real character photos when requested */}
      {resolvedPath && sunglasses && (
        <svg
          viewBox="0 0 100 40"
          style={{
            position: 'absolute',
            top: '22%',
            left: '16%',
            width: '68%',
            pointerEvents: 'none',
          }}
        >
          <rect x="4" y="6" width="38" height="24" rx="7" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <rect x="58" y="6" width="38" height="24" rx="7" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <line x1="42" y1="14" x2="58" y2="14" stroke="#FACC15" strokeWidth="4" />
          <line x1="10" y1="11" x2="20" y2="22" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
          <line x1="64" y1="11" x2="74" y2="22" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
        </svg>
      )}

      {resolvedPath && showLabel && (
        <div
          style={{
            position: 'absolute',
            bottom: 4,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#FACC15',
            color: '#1E1B4B',
            border: '2.5px solid #1E1B4B',
            borderRadius: 999,
            padding: '1px 10px',
            fontFamily: FONT_BANGERS,
            fontSize: 16,
            whiteSpace: 'nowrap',
            letterSpacing: '0.05em',
          }}
        >
          {displayLabel}
        </div>
      )}
    </div>
  );
};
