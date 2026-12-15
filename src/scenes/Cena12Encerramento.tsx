import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SafePhoto } from '../components/SafePhoto';
import { SafeAudio } from '../components/SafeAudio';
import { getAllPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA, FONT_MONTSERRAT } from '../utils/fonts';

export const Cena12Encerramento: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const allPhotos = getAllPhotos();
  const mosaicPhotos = allPhotos.slice(0, 8);

  // Trucks cross finish ribbon around frame 55 and park smoothly by frame 95
  const speed = frame < 55 ? 1.1 : frame < 95 ? interpolate(frame, [55, 95], [1.1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const travel = frame < 55 ? frame * 13 : 55 * 13 + interpolate(frame, [55, 95], [0, 260], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const carreta1X = interpolate(frame, [0, 95], [-120, 170], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carreta2X = interpolate(frame, [0, 95], [-80, 980], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ribbonBroken = frame >= 52;
  const castPop = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 10, stiffness: 150 },
  });
  const messagePop = spring({
    frame: Math.max(0, frame - 125),
    fps,
    config: { damping: 11, stiffness: 140 },
  });
  const beepPop = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: { damping: 9, stiffness: 180 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} travel={travel} theme="festive" />

      {/* Celebratory SFX */}
      <Sequence from={52} durationInFrames={120}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>
      <Sequence from={242} durationInFrames={58}>
        <SafeAudio category="sfx" name="buzina" volume={0.95} />
      </Sequence>

      <ConfettiBurst
        startFrame={52}
        durationFrames={230}
        count={68}
        originX={960}
        originY={360}
        spread={920}
        seed="finish-2026"
      />

      {/* Finish Line Posts & "2026" Ribbon */}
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
              width: 680,
              height: 68,
              backgroundColor: '#EF4444',
              border: '5px solid #1E1B4B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_BANGERS,
              fontSize: 48,
              color: '#FEF08A',
              letterSpacing: '0.1em',
            }}
          >
            🏁 LINHA DE CHEGADA 2026 🏁
          </div>
          <div style={{ width: 18, height: 340, backgroundColor: '#FACC15', border: '4px solid #1E1B4B' }} />
        </div>
      )}

      {/* Both Carretas Parked Side-by-Side */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        headlights
        sparkle
        decorations={['christmas']}
        speed={speed}
        travel={travel}
        bannerText="CARRETA 1 • MISSÃO CUMPRIDA!"
        scale={0.84}
        style={{ position: 'absolute', left: carreta1X, top: 590, zIndex: 16 }}
      />
      <Carreta
        variant="carreta2"
        driverId="shirley"
        headlights
        sparkle
        decorations={['christmas']}
        speed={speed}
        travel={travel}
        bannerText="CARRETA 2 • ATÉ 2027!"
        scale={0.84}
        style={{ position: 'absolute', left: carreta2X, top: 590, zIndex: 16 }}
      />

      {/* Team Mosaic Strip in the Sky */}
      {frame >= 90 && (
        <div
          style={{
            position: 'absolute',
            top: 34,
            left: 56,
            right: 56,
            zIndex: 26,
            display: 'grid',
            gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
            gap: 12,
            transform: `scale(${castPop})`,
          }}
        >
          {mosaicPhotos.length > 0
            ? mosaicPhotos.map((src, idx) => (
                <div
                  key={src}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '4px solid #1E1B4B',
                    borderRadius: 12,
                    padding: 5,
                    boxShadow: '4px 4px 0px #1E1B4B',
                    transform: `rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                    height: 112,
                  }}
                >
                  <SafePhoto
                    src={src}
                    variant="card"
                    style={{ width: '100%', height: '100%', border: '2px solid #1E1B4B' }}
                  />
                </div>
              ))
            : ['edson', 'miguel', 'goretti', 'renan', 'moises', 'jaquinson', 'thaise', 'zenaide'].map((cid, idx) => (
                <div key={cid} style={{ transform: `rotate(${idx % 2 === 0 ? -3 : 3}deg)` }}>
                  <SafePhoto characterId={cid} showLabel variant="card" style={{ width: '100%', height: 112 }} />
                </div>
              ))}
        </div>
      )}

      {/* Main Trio (Bruno, Shirley, Fernanda with comic sweat drop) */}
      {frame >= 95 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 475,
            transform: `translateX(-50%) scale(${castPop})`,
            zIndex: 32,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 28,
          }}
        >
          {[
            { id: 'bruno', label: 'Bruno', sunglasses: true, sweat: false },
            { id: 'fernanda', label: 'Fernanda (Ufa!)', sunglasses: false, sweat: true },
            { id: 'shirley', label: 'Shirley', sunglasses: false, sweat: false },
          ].map((member) => (
            <div key={member.id} className="relative flex flex-col items-center">
              <SafePhoto
                characterId={member.id}
                sunglasses={member.sunglasses}
                variant="avatar"
                style={{
                  width: 158,
                  height: 158,
                  border: '6px solid #FACC15',
                  boxShadow: '0 0 0 5px #1E1B4B, 7px 7px 0px #1E1B4B',
                }}
              />
              {member.sweat && (
                <svg
                  viewBox="0 0 40 50"
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: -6,
                    width: 34,
                    height: 44,
                    transform: `translateY(${Math.sin(frame * 0.4) * 5}px)`,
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
                  border: '3.5px solid #1E1B4B',
                  borderRadius: 999,
                  padding: '3px 18px',
                  fontFamily: FONT_BANGERS,
                  fontSize: 24,
                  color: '#1E1B4B',
                }}
              >
                {member.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Final Institutional & Heartfelt Message */}
      {frame >= 125 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 205,
            transform: `translateX(-50%) scale(${messagePop})`,
            zIndex: 35,
            width: 1220,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: '6px solid #FACC15',
              borderRadius: 30,
              padding: '24px 42px',
              boxShadow: '10px 10px 0px #1E1B4B',
            }}
          >
            <div
              style={{
                fontFamily: FONT_BANGERS,
                fontSize: 52,
                color: '#FACC15',
                letterSpacing: '0.04em',
                lineHeight: 1.12,
              }}
            >
              “Obrigado por rodar cada quilômetro com a gente em 2026. Que venha 2027!”
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_MONTSERRAT,
                fontSize: 22,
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

      {/* Closing Cheerful BEEP-BEEP! Comic Burst */}
      {frame >= 245 && (
        <div
          style={{
            position: 'absolute',
            right: 110,
            bottom: 85,
            zIndex: 45,
            transform: `scale(${beepPop}) rotate(-8deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '6px solid #1E1B4B',
              borderRadius: 22,
              padding: '10px 30px',
              boxShadow: '8px 8px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 56,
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
