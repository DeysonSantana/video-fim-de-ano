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

export const Cena05JunhoV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const junePhotos = getEventPhotos('06_junho_festas');

  // Reordered Timeline per user request:
  // Beat 1 (0..280): São João, Copa & Formatura RH — GIANT Dual Real Photos
  // Beat 2 (280..600): PRIMEIRO ocorre a limpeza da carreta (Pit-Stop F1 com Renan & Moisés, foam 410..470, PLIM!)
  // Beat 3 (600..840): DEPOIS a visita de Jaquinson do RH com a carreta já brilhando!

  const isPhotoBeat = frame < 280;
  const isPitStop = frame >= 280 && frame < 600;
  const isJaquinsonVisit = frame >= 600;

  const speed = frame < 280 ? 0.75 : frame < 320 ? interpolate(frame, [280, 320], [0.75, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const dirty =
    frame < 270
      ? 0
      : frame < 445
        ? interpolate(frame, [270, 310], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 0;
  const isClean = frame >= 460;

  const carretaScale = interpolate(frame, [265, 315], [0.6, 0.94], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carretaTop = interpolate(frame, [265, 315], [785, 620], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carretaLeft = interpolate(frame, [265, 315], [120, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pitCrewPop = spring({
    frame: Math.max(0, frame - 325),
    fps,
    config: { damping: 11, stiffness: 145 },
  });

  const plimPop = spring({
    frame: Math.max(0, frame - 480),
    fps,
    config: { damping: 9, stiffness: 160 },
  });

  const jaquinsonPop = spring({
    frame: Math.max(0, frame - 608),
    fps,
    config: { damping: 10, stiffness: 140 },
  });

  // 2 seconds (60 frames: 410..470) soap foam screen coverage
  const foamOpacity =
    frame < 400
      ? 0
      : frame < 415
        ? interpolate(frame, [400, 415], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : frame <= 470
          ? 1
          : interpolate(frame, [470, 490], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} theme="day" />

      {/* SFX */}
      <Sequence from={285} durationInFrames={50}>
        <SafeAudio category="sfx" name="freio" volume={0.8} />
      </Sequence>
      <Sequence from={325} durationInFrames={130}>
        <SafeAudio category="sfx" name="pitstop" volume={0.9} />
      </Sequence>
      <Sequence from={475} durationInFrames={70}>
        <SafeAudio category="sfx" name="plim" volume={0.95} />
      </Sequence>
      <Sequence from={608} durationInFrames={140}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>

      <RoadSignV2
        month="JUNHO"
        title={
          isPhotoBeat
            ? 'SÃO JOÃO, COPA & FORMATURA DE RH!'
            : isPitStop
              ? 'PIT-STOP! LIMPANDO A CARRETA DE CASTRO ALVES!'
              : 'VISITA DE JAQUINSON DO RH!'
        }
        subtitle={
          isPhotoBeat
            ? 'Festas juninas, torcida pela seleção e formatura!'
            : isPitStop
              ? 'Renan e Moisés se esforçam ao máximo para lavar a carreta do Bruno!'
              : 'Carreta de Castro Alves brilhando para receber Jaquinson do RH!'
        }
        variant={isJaquinsonVisit ? 'milestone' : 'festive'}
        enterFrame={4}
      />

      {/* São João Bunting + Copa Soccer Balls + Grad Caps */}
      <svg viewBox="0 0 1920 260" style={{ position: 'absolute', top: 0, left: 0, width: 1920, height: 260, pointerEvents: 'none', zIndex: 14 }}>
        <path d="M0 135 Q480 200 960 138 Q1440 200 1920 135" fill="none" stroke="#1E1B4B" strokeWidth="5" />
        {Array.from({ length: 22 }).map((_, i) => {
          const bx = 40 + i * 86;
          const by = 146 + Math.sin((bx / 960) * Math.PI) * 38;
          const colors = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6', '#F97316'];
          return (
            <polygon
              key={i}
              points={`${bx},${by} ${bx + 42},${by} ${bx + 21},${by + 44}`}
              fill={colors[i % colors.length]}
              stroke="#1E1B4B"
              strokeWidth="3"
            />
          );
        })}
      </svg>

      {/* Beat 1: GIANT Dual Real Photos (São João, Copa, Formatura RH) */}
      {isPhotoBeat && (
        <HeroPhotoStage
          photos={junePhotos}
          fallbackLabels={['São João e Copa', 'Formatura de RH']}
          title="JUNHO • SÃO JOÃO, COPA & FORMATURA RH"
          subtitle="6 fotos reais sem repetição!"
          mode="dual"
          startFrame={8}
          durationFrames={268}
          loop={false}
          width={1320}
          height={575}
          accentColor="#FACC15"
          style={{
            position: 'absolute',
            left: '50%',
            top: 170,
            transform: 'translateX(-50%)',
            zIndex: 25,
          }}
        />
      )}

      {/* Carreta de Castro Alves (Bruno) */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={speed}
        dirty={dirty}
        sparkle={isClean}
        decorations={['flags']}
        routeBadge="CARRETA CASTRO ALVES"
        passengers={isJaquinsonVisit ? [{ id: 'jaquinson', label: 'Jaquinson RH' }] : []}
        bannerText={
          isClean
            ? 'CARRETA DE CASTRO ALVES (BRUNO) BRILHANDO!'
            : 'CARRETA DE CASTRO ALVES (BRUNO) • POEIRA PESADA!'
        }
        scale={carretaScale}
        style={{
          position: 'absolute',
          left: carretaLeft,
          top: carretaTop,
          zIndex: 18,
          transformOrigin: 'left top',
        }}
      />

      {/* Beat 2: Pit-Stop Cleaning First (280..599) — Heavy Effort! */}
      {isPitStop && (
        <>
          <div style={{ position: 'absolute', left: 410, top: 245, zIndex: 32 }}>
            <ComicBubble
              text="UFF! QUE POEIRA NA CARRETA DE CASTRO ALVES! FORÇA TOTAL, RENAN E MOISÉS!"
              speaker="OPERAÇÃO LAVAGEM PESADA"
              variant="shout"
              tailPosition="bottom-left"
              enterFrame={310}
              fontSize={34}
              maxWidth={660}
            />
          </div>

          {frame < 485 && (
            <div
              style={{
                position: 'absolute',
                left: 1090,
                top: 465,
                zIndex: 28,
                display: 'flex',
                gap: 36,
                transform: `scale(${pitCrewPop})`,
              }}
            >
              {[
                { id: 'renan', label: 'Renan (Esfregando!)' },
                { id: 'moises', label: 'Moisés (No Suor!)' },
              ].map((crew, i) => {
                const frantic = Math.sin(frame * 0.9 + i * 2) * 16;
                const sweatDrop = (frame * 3 + i * 18) % 36;
                return (
                  <div
                    key={crew.id}
                    className="relative flex flex-col items-center"
                    style={{ transform: `translateX(${frantic}px) rotate(${frantic * 0.6}deg)` }}
                  >
                    <SafePhoto
                      characterId={crew.id}
                      variant="avatar"
                      style={{
                        width: 175,
                        height: 175,
                        border: '6px solid #1E1B4B',
                        boxShadow: '7px 7px 0px #1E1B4B',
                      }}
                    />
                    {/* Animated Cartoon Effort Sweat Drops */}
                    <svg
                      viewBox="0 0 80 60"
                      style={{
                        position: 'absolute',
                        top: -16,
                        right: -24,
                        width: 72,
                        height: 54,
                        pointerEvents: 'none',
                      }}
                    >
                      <path
                        d={`M 20 ${28 - sweatDrop * 0.3} C20 ${28 - sweatDrop * 0.3} 32 42 32 48 C32 54 27 58 20 58 C13 58 8 54 8 48 C8 42 20 ${28 - sweatDrop * 0.3} 20 ${28 - sweatDrop * 0.3} Z`}
                        fill="#38BDF8"
                        stroke="#1E1B4B"
                        strokeWidth="3.5"
                      />
                      <path
                        d={`M 56 ${18 - sweatDrop * 0.25} C56 ${18 - sweatDrop * 0.25} 66 30 66 36 C66 41 62 45 56 45 C50 45 46 41 46 36 C46 30 56 ${18 - sweatDrop * 0.25} 56 ${18 - sweatDrop * 0.25} Z`}
                        fill="#BAE6FD"
                        stroke="#1E1B4B"
                        strokeWidth="3"
                      />
                    </svg>
                    <div
                      style={{
                        marginTop: 8,
                        backgroundColor: '#38BDF8',
                        color: '#1E1B4B',
                        border: '4px solid #1E1B4B',
                        borderRadius: 999,
                        padding: '4px 18px',
                        fontFamily: FONT_FREDOKA,
                        fontSize: 23,
                        fontWeight: 700,
                      }}
                    >
                      {crew.label}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {frame >= 480 && (
            <div
              style={{
                position: 'absolute',
                left: 980,
                top: 380,
                zIndex: 45,
                transform: `scale(${plimPop}) rotate(-6deg)`,
              }}
            >
              <div
                style={{
                  backgroundColor: '#FEF08A',
                  border: '6px solid #1E1B4B',
                  borderRadius: 26,
                  padding: '12px 40px',
                  boxShadow: '10px 10px 0px #1E1B4B',
                  fontFamily: FONT_BANGERS,
                  fontSize: 72,
                  color: '#16A34A',
                }}
              >
                ✨ PLIM!! BRILHANDO! ✨
              </div>
            </div>
          )}
        </>
      )}

      {/* Soap Foam Overlay */}
      {foamOpacity > 0 && (
        <AbsoluteFill style={{ opacity: foamOpacity, zIndex: 44, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(224, 242, 254, 0.94)' }} />
          <ConfettiBurst
            startFrame={400}
            durationFrames={95}
            count={65}
            originX={960}
            originY={540}
            mode="foam"
            spread={900}
            seed="pitstop-foam-v2"
          />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '6px solid #1E1B4B',
                borderRadius: 30,
                padding: '18px 48px',
                boxShadow: '10px 10px 0px #1E1B4B',
                fontFamily: FONT_BANGERS,
                fontSize: 72,
                color: '#0284C7',
              }}
            >
              ESPUMA TOTAL!! SHHHHHHH!
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Beat 3: THEN Jaquinson from RH Visits! (600..840) */}
      {isJaquinsonVisit && (
        <>
          <ConfettiBurst
            startFrame={608}
            durationFrames={210}
            count={50}
            originX={1380}
            originY={450}
            spread={650}
            seed="jaquinson-rh-v2"
          />

          <div
            style={{
              position: 'absolute',
              left: 1180,
              top: 430,
              zIndex: 32,
              transform: `scale(${jaquinsonPop})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <SafePhoto
              characterId="jaquinson"
              variant="avatar"
              style={{
                width: 240,
                height: 240,
                border: '7px solid #FACC15',
                boxShadow: '0 0 0 5px #1E1B4B, 10px 10px 0px #1E1B4B',
              }}
            />
            <div
              style={{
                marginTop: -18,
                backgroundColor: '#EA580C',
                color: '#FFFFFF',
                border: '5px solid #1E1B4B',
                borderRadius: 999,
                padding: '6px 28px',
                fontFamily: FONT_BANGERS,
                fontSize: 38,
                boxShadow: '5px 5px 0px #1E1B4B',
              }}
            >
              JAQUINSON DO RH
            </div>
          </div>

          <div style={{ position: 'absolute', left: 930, top: 205, zIndex: 35 }}>
            <ComicBubble
              text="Carreta brilhando e equipe nota 10! Cheguei pra visita do RH!"
              speaker="JAQUINSON • RH"
              variant="shout"
              tailPosition="bottom-right"
              enterFrame={625}
              fontSize={36}
              maxWidth={620}
            />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
