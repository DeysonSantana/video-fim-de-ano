import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { SafePhoto } from '../../components/SafePhoto';
import { FONT_MONTSERRAT } from '../../utils/fonts';

export interface FullScreenPhotoBeatProps {
  photos: string[];
  eyebrow: string;
  caption: string;
  captions?: string[];
  eyebrows?: string[];
  durationFrames: number;
  fallbackLabel?: string;
}

export const FullScreenPhotoBeat: React.FC<FullScreenPhotoBeatProps> = ({
  photos,
  eyebrow,
  caption,
  captions,
  eyebrows,
  durationFrames,
  fallbackLabel = 'Registro 2026',
}) => {
  const frame = useCurrentFrame();
  const uniquePhotos = Array.from(new Set(photos));
  const total = Math.max(1, uniquePhotos.length);
  const perPhoto = Math.max(1, Math.floor(durationFrames / total));

  const idx = Math.min(total - 1, Math.floor(frame / perPhoto));
  const local = frame - idx * perPhoto;

  const src = uniquePhotos[idx] ?? null;
  const activeCaption = captions && captions[idx] ? captions[idx] : caption;
  const activeEyebrow = eyebrows && eyebrows[idx] ? eyebrows[idx] : eyebrow;

  const zoom = interpolate(local, [0, perPhoto], [1.0, 1.055], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Signature Senac Blue + Gold Diagonal Wipe on photo entrance (first 16 frames of each photo)
  const wipeProgress = interpolate(local, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wipeLeft = interpolate(wipeProgress, [0, 1], [1920, -680]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B2241', overflow: 'hidden' }}>
      {src ? (
        <>
          {/* Blurred ambient fill so portrait WhatsApp photos fill 1920x1080 gracefully without cropping faces */}
          <Img
            src={staticFile(src)}
            alt=""
            style={{
              position: 'absolute',
              inset: -32,
              width: 'calc(100% + 64px)',
              height: 'calc(100% + 64px)',
              objectFit: 'cover',
              filter: 'blur(26px) brightness(0.55)',
              transform: 'scale(1.08)',
            }}
          />
          <Img
            src={staticFile(src)}
            alt={activeCaption}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              transform: `scale(${zoom})`,
              display: 'block',
            }}
          />
        </>
      ) : (
        <SafePhoto
          src={null}
          label={fallbackLabel}
          variant="card"
          style={{ width: '100%', height: '100%', border: 'none', borderRadius: 0 }}
        />
      )}

      {/* Bottom Cinematic Gradient Scrim & Editorial Caption */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 310,
          background:
            'linear-gradient(180deg, rgba(11,34,65,0) 0%, rgba(11,34,65,0.78) 55%, rgba(11,34,65,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 58,
          right: 260,
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONTSERRAT,
            fontSize: 24,
            fontWeight: 800,
            color: '#FBBF24',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 8,
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}
        >
          {activeEyebrow}
        </div>
        <div
          style={{
            fontFamily: FONT_MONTSERRAT,
            fontSize: 54,
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.12,
            textShadow: '0 4px 18px rgba(0,0,0,0.65)',
          }}
        >
          {activeCaption}
        </div>
      </div>

      {/* Counter Pill Bottom-Right */}
      <div
        style={{
          position: 'absolute',
          right: 64,
          bottom: 64,
          zIndex: 20,
          backgroundColor: 'rgba(11, 34, 65, 0.88)',
          border: '3px solid #F59E0B',
          borderRadius: 999,
          padding: '8px 22px',
          fontFamily: FONT_MONTSERRAT,
          fontSize: 22,
          fontWeight: 700,
          color: '#FEF08A',
        }}
      >
        {idx + 1} / {total}
      </div>

      {/* Senac Blue & Gold Diagonal Wipe Transition */}
      {local < 16 && (
        <div
          style={{
            position: 'absolute',
            top: -120,
            left: wipeLeft,
            width: 520,
            height: 1320,
            transform: 'skewX(-18deg)',
            zIndex: 35,
            pointerEvents: 'none',
            display: 'flex',
          }}
        >
          <div style={{ flex: 1, backgroundColor: '#004A8D' }} />
          <div style={{ width: 64, backgroundColor: '#F7941D' }} />
        </div>
      )}
    </AbsoluteFill>
  );
};
