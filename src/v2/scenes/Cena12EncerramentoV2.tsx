import React from 'react';
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { SafePhoto } from '../../components/SafePhoto';
import { SafeAudio } from '../../components/SafeAudio';
import { getAllPhotos, getSubEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_MONTSERRAT } from '../../utils/fonts';

export const Cena12EncerramentoV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const confraPhotos = getSubEventPhotos('dezembro_confraternizacao');
  // Use the remaining 6 photos (indices 7..12) NOT shown in Cena 11 — zero repeated photos!
  const remainingConfra = confraPhotos.slice(7, 13);
  const allPhotos = remainingConfra.length >= 6 ? remainingConfra : getAllPhotos();
  const mosaicPhotos = allPhotos.slice(0, 6);

  const speed = frame < 75 ? 0.9 : frame < 130 ? interpolate(frame, [75, 130], [0.9, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const travel = frame < 75 ? frame * 10.5 : 75 * 10.5 + interpolate(frame, [75, 130], [0, 260], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const carreta1X = interpolate(frame, [0, 125], [-160, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carreta2X = interpolate(frame, [0, 125], [-100, 1020], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ribbonBroken = frame >= 70;
  const castPop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: { damping: 11, stiffness: 140 },
  });
  const messagePop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 12, stiffness: 130 },
  });
  const beepPop = spring({
    frame: Math.max(0, frame - 395),
    fps,
    config: { damping: 10, stiffness: 170 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} travel={travel} theme="festive" />

      <Sequence from={70} durationInFrames={150}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>
      <Sequence from={392} durationInFrames={80}>
        <SafeAudio category="sfx" name="buzina" volume={0.95} />
      </Sequence>

      <ConfettiBurst
        startFrame={70}
        durationFrames={380}
        count={76}
        originX={960}
        originY={360}
        spread={940}
        seed="finish-v2"
      />

      {!ribbonBroken && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 470,
            transform: 'translateX(-50%)',
            zIndex: 14,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <div style={{ width: 18, height: 340, backgroundColor: '#FACC15', border: '4px solid #1E1B4B' }} />
          <div
            style={{
              width: 720,
              height: 76,
              backgroundColor: '#EF4444',
              border: '6px solid #1E1B4B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_BANGERS,
              fontSize: 54,
              color: '#FEF08A',
              letterSpacing: '0.1em',
            }}
          >
            🏁 LINHA DE CHEGADA 2026 🏁
          </div>
          <div style={{ width: 18, height: 340, backgroundColor: '#FACC15', border: '4px solid #1E1B4B' }} />
        </div>
      )}

      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        headlights
        sparkle
        decorations={['christmas']}
        speed={speed}
        travel={travel}
        routeBadge="CARRETA CASTRO ALVES"
        bannerText="CARRETA CASTRO ALVES • MISSÃO CUMPRIDA!"
        scale={0.82}
        style={{ position: 'absolute', left: carreta1X, top: 600, zIndex: 16 }}
      />
      <Carreta
        variant="carreta2"
        driverId="shirley"
        headlights
        sparkle
        decorations={['christmas']}
        speed={speed}
        travel={travel}
        routeBadge="CARRETA TAPEROÁ"
        bannerText="CARRETA TAPEROÁ • ATÉ 2027!"
        scale={0.82}
        style={{ position: 'absolute', left: carreta2X, top: 600, zIndex: 16 }}
      />

      {/* Bigger 6-Photo Animated Team Gallery across the top */}
      {frame >= 120 && (
        <div
          style={{
            position: 'absolute',
            top: 28,
            left: 52,
            right: 52,
            zIndex: 28,
            display: 'grid',
            gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
            gap: 16,
            transform: `scale(${castPop})`,
          }}
        >
          {mosaicPhotos.map((src, idx) => (
            <div
              key={src}
              style={{
                backgroundColor: '#FFFFFF',
                border: '5px solid #1E1B4B',
                borderRadius: 16,
                padding: 7,
                boxShadow: '6px 6px 0px #1E1B4B',
                transform: `rotate(${idx % 2 === 0 ? -2.5 : 2.5}deg)`,
                height: 195,
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: 10, backgroundColor: '#0F172A' }}>
                <Img
                  src={staticFile(src)}
                  alt=""
                  style={{ position: 'absolute', inset: -10, width: 'calc(100% + 20px)', height: 'calc(100% + 20px)', objectFit: 'cover', filter: 'blur(10px) brightness(0.7)' }}
                />
                <Img
                  src={staticFile(src)}
                  alt="Equipe 2026"
                  style={{ position: 'relative', width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Final Heartfelt Message */}
      {frame >= 165 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 255,
            transform: `translateX(-50%) scale(${messagePop})`,
            zIndex: 35,
            width: 1360,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: '7px solid #FACC15',
              borderRadius: 32,
              padding: '26px 48px',
              boxShadow: '12px 12px 0px #1E1B4B',
            }}
          >
            <div
              style={{
                fontFamily: FONT_BANGERS,
                fontSize: 60,
                color: '#FACC15',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
              }}
            >
              “Obrigado por rodar cada quilômetro com a gente em 2026. Que venha 2027!”
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: FONT_MONTSERRAT,
                fontSize: 28,
                fontWeight: 700,
                color: '#E2E8F0',
                letterSpacing: '0.08em',
              }}
            >
              SENAC SANTO ANTÔNIO DE JESUS • EQUIPE SHOW DE BOLA 2026
            </div>
          </div>
        </div>
      )}

      {/* Foreground Cast: Jeferson, Bruno, Fernanda (sweat drop), Shirley */}
      {frame >= 130 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 515,
            transform: `translateX(-50%) scale(${castPop})`,
            zIndex: 33,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 30,
          }}
        >
          {[
            { id: 'jefferson', label: 'Jeferson', sunglasses: false, sweat: false },
            { id: 'bruno', label: 'Bruno (C. Alves)', sunglasses: true, sweat: false },
            { id: 'fernanda', label: 'Ag. Fernanda (PF)', sunglasses: true, sweat: true },
            { id: 'shirley', label: 'Shirlei (Taperoá)', sunglasses: false, sweat: false },
          ].map((member) => (
            <div key={member.id} className="relative flex flex-col items-center">
              <SafePhoto
                characterId={member.id}
                sunglasses={member.sunglasses}
                variant="avatar"
                style={{
                  width: 165,
                  height: 165,
                  border: '6px solid #FACC15',
                  boxShadow: '0 0 0 5px #1E1B4B, 8px 8px 0px #1E1B4B',
                }}
              />
              {member.sweat && (
                <svg
                  viewBox="0 0 40 50"
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: -6,
                    width: 36,
                    height: 46,
                    transform: `translateY(${Math.sin(frame * 0.35) * 5}px)`,
                  }}
                >
                  <path
                    d="M20 4 C20 4 36 24 36 34 C36 42 29 48 20 48 C11 48 4 42 4 34 C4 24 20 4 20 4 Z"
                    fill="#38BDF8"
                    stroke="#1E1B4B"
                    strokeWidth="4"
                  />
                </svg>
              )}
              <div
                style={{
                  marginTop: -12,
                  backgroundColor: '#FACC15',
                  border: '4px solid #1E1B4B',
                  borderRadius: 999,
                  padding: '4px 20px',
                  fontFamily: FONT_BANGERS,
                  fontSize: 28,
                  color: '#1E1B4B',
                }}
              >
                {member.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Closing Cheerful BEEP-BEEP! */}
      {frame >= 395 && (
        <div
          style={{
            position: 'absolute',
            right: 95,
            bottom: 75,
            zIndex: 45,
            transform: `scale(${beepPop}) rotate(-8deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '6px solid #1E1B4B',
              borderRadius: 24,
              padding: '12px 36px',
              boxShadow: '9px 9px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 64,
              color: '#DC2626',
              letterSpacing: '0.08em',
            }}
          >
            📣 BEEP-BEEP!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
