import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { PhotoGalleryOverlay } from '../components/PhotoGalleryOverlay';
import { SafePhoto } from '../components/SafePhoto';
import { getSubEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export const Cena08Setembro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isYellowFinish = frame >= 200;
  const exposajPhotos = getSubEventPhotos('setembro_exposaj');
  const merendeirasPhotos = getSubEventPhotos('setembro_merendeiras');

  const speed = isYellowFinish ? 0.55 : 0.95;

  const ribbonScale = spring({
    frame: Math.max(0, frame - 205),
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground
        speed={speed}
        theme={isYellowFinish ? 'sunset' : 'day'}
        roadsideExtras={isYellowFinish ? 'sunflowers' : 'none'}
      />

      <RoadSign
        month="SETEMBRO"
        title={isYellowFinish ? 'SETEMBRO AMARELO: A VIDA VALE MUITO!' : 'EXPOSAJ • COZINHA SHOW & MERENDEIRAS'}
        subtitle={
          isYellowFinish
            ? 'Girassóis, escuta e acolhimento na nossa estrada'
            : 'Sabores irresistíveis que fazem a equipe flutuar!'
        }
        variant={isYellowFinish ? 'warning' : 'festive'}
        enterFrame={4}
      />

      {/* ExpoSaj Steaming Pots & Floating Avatars (0..215) */}
      {frame < 225 && (
        <>
          <PhotoGalleryOverlay
            photos={[...exposajPhotos, ...merendeirasPhotos]}
            fallbackLabels={['ExpoSaj Cozinha Show', 'Capacitação das Merendeiras']}
            title="Setembro • ExpoSaj & Merendeiras"
            startFrame={10}
            framesPerPhoto={24}
            layout="polaroid-stack"
            maxPhotos={10}
            width={435}
            height={335}
            style={{ position: 'absolute', right: 56, top: 44, zIndex: 28 }}
          />

          {/* Cozinha Show Steaming Pot & Cartoon Aroma Wave */}
          <div style={{ position: 'absolute', left: 90, top: 255, zIndex: 22 }}>
            <svg viewBox="0 0 420 260" style={{ width: 420, height: 260, overflow: 'visible' }}>
              {/* Steaming Wavy Aroma Lines */}
              {[0, 1, 2].map((idx) => {
                const shift = Math.sin(frame * 0.22 + idx * 1.6) * 14;
                const ax = 120 + idx * 55;
                return (
                  <path
                    key={idx}
                    d={`M ${ax} 150 Q ${ax - 22 + shift} 105 ${ax} 65 Q ${ax + 22 - shift} 25 ${ax} -20`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                );
              })}

              {/* Giant Cooking Pot */}
              <ellipse cx="175" cy="155" rx="95" ry="20" fill="#F97316" stroke="#1E1B4B" strokeWidth="5" />
              <path
                d="M80 155 L92 232 C95 248 255 248 258 232 L270 155 Z"
                fill="#EF4444"
                stroke="#1E1B4B"
                strokeWidth="5"
              />
              <rect x="52" y="168" width="30" height="14" rx="7" fill="#1E1B4B" />
              <rect x="268" y="168" width="30" height="14" rx="7" fill="#1E1B4B" />
              <text x="175" y="212" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="30" fill="#FEF08A">
                COZINHA SHOW
              </text>
            </svg>

            {/* Floating Cartoon Avatars Following the Delicious Aroma */}
            {['moises', 'thaise', 'renan'].map((cid, idx) => {
              const floatY = Math.sin(frame * 0.18 + idx * 1.5) * 14;
              const driftX = interpolate(frame, [0, 190], [260 + idx * 110, 140 + idx * 95], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={cid}
                  style={{
                    position: 'absolute',
                    left: driftX,
                    top: 15 + idx * 44 + floatY,
                    transform: `rotate(${Math.sin(frame * 0.12 + idx) * 8}deg)`,
                  }}
                >
                  <SafePhoto
                    characterId={cid}
                    variant="avatar"
                    style={{
                      width: 78,
                      height: 78,
                      border: '4px solid #1E1B4B',
                      boxShadow: '4px 4px 0px #1E1B4B',
                    }}
                  />
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Setembro Amarelo Serene Closing Card */}
      {isYellowFinish && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 225,
            transform: `translateX(-50%) scale(${ribbonScale})`,
            zIndex: 30,
          }}
        >
          <div
            style={{
              backgroundColor: '#FEF08A',
              border: '6px solid #1E1B4B',
              borderRadius: 28,
              padding: '22px 44px',
              boxShadow: '10px 10px 0px #1E1B4B',
              display: 'flex',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {/* Yellow Awareness Ribbon SVG */}
            <svg viewBox="0 0 80 100" style={{ width: 78, height: 98 }}>
              <path
                d="M24 90 L44 45 C52 25 46 8 34 8 C22 8 16 25 24 45 L46 90"
                fill="none"
                stroke="#EAB308"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M24 90 L44 45 C52 25 46 8 34 8 C22 8 16 25 24 45 L46 90"
                fill="none"
                stroke="#1E1B4B"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
            <div>
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 48, color: '#1E1B4B', lineHeight: 1 }}>
                SETEMBRO AMARELO 🌻
              </div>
              <div style={{ fontFamily: FONT_FREDOKA, fontSize: 24, fontWeight: 700, color: '#854D0E', marginTop: 4 }}>
                Valorização da vida, empatia e cuidado com cada colega.
              </div>
            </div>
          </div>
        </div>
      )}

      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={speed}
        bannerText={isYellowFinish ? 'SETEMBRO AMARELO • CUIDE DE QUEM VOCÊ AMA' : 'EXPOSAJ • COZINHA SHOW & MERENDEIRAS'}
        scale={0.92}
        style={{
          position: 'absolute',
          left: 360,
          top: 635,
          zIndex: 18,
        }}
      />
    </AbsoluteFill>
  );
};
