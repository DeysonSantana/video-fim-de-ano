import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafePhoto } from '../../components/SafePhoto';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export interface HeroPhotoStageProps {
  photos: string[];
  fallbackLabels?: string[];
  title: string;
  subtitle?: string;
  startFrame?: number;
  durationFrames?: number;
  framesPerPhoto?: number;
  loop?: boolean;
  mode?: 'single' | 'dual';
  width?: number;
  height?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

const PhotoCanvasFrame: React.FC<{
  src: string | null;
  label: string;
  accentColor: string;
  zoom: number;
  rotateDeg: number;
  height: number;
}> = ({ src, label, accentColor, zoom, rotateDeg, height }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        borderRadius: 18,
        overflow: 'hidden',
        border: '5px solid #1E1B4B',
        backgroundColor: '#0F172A',
        transform: `rotate(${rotateDeg}deg)`,
        boxShadow: '6px 6px 0px rgba(30,27,75,0.45)',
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
              transform: 'scale(1.08)',
            }}
          />
          <Img
            src={staticFile(src)}
            alt={label}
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
          label={label}
          accentColor={accentColor}
          variant="card"
          style={{ width: '100%', height: '100%', border: 'none', borderRadius: 0 }}
        />
      )}
    </div>
  );
};

export const HeroPhotoStage: React.FC<HeroPhotoStageProps> = ({
  photos,
  fallbackLabels = ['Momento Especial Senac 2026'],
  title,
  subtitle,
  startFrame = 0,
  durationFrames,
  framesPerPhoto = 75,
  loop = false,
  mode = 'single',
  width = mode === 'dual' ? 1280 : 1040,
  height = 560,
  accentColor = '#FACC15',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const uniquePhotos = Array.from(new Set(photos));
  const items =
    uniquePhotos.length > 0
      ? uniquePhotos
      : fallbackLabels.map((lbl) => `__fallback__:${lbl}`);

  const stepSize = mode === 'dual' && items.length > 1 ? 2 : 1;
  const totalSlots = Math.max(1, Math.ceil(items.length / stepSize));
  const effectiveFramesPerSlot = durationFrames
    ? Math.max(1, Math.floor(durationFrames / totalSlots))
    : framesPerPhoto;

  const rawSlot = Math.floor(localFrame / effectiveFramesPerSlot);
  const slotIdx = loop ? rawSlot % totalSlots : Math.min(totalSlots - 1, rawSlot);
  const slotLocal =
    !loop && rawSlot >= totalSlots
      ? effectiveFramesPerSlot
      : localFrame % effectiveFramesPerSlot;

  const entrySpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const slidePop = spring({
    frame: slotLocal,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const zoom = interpolate(slotLocal, [0, effectiveFramesPerSlot], [1.0, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const firstIdx = slotIdx * stepSize;
  const hasSecond = mode === 'dual' && firstIdx + 1 < items.length;
  const secondIdx = firstIdx + 1;

  const resolveItem = (raw: string) => {
    const isFb = raw.startsWith('__fallback__:');
    return {
      src: isFb ? null : raw,
      label: isFb ? raw.replace('__fallback__:', '') : title,
    };
  };

  const first = resolveItem(items[firstIdx]);
  const second = hasSecond ? resolveItem(items[secondIdx]) : null;
  const innerHeight = height - 92;

  return (
    <div
      style={{
        position: 'relative',
        width,
        transform: `scale(${0.92 + entrySpring * 0.08})`,
        opacity: entrySpring,
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '7px solid #1E1B4B',
          borderRadius: 28,
          padding: '18px 20px 18px 20px',
          boxShadow: '14px 14px 0px #1E1B4B',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: second ? '1fr 1fr' : '1fr',
            gap: 18,
            transform: `scale(${0.97 + slidePop * 0.03})`,
          }}
        >
          <PhotoCanvasFrame
            src={first.src}
            label={first.label}
            accentColor={accentColor}
            zoom={zoom}
            rotateDeg={second ? -0.6 : 0}
            height={innerHeight}
          />
          {second && (
            <PhotoCanvasFrame
              src={second.src}
              label={second.label}
              accentColor={accentColor}
              zoom={zoom}
              rotateDeg={0.6}
              height={innerHeight}
            />
          )}
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-3">
            <span
              style={{
                backgroundColor: accentColor,
                color: '#1E1B4B',
                border: '3.5px solid #1E1B4B',
                borderRadius: 999,
                padding: '2px 16px',
                fontFamily: FONT_BANGERS,
                fontSize: 30,
                letterSpacing: '0.05em',
              }}
            >
              {title}
            </span>
            {subtitle && (
              <span
                style={{
                  fontFamily: FONT_FREDOKA,
                  fontSize: 25,
                  fontWeight: 700,
                  color: '#334155',
                }}
              >
                {subtitle}
              </span>
            )}
          </div>

          <span
            style={{
              backgroundColor: '#1E1B4B',
              color: '#FEF08A',
              borderRadius: 999,
              padding: '4px 18px',
              fontFamily: FONT_FREDOKA,
              fontSize: 22,
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            {second
              ? `Fotos ${firstIdx + 1}–${secondIdx + 1} de ${items.length}`
              : `Foto ${firstIdx + 1} de ${items.length}`}
          </span>
        </div>
      </div>
    </div>
  );
};
