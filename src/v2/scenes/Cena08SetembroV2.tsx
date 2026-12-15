import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { SafePhoto } from '../../components/SafePhoto';
import { SafeAudio } from '../../components/SafeAudio';
import { RoadSignV2 } from '../components/RoadSignV2';
import { HeroPhotoStage } from '../components/HeroPhotoStage';
import { getSubEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export const Cena08SetembroV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isYellowFinish = frame >= 440;
  const exposajPhotos = getSubEventPhotos('setembro_exposaj');
  const merendeirasPhotos = getSubEventPhotos('setembro_merendeiras');

  const speed = isYellowFinish ? 0.45 : 0.75;

  const ribbonScale = spring({
    frame: Math.max(0, frame - 448),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground
        speed={speed}
        theme={isYellowFinish ? 'sunset' : 'day'}
        roadsideExtras={isYellowFinish ? 'sunflowers' : 'none'}
      />

      <SafeAudio category="sfx" name="plim" volume={0.45} />

      <RoadSignV2
        month="SETEMBRO"
        title={isYellowFinish ? 'SETEMBRO AMARELO: A VIDA VALE MUITO!' : 'EXPOSAJ • COZINHA SHOW & MERENDEIRAS'}
        subtitle={
          isYellowFinish
            ? 'Girassóis, escuta e acolhimento na nossa estrada'
            : 'Sabores da Cozinha Show e certificação das merendeiras!'
        }
        variant={isYellowFinish ? 'warning' : 'festive'}
        enterFrame={4}
      />

      {!isYellowFinish ? (
        <>
          {/* Steaming Cozinha Show Pot + Clean Cartoon Avatars Floating on Aroma (NO Santa Moisés!) */}
          <div style={{ position: 'absolute', left: 32, top: 470, zIndex: 28 }}>
            <svg viewBox="0 0 360 250" style={{ width: 320, height: 225, overflow: 'visible' }}>
              {[0, 1, 2].map((idx) => {
                const shift = Math.sin(frame * 0.18 + idx * 1.6) * 12;
                const ax = 110 + idx * 52;
                return (
                  <path
                    key={idx}
                    d={`M ${ax} 140 Q ${ax - 20 + shift} 95 ${ax} 55 Q ${ax + 20 - shift} 15 ${ax} -25`}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinecap="round"
                    opacity="0.88"
                  />
                );
              })}
              <ellipse cx="165" cy="145" rx="90" ry="18" fill="#F97316" stroke="#1E1B4B" strokeWidth="5" />
              <path d="M75 145 L87 220 C90 236 240 236 243 220 L255 145 Z" fill="#EF4444" stroke="#1E1B4B" strokeWidth="5" />
              <text x="165" y="198" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="28" fill="#FEF08A">
                COZINHA SHOW
              </text>
            </svg>

            {['thaise', 'karina', 'max'].map((cid, idx) => {
              const floatY = Math.sin(frame * 0.16 + idx * 1.5) * 12;
              const driftX = interpolate(frame, [0, 420], [180 + idx * 45, 70 + idx * 55], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={cid}
                  style={{
                    position: 'absolute',
                    left: driftX,
                    top: -40 + idx * 44 + floatY,
                  }}
                >
                  <SafePhoto
                    characterId={cid}
                    variant="avatar"
                    style={{ width: 76, height: 76, border: '4px solid #1E1B4B', boxShadow: '4px 4px 0px #1E1B4B' }}
                  />
                </div>
              );
            })}
          </div>

          {/* GIANT Dual Real Photos for ExpoSaj & Merendeiras */}
          <HeroPhotoStage
            photos={[...exposajPhotos, ...merendeirasPhotos]}
            fallbackLabels={['ExpoSaj Cozinha Show', 'Capacitação das Merendeiras']}
            title="EXPOSAJ & MERENDEIRAS"
            subtitle="10 registros únicos de Setembro!"
            mode="dual"
            startFrame={8}
            durationFrames={425}
            loop={false}
            width={1320}
            height={575}
            accentColor="#FB923C"
            style={{ position: 'absolute', right: 44, top: 170, zIndex: 25 }}
          />
        </>
      ) : (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 235,
            transform: `translateX(-50%) scale(${ribbonScale})`,
            zIndex: 30,
          }}
        >
          <div
            style={{
              backgroundColor: '#FEF08A',
              border: '7px solid #1E1B4B',
              borderRadius: 32,
              padding: '28px 54px',
              boxShadow: '12px 12px 0px #1E1B4B',
              display: 'flex',
              alignItems: 'center',
              gap: 30,
            }}
          >
            <svg viewBox="0 0 80 100" style={{ width: 92, height: 112 }}>
              <path d="M24 90 L44 45 C52 25 46 8 34 8 C22 8 16 25 24 45 L46 90" fill="none" stroke="#EAB308" strokeWidth="16" strokeLinecap="round" />
              <path d="M24 90 L44 45 C52 25 46 8 34 8 C22 8 16 25 24 45 L46 90" fill="none" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <div>
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 60, color: '#1E1B4B', lineHeight: 1 }}>
                SETEMBRO AMARELO 🌻
              </div>
              <div style={{ fontFamily: FONT_FREDOKA, fontSize: 30, fontWeight: 700, color: '#854D0E', marginTop: 8 }}>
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
        routeBadge="CARRETA CASTRO ALVES"
        bannerText={isYellowFinish ? 'SETEMBRO AMARELO • CUIDE DE QUEM VOCÊ AMA' : 'CARRETA CASTRO ALVES • EXPOSAJ!'}
        scale={0.6}
        style={{ position: 'absolute', left: 120, top: 790, zIndex: 18, transformOrigin: 'left top' }}
      />
    </AbsoluteFill>
  );
};
