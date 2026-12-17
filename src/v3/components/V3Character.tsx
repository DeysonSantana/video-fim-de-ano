import React from 'react';
import { Img, staticFile } from 'remotion';
import { SafePhoto } from '../../components/SafePhoto';
import { getCharacterMeta, normalizeCharacterId } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export type V3Pose = 'corpo' | 'wave' | 'explain' | 'think' | 'surprised' | 'sassy' | 'laugh';

export const V3_SPRITE_IDS = new Set([
  'alessandra',
  'bruno',
  'carla',
  'edson',
  'fernanda',
  'geovana',
  'goretti',
  'irani',
  'jaquinson',
  'jefferson',
  'junho',
  'karina',
  'laize',
  'max',
  'miguel',
  'moises',
  'renan',
  'shirley',
  'thaise',
]);

export interface V3CharacterProps {
  id: string;
  pose?: V3Pose;
  height?: number;
  flipX?: boolean;
  pfBadge?: boolean;
  label?: string;
  style?: React.CSSProperties;
}

export const V3Character: React.FC<V3CharacterProps> = ({
  id,
  pose = 'wave',
  height = 720,
  flipX = false,
  pfBadge = false,
  label,
  style,
}) => {
  const norm = normalizeCharacterId(id);
  const hasSprite = V3_SPRITE_IDS.has(norm);
  const meta = getCharacterMeta(norm);

  if (hasSprite) {
    return (
      <div
        style={{
          position: 'relative',
          height,
          display: 'inline-flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          ...style,
        }}
      >
        <Img
          src={staticFile(`v3-sprites/${norm}/${pose}.png`)}
          alt={meta.displayName}
          style={{
            height: '100%',
            width: 'auto',
            objectFit: 'contain',
            transform: flipX ? 'scaleX(-1)' : undefined,
            filter: 'drop-shadow(0 14px 20px rgba(11, 34, 65, 0.35))',
            display: 'block',
          }}
        />

        {/* Optional Polícia Federal tactical shield badge overlay */}
        {pfBadge && (
          <div
            style={{
              position: 'absolute',
              top: '18%',
              right: '8%',
              backgroundColor: '#0F172A',
              border: '4px solid #FACC15',
              borderRadius: 16,
              padding: '6px 14px',
              boxShadow: '0 8px 18px rgba(0,0,0,0.45)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 22 }}>🛡️</span>
            <span
              style={{
                fontFamily: FONT_BANGERS,
                fontSize: 24,
                color: '#FACC15',
                letterSpacing: '0.06em',
              }}
            >
              PF
            </span>
          </div>
        )}

        {label && (
          <div
            style={{
              position: 'absolute',
              bottom: 12,
              backgroundColor: '#0B2241',
              color: '#FACC15',
              border: '3px solid #F59E0B',
              borderRadius: 999,
              padding: '4px 18px',
              fontFamily: FONT_FREDOKA,
              fontSize: 22,
              fontWeight: 700,
              boxShadow: '0 6px 14px rgba(0,0,0,0.35)',
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </div>
        )}
      </div>
    );
  }

  // Polished fallback medallion for characters without sprite sheets (e.g. Miguel, Moisés, Jaquinson, Irani)
  const avatarSize = Math.min(320, Math.round(height * 0.55));
  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        ...style,
      }}
    >
      <SafePhoto
        characterId={norm}
        variant="avatar"
        style={{
          width: avatarSize,
          height: avatarSize,
          border: '7px solid #F59E0B',
          boxShadow: '0 0 0 5px #0B2241, 0 18px 34px rgba(11, 34, 65, 0.45)',
        }}
      />
      <div
        style={{
          marginTop: -16,
          backgroundColor: '#0B2241',
          color: '#FEF08A',
          border: '3.5px solid #F59E0B',
          borderRadius: 999,
          padding: '4px 24px',
          fontFamily: FONT_FREDOKA,
          fontSize: 26,
          fontWeight: 700,
          boxShadow: '0 6px 14px rgba(0,0,0,0.35)',
        }}
      >
        {label ?? meta.displayName}
      </div>
    </div>
  );
};
