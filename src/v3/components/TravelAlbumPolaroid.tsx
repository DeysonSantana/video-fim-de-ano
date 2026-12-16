import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafePhoto } from '../../components/SafePhoto';
import { V3Character, V3Pose } from './V3Character';
import { FONT_FREDOKA, FONT_MONTSERRAT } from '../../utils/fonts';

export interface TravelAlbumPolaroidProps {
  photos: string[];
  eyebrow?: string;
  title: string;
  caption: string;
  dateLabel: string;
  characterId: string;
  pose?: V3Pose;
  pfBadge?: boolean;
  durationFrames: number;
}

export const TravelAlbumPolaroid: React.FC<TravelAlbumPolaroidProps> = ({
  photos,
  eyebrow = 'ÁLBUM DE VIAGEM',
  title,
  caption,
  dateLabel,
  characterId,
  pose = 'laugh',
  pfBadge = false,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const uniquePhotos = Array.from(new Set(photos));
  const total = Math.max(1, uniquePhotos.length);
  const perPhoto = Math.max(1, Math.floor(durationFrames / total));
  const idx = Math.min(total - 1, Math.floor(frame / perPhoto));
  const local = frame - idx * perPhoto;
  const src = uniquePhotos[idx] ?? null;

  const entry = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  const photoPop = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const zoom = interpolate(local, [0, perPhoto], [1.0, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B2241', overflow: 'hidden' }}>
      {/* Subtle decorative geometric curves matching the Senac institutional background */}
      <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, pointerEvents: 'none' }}>
        <circle cx="240" cy="960" r="680" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
        <circle cx="1700" cy="180" r="560" fill="none" stroke="rgba(245,158,11,0.10)" strokeWidth="3" />
      </svg>

      {/* Left Column: Title + Reacting Cartoon Character */}
      <div
        style={{
          position: 'absolute',
          left: 84,
          top: 96,
          width: 680,
          zIndex: 20,
          opacity: entry,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONTSERRAT,
            fontSize: 22,
            fontWeight: 800,
            color: '#FBBF24',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            width: 86,
            height: 6,
            backgroundColor: '#F59E0B',
            borderRadius: 999,
            marginTop: 14,
            marginBottom: 22,
          }}
        />
        <div
          style={{
            fontFamily: FONT_MONTSERRAT,
            fontSize: 74,
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 72,
          bottom: 0,
          zIndex: 22,
          transform: `translateY(${(1 - entry) * 90}px)`,
        }}
      >
        <V3Character id={characterId} pose={pose} height={510} pfBadge={pfBadge} />
      </div>

      {/* Right Column: Giant Tilted White Polaroid Frame */}
      <div
        style={{
          position: 'absolute',
          right: 88,
          top: 112,
          width: 980,
          zIndex: 25,
          transform: `rotate(-1.8deg) scale(${0.92 + photoPop * 0.08})`,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: '26px 26px 28px 26px',
            boxShadow: '0 30px 65px rgba(0, 0, 0, 0.55)',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 675,
              borderRadius: 8,
              overflow: 'hidden',
              backgroundColor: '#0F172A',
            }}
          >
            {src ? (
              <>
                <Img
                  src={staticFile(src)}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: -24,
                    width: 'calc(100% + 48px)',
                    height: 'calc(100% + 48px)',
                    objectFit: 'cover',
                    filter: 'blur(20px) brightness(0.65)',
                  }}
                />
                <Img
                  src={staticFile(src)}
                  alt={caption}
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
                label={caption}
                variant="card"
                style={{ width: '100%', height: '100%', border: 'none', borderRadius: 0 }}
              />
            )}
          </div>

          <div className="mt-5 flex items-center justify-between px-3">
            <span
              style={{
                fontFamily: FONT_FREDOKA,
                fontSize: 34,
                fontWeight: 700,
                color: '#0B2241',
              }}
            >
              {caption}
            </span>
            <span
              style={{
                fontFamily: FONT_MONTSERRAT,
                fontSize: 24,
                fontWeight: 700,
                color: '#64748B',
              }}
            >
              {dateLabel} • ({idx + 1}/{total})
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
