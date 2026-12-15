import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafePhoto } from './SafePhoto';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export interface PhotoGalleryOverlayProps {
  photos: string[];
  fallbackLabels?: string[];
  title?: string;
  startFrame?: number;
  framesPerPhoto?: number;
  layout?: 'polaroid-stack' | 'comic-strip' | 'billboard' | 'grid';
  maxPhotos?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const PhotoGalleryOverlay: React.FC<PhotoGalleryOverlayProps> = ({
  photos,
  fallbackLabels = ['Momento Senac 2026'],
  title,
  startFrame = 0,
  framesPerPhoto = 45,
  layout = 'polaroid-stack',
  maxPhotos = 6,
  width = 430,
  height = 330,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const effectiveList =
    photos.length > 0
      ? photos.slice(0, maxPhotos)
      : fallbackLabels.map((lbl) => `__fallback__:${lbl}`);

  const activeIdx = Math.floor(localFrame / framesPerPhoto) % effectiveList.length;
  const itemLocal = localFrame % framesPerPhoto;

  const popScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 11, stiffness: 150 },
  });

  const kenBurns = interpolate(itemLocal, [0, framesPerPhoto], [1, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (layout === 'comic-strip' || layout === 'grid') {
    const stripItems = effectiveList.slice(0, layout === 'grid' ? 6 : 3);
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            layout === 'grid' ? 'repeat(3, minmax(0, 1fr))' : `repeat(${stripItems.length}, minmax(0, 1fr))`,
          gap: 14,
          transform: `scale(${popScale})`,
          ...style,
        }}
      >
        {stripItems.map((item, idx) => {
          const isFallback = item.startsWith('__fallback__:');
          const lbl = isFallback ? item.replace('__fallback__:', '') : title ?? 'Registro 2026';
          const rot = idx % 2 === 0 ? -2 : 2;
          return (
            <div
              key={`${item}-${idx}`}
              style={{
                backgroundColor: '#FFFFFF',
                border: '4px solid #1E1B4B',
                borderRadius: 14,
                padding: 8,
                boxShadow: '5px 5px 0px #1E1B4B',
                transform: `rotate(${rot}deg)`,
              }}
            >
              <div style={{ width: '100%', height: layout === 'grid' ? 140 : 180, overflow: 'hidden', borderRadius: 8 }}>
                <SafePhoto
                  src={isFallback ? null : item}
                  label={lbl}
                  variant="card"
                  style={{ width: '100%', height: '100%', border: '3px solid #1E1B4B' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const currentItem = effectiveList[activeIdx];
  const isFallback = currentItem.startsWith('__fallback__:');
  const cardLabel = isFallback ? currentItem.replace('__fallback__:', '') : title ?? 'Senac 2026';
  const tilt = layout === 'billboard' ? 0 : activeIdx % 2 === 0 ? -3 : 3;

  return (
    <div
      style={{
        position: 'relative',
        width,
        transform: `scale(${popScale}) rotate(${tilt}deg)`,
        ...style,
      }}
    >
      {/* Masking tape accent for polaroid */}
      {layout === 'polaroid-stack' && (
        <div
          style={{
            position: 'absolute',
            top: -14,
            left: '50%',
            transform: 'translateX(-50%) rotate(-3deg)',
            width: 110,
            height: 28,
            backgroundColor: '#FDE68A',
            border: '3px solid #1E1B4B',
            opacity: 0.92,
            zIndex: 5,
          }}
        />
      )}

      {/* Polaroid / Billboard Frame */}
      <div
        style={{
          backgroundColor: layout === 'billboard' ? '#1E293B' : '#FFFFFF',
          border: '6px solid #1E1B4B',
          borderRadius: layout === 'billboard' ? 20 : 14,
          padding: layout === 'billboard' ? 14 : '16px 16px 20px 16px',
          boxShadow: '10px 10px 0px #1E1B4B',
        }}
      >
        <div
          style={{
            width: '100%',
            height: height - 64,
            overflow: 'hidden',
            borderRadius: 10,
            border: '4px solid #1E1B4B',
            backgroundColor: '#FEF9C3',
          }}
        >
          <div style={{ width: '100%', height: '100%', transform: `scale(${kenBurns})` }}>
            <SafePhoto
              src={isFallback ? null : currentItem}
              label={cardLabel}
              variant="card"
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: 0 }}
            />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between px-1">
          <span
            style={{
              fontFamily: layout === 'billboard' ? FONT_BANGERS : FONT_FREDOKA,
              fontSize: layout === 'billboard' ? 28 : 21,
              fontWeight: 700,
              color: layout === 'billboard' ? '#FACC15' : '#1E1B4B',
              letterSpacing: layout === 'billboard' ? '0.05em' : 'normal',
            }}
          >
            {title ?? cardLabel}
          </span>
          <span
            style={{
              fontFamily: FONT_FREDOKA,
              fontSize: 15,
              fontWeight: 700,
              backgroundColor: '#FACC15',
              color: '#1E1B4B',
              border: '2.5px solid #1E1B4B',
              borderRadius: 999,
              padding: '2px 10px',
            }}
          >
            {activeIdx + 1}/{effectiveList.length}
          </span>
        </div>
      </div>
    </div>
  );
};
