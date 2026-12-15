import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { SafePhoto } from '../../components/SafePhoto';
import { ComicBubble } from '../../components/ComicBubble';
import { SafeAudio } from '../../components/SafeAudio';
import { RoadSignV2 } from '../components/RoadSignV2';
import { HeroPhotoStage } from '../components/HeroPhotoStage';
import { getEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

const NEW_PASSENGERS = [
  { id: 'thaise', label: 'Thaise' },
  { id: 'laize', label: 'Laíze' },
  { id: 'max', label: 'Max' },
  { id: 'alessandra', label: 'Alessandra' },
  { id: 'karina', label: 'Karina' },
  { id: 'edson', label: 'Seu Edson' },
];

export const Cena02FevereiroV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const carnivalPhotos = getEventPhotos('02_fevereiro_carnaval');

  // 0..360: Photo showcase hero (14 real Carnival photos!) with compact Carreta below
  // 360..590: Braking at PONTO: NOVOS PASSAGEIROS + boarding
  // 590..840: Dramatic spotlight on Seu Edson ("Agora eu sou Efetivado!")

  const isPhotoBeat = frame < 360;
  const isSpotlight = frame >= 590;

  const speed =
    frame < 340
      ? 0.7
      : frame < 410
        ? interpolate(frame, [340, 410], [0.7, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 0;

  const travel =
    frame < 340
      ? frame * 8.4
      : frame < 410
        ? 340 * 8.4 + interpolate(frame, [340, 410], [0, 260], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 340 * 8.4 + 260;

  const braking =
    frame >= 340 && frame <= 410
      ? Math.sin(interpolate(frame, [340, 410], [0, Math.PI]))
      : 0;

  const carretaScale = interpolate(frame, [340, 395], [0.58, 0.9], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carretaTop = interpolate(frame, [340, 395], [785, 625], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carretaX = interpolate(frame, [340, 410], [60, 190], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const edsonHeroScale = spring({
    frame: Math.max(0, frame - 595),
    fps,
    config: { damping: 10, stiffness: 145 },
  });

  const boardedCount = frame < 425 ? 0 : Math.min(6, Math.floor((frame - 425) / 26) + 1);

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} travel={travel} theme="day" />

      {/* SFX */}
      <Sequence from={340} durationInFrames={70}>
        <SafeAudio category="sfx" name="freio" volume={0.85} />
      </Sequence>
      <Sequence from={592} durationInFrames={130}>
        <SafeAudio category="sfx" name="fanfarra" volume={0.9} />
      </Sequence>
      <Sequence from={610} durationInFrames={160}>
        <SafeAudio category="sfx" name="aplausos" volume={0.75} />
      </Sequence>
      <Sequence from={620} durationInFrames={150}>
        <SafeAudio category="falas" name="seu_edson" volume={1} />
      </Sequence>

      <RoadSignV2
        month="FEVEREIRO"
        title="ALMOÇO DE CARNAVAL & NOVOS PASSAGEIROS"
        subtitle="Folia da equipe e grandes reforços embarcando!"
        variant="festive"
        enterFrame={4}
      />

      {/* Carnival Confetti */}
      <ConfettiBurst startFrame={10} durationFrames={220} count={45} originX={960} originY={160} spread={900} seed="carnival-v2" />

      {/* GIANT Dual Real Photo Stage during Carnival Beat */}
      {isPhotoBeat && (
        <>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.25)',
              zIndex: 14,
            }}
          />
          <HeroPhotoStage
            photos={carnivalPhotos}
            fallbackLabels={['Almoço de Carnaval 2026', 'Equipe em Festa']}
            title="ALMOÇO DE CARNAVAL 2026"
            subtitle="14 fotos reais sem repetição!"
            mode="dual"
            startFrame={8}
            durationFrames={348}
            loop={false}
            width={1320}
            height={575}
            accentColor="#FACC15"
            style={{
              position: 'absolute',
              left: '50%',
              top: 165,
              transform: 'translateX(-50%)',
              zIndex: 25,
            }}
          />
        </>
      )}

      {/* Bus Stop Sign: NOVOS PASSAGEIROS */}
      {frame >= 330 && !isSpotlight && (
        <div
          style={{
            position: 'absolute',
            left: 1080,
            top: 250,
            zIndex: 16,
            transform: `scale(${spring({ frame: frame - 330, fps, config: { damping: 11, stiffness: 140 } })})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '6px solid #1E1B4B',
              borderRadius: 20,
              padding: '12px 28px',
              boxShadow: '7px 7px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 40,
              color: '#1E1B4B',
              textAlign: 'center',
            }}
          >
            🚏 PONTO: NOVOS PASSAGEIROS
          </div>
          <div
            style={{
              width: 16,
              height: 410,
              backgroundColor: '#64748B',
              border: '3px solid #1E1B4B',
              margin: '0 auto',
            }}
          />
        </div>
      )}

      {/* Carreta Castro Alves (Bruno) */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={speed}
        travel={travel}
        braking={braking}
        routeBadge="CARRETA CASTRO ALVES"
        bannerText="BLOCO DA CARRETA DE CASTRO ALVES!"
        passengers={NEW_PASSENGERS.slice(0, Math.min(4, boardedCount))}
        scale={carretaScale}
        style={{
          position: 'absolute',
          left: carretaX,
          top: carretaTop,
          zIndex: 18,
          transformOrigin: 'left top',
        }}
      />

      {braking > 0.35 && (
        <div
          style={{
            position: 'absolute',
            left: 200,
            top: 525,
            zIndex: 35,
            transform: 'rotate(-8deg)',
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '5px solid #1E1B4B',
              borderRadius: 18,
              padding: '8px 24px',
              boxShadow: '6px 6px 0px #1E1B4B',
              fontFamily: FONT_BANGERS,
              fontSize: 50,
              color: '#DC2626',
            }}
          >
            SKRRRRRT!!
          </div>
        </div>
      )}

      {/* Boarding Characters Grid (370..590) */}
      {frame >= 380 && !isSpotlight && (
        <div
          style={{
            position: 'absolute',
            left: 1010,
            top: 390,
            width: 840,
            zIndex: 25,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 22,
          }}
        >
          {NEW_PASSENGERS.map((p, idx) => {
            const pStart = 400 + idx * 26;
            if (frame < pStart) return <div key={p.id} />;
            const pop = spring({
              frame: Math.max(0, frame - pStart),
              fps,
              config: { damping: 11, stiffness: 145 },
            });
            const hopY = Math.sin(Math.max(0, frame - pStart) * 0.3) * -8;
            return (
              <div
                key={p.id}
                className="flex flex-col items-center"
                style={{ transform: `scale(${pop}) translateY(${hopY}px)` }}
              >
                <SafePhoto
                  characterId={p.id}
                  variant="avatar"
                  style={{
                    width: 128,
                    height: 128,
                    border: '5px solid #1E1B4B',
                    boxShadow: '5px 5px 0px #1E1B4B',
                  }}
                />
                <span
                  style={{
                    marginTop: 6,
                    backgroundColor: p.id === 'edson' ? '#16A34A' : '#FACC15',
                    color: p.id === 'edson' ? '#FFFFFF' : '#1E1B4B',
                    border: '3.5px solid #1E1B4B',
                    borderRadius: 999,
                    padding: '3px 16px',
                    fontFamily: FONT_FREDOKA,
                    fontSize: 24,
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

      {/* Dramatic Spotlight on Seu Edson */}
      {isSpotlight && (
        <AbsoluteFill style={{ zIndex: 42 }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.8)' }} />
          <svg viewBox="0 0 1920 1080" className="w-full h-full block" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="edson-spot-v2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#FACC15" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <polygon points="960,-20 500,1080 1420,1080" fill="url(#edson-spot-v2)" />
            <ellipse cx="960" cy="905" rx="360" ry="56" fill="#FEF08A" opacity="0.45" />
          </svg>

          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 385,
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
                width: 350,
                height: 350,
                border: '8px solid #FACC15',
                boxShadow: '0 0 0 6px #1E1B4B, 0 24px 50px rgba(0,0,0,0.65)',
              }}
            />
            <div
              style={{
                marginTop: -24,
                backgroundColor: '#16A34A',
                border: '5px solid #1E1B4B',
                borderRadius: 999,
                padding: '8px 40px',
                fontFamily: FONT_BANGERS,
                fontSize: 50,
                color: '#FEF08A',
                letterSpacing: '0.06em',
                boxShadow: '6px 6px 0px #1E1B4B',
              }}
            >
              SEU EDSON — PATRIMÔNIO OFICIAL!
            </div>
          </div>

          <div style={{ position: 'absolute', left: '50%', top: 120, transform: 'translateX(-50%)' }}>
            <ComicBubble
              text="Agora eu sou Efetivado!"
              speaker="SEU EDSON"
              variant="dramatic"
              tailPosition="bottom-left"
              enterFrame={615}
              fontSize={64}
              maxWidth={820}
            />
          </div>

          <ConfettiBurst
            startFrame={600}
            durationFrames={230}
            count={75}
            originX={960}
            originY={280}
            spread={860}
            seed="edson-v2"
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
