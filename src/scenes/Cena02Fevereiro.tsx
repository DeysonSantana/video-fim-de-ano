import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { PhotoGalleryOverlay } from '../components/PhotoGalleryOverlay';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SafePhoto } from '../components/SafePhoto';
import { ComicBubble } from '../components/ComicBubble';
import { SafeAudio } from '../components/SafeAudio';
import { getEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

const NEW_PASSENGERS = [
  { id: 'thaise', label: 'Thaise' },
  { id: 'laize', label: 'Laíze' },
  { id: 'max', label: 'Max' },
  { id: 'alessandra', label: 'Alessandra' },
  { id: 'karina', label: 'Karina' },
  { id: 'edson', label: 'Seu Edson' },
];

export const Cena02Fevereiro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const carnivalPhotos = getEventPhotos('02_fevereiro_carnaval');

  // Speed smoothly drops to 0 at frame 170 when braking for new passengers
  const travel =
    frame < 140
      ? frame * 12
      : frame < 195
        ? 140 * 12 + interpolate(frame, [140, 195], [0, 320], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 140 * 12 + 320;

  const speed = frame < 140 ? 1.1 : frame < 195 ? interpolate(frame, [140, 195], [1.1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const braking = frame >= 135 && frame <= 195 ? Math.sin(interpolate(frame, [135, 195], [0, Math.PI])) : 0;

  // Carreta horizontal position
  const carretaX = interpolate(frame, [0, 80, 140, 195], [80, 260, 260, 320], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Spotlight sequence for Seu Edson (370..540)
  const spotlightActive = frame >= 370;
  const edsonHeroScale = spring({
    frame: Math.max(0, frame - 375),
    fps,
    config: { damping: 9, stiffness: 160 },
  });

  // Passengers already boarded count
  const boardedCount =
    frame < 210
      ? 0
      : Math.min(6, Math.floor((frame - 210) / 22) + 1);

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} travel={travel} theme="day" />

      {/* SFX */}
      <Sequence from={135} durationInFrames={65}>
        <SafeAudio category="sfx" name="freio" volume={0.9} />
      </Sequence>
      <Sequence from={372} durationInFrames={120}>
        <SafeAudio category="sfx" name="fanfarra" volume={0.9} />
      </Sequence>
      <Sequence from={385} durationInFrames={140}>
        <SafeAudio category="sfx" name="aplausos" volume={0.75} />
      </Sequence>
      <Sequence from={405} durationInFrames={130}>
        <SafeAudio category="falas" name="seu_edson" volume={1} />
      </Sequence>

      <RoadSign
        month="FEVEREIRO"
        title="ALMOÇO DE CARNAVAL & REFORÇOS!"
        subtitle="Alegria na avenida e novos talentos embarcando"
        variant="festive"
        enterFrame={5}
      />

      {/* Carnival Photos Gallery (frames 15..355) */}
      {frame < 365 && (
        <PhotoGalleryOverlay
          photos={carnivalPhotos}
          fallbackLabels={['Almoço de Carnaval 2026', 'Folia da Equipe Senac']}
          title="Almoço de Carnaval"
          startFrame={12}
          framesPerPhoto={24}
          layout="polaroid-stack"
          maxPhotos={14}
          width={440}
          height={335}
          style={{ position: 'absolute', right: 56, top: 36, zIndex: 26 }}
        />
      )}

      {/* Carnival Confetti Streamers */}
      <ConfettiBurst startFrame={10} durationFrames={150} count={48} originX={960} originY={180} spread={850} seed="carnival" />

      {/* Bus Stop Sign: NOVOS PASSAGEIROS */}
      {frame >= 115 && frame < 375 && (
        <div
          style={{
            position: 'absolute',
            left: 1180,
            top: 410,
            zIndex: 14,
            transform: `scale(${spring({ frame: frame - 115, fps, config: { damping: 10, stiffness: 150 } })})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '5px solid #1E1B4B',
              borderRadius: 16,
              padding: '10px 22px',
              boxShadow: '6px 6px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 32,
              color: '#1E1B4B',
              textAlign: 'center',
            }}
          >
            PONTO: NOVOS PASSAGEIROS
          </div>
          <div
            style={{
              width: 14,
              height: 280,
              backgroundColor: '#64748B',
              border: '3px solid #1E1B4B',
              margin: '0 auto',
            }}
          />
        </div>
      )}

      {/* Carreta */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={speed}
        travel={travel}
        braking={braking}
        bannerText="BLOCO DA CARRETA SENAC 2026"
        passengers={NEW_PASSENGERS.slice(0, Math.min(4, boardedCount))}
        scale={0.95}
        style={{
          position: 'absolute',
          left: carretaX,
          top: 615,
          zIndex: 18,
        }}
      />

      {/* Braking Sound Comic Bubble */}
      {braking > 0.35 && (
        <div
          style={{
            position: 'absolute',
            left: 240,
            top: 525,
            zIndex: 35,
            transform: 'rotate(-10deg)',
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '4px solid #1E1B4B',
              borderRadius: 16,
              padding: '6px 20px',
              boxShadow: '5px 5px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 42,
              color: '#DC2626',
            }}
          >
            SKRRRRRT!!
          </div>
        </div>
      )}

      {/* Boarding Queue Animation (frames 200..365) */}
      {frame >= 195 && frame < 370 && (
        <div
          style={{
            position: 'absolute',
            left: 1110,
            top: 550,
            width: 740,
            zIndex: 25,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            justifyContent: 'center',
          }}
        >
          {NEW_PASSENGERS.map((p, idx) => {
            const pStart = 205 + idx * 22;
            const pop = spring({
              frame: Math.max(0, frame - pStart),
              fps,
              config: { damping: 10, stiffness: 150 },
            });
            const hopY = Math.sin(Math.max(0, frame - pStart) * 0.35) * -10;
            const active = frame >= pStart;
            if (!active) return null;
            return (
              <div
                key={p.id}
                className="flex flex-col items-center"
                style={{
                  transform: `scale(${pop}) translateY(${hopY}px)`,
                }}
              >
                <SafePhoto
                  characterId={p.id}
                  variant="avatar"
                  style={{
                    width: 98,
                    height: 98,
                    border: '4px solid #1E1B4B',
                    boxShadow: '4px 4px 0px #1E1B4B',
                  }}
                />
                <span
                  style={{
                    marginTop: 4,
                    backgroundColor: p.id === 'edson' ? '#16A34A' : '#FACC15',
                    color: p.id === 'edson' ? '#FFFFFF' : '#1E1B4B',
                    border: '3px solid #1E1B4B',
                    borderRadius: 999,
                    padding: '2px 12px',
                    fontFamily: FONT_FREDOKA,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  {p.label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Dramatic Spotlight Moment on Seu Edson! */}
      {spotlightActive && (
        <AbsoluteFill style={{ zIndex: 40 }}>
          {/* Dimmed backdrop */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.78)',
            }}
          />

          {/* Golden Spotlight Cone */}
          <svg viewBox="0 0 1920 1080" className="w-full h-full block" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="edson-spot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FACC15" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <polygon points="960,-20 520,1080 1400,1080" fill="url(#edson-spot)" />
            <ellipse cx="960" cy="895" rx="340" ry="52" fill="#FEF08A" opacity="0.45" />
          </svg>

          {/* Hero Pose Seu Edson */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 390,
              transform: `translateX(-50%) scale(${edsonHeroScale})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <SafePhoto
              characterId="edson"
              variant="avatar"
              style={{
                width: 320,
                height: 320,
                border: '8px solid #FACC15',
                boxShadow: '0 0 0 6px #1E1B4B, 0 22px 45px rgba(0,0,0,0.6)',
              }}
            />
            <div
              style={{
                marginTop: -24,
                backgroundColor: '#16A34A',
                border: '5px solid #1E1B4B',
                borderRadius: 999,
                padding: '6px 34px',
                fontFamily: FONT_BANGERS,
                fontSize: 44,
                color: '#FEF08A',
                letterSpacing: '0.06em',
                boxShadow: '6px 6px 0px #1E1B4B',
              }}
            >
              SEU EDSON — PATRIMÔNIO OFICIAL!
            </div>
          </div>

          {/* Giant Hero Speech Bubble */}
          <div style={{ position: 'absolute', left: '50%', top: 135, transform: 'translateX(-50%)' }}>
            <ComicBubble
              text="Agora eu sou Efetivado!"
              speaker="SEU EDSON"
              variant="dramatic"
              tailPosition="bottom-left"
              enterFrame={390}
              fontSize={58}
              maxWidth={740}
            />
          </div>

          <ConfettiBurst
            startFrame={375}
            durationFrames={165}
            count={70}
            originX={960}
            originY={300}
            spread={820}
            seed="edson-hero"
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
