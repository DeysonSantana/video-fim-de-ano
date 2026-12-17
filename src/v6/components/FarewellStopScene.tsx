import React from 'react';
import { AbsoluteFill, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ComicBubble } from '../../components/ComicBubble';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { SenacRoadBackdrop, V3RoadTheme } from '../../v3/components/SenacRoadBackdrop';
import { SenacSignPlate } from '../../v3/components/SenacSignPlate';
import { V3Character, V3Pose } from '../../v3/components/V3Character';
import { FONT_BANGERS, FONT_FREDOKA, FONT_MONTSERRAT } from '../../utils/fonts';

export interface FarewellCharacterDef {
  id: string;
  label: string;
  targetX: number;
  delay?: number;
  height?: number;
}

export interface FarewellPhotoCard {
  src: string;
  title: string;
  caption: string;
  dateLabel?: string;
}

export interface FarewellStopSceneProps {
  monthEyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  stopName: string;
  theme?: V3RoadTheme;
  carretaAccent?: 'taperoa' | 'castro-alves';
  carretaBaseLabel: string;
  characters: FarewellCharacterDef[];
  quote: { speaker: string; text: string };
  durationFrames: number;
  photoCard?: FarewellPhotoCard;
}

const STOP_FRAME = 55;
const EXIT_START = 85;
const EXIT_DURATION = 50;
const CARRETA_STOP_X = 40;
const CARRETA_TOP = 500;
const CARRETA_SCALE = 0.62;
const DOOR_X = 362;

export const FarewellStopScene: React.FC<FarewellStopSceneProps> = ({
  monthEyebrow,
  headlineTop,
  headlineBottom,
  stopName,
  theme = 'sunset',
  carretaAccent = 'castro-alves',
  carretaBaseLabel,
  characters,
  quote,
  durationFrames,
  photoCard,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lastDelay = Math.max(...characters.map((c) => c.delay ?? 0));
  const lastExitEnd = EXIT_START + lastDelay + EXIT_DURATION;
  const departStart = lastExitEnd + 34;
  const departEnd = departStart + 78;
  const isArriving = frame < STOP_FRAME;
  const isParked = frame >= STOP_FRAME && frame < departStart;
  const isLeaving = frame >= departStart && frame < departEnd;

  // The Carreta-Escola drives in, brakes and parks at the specific street stop.
  const carretaX = isArriving
    ? interpolate(frame, [0, STOP_FRAME], [-1120, CARRETA_STOP_X], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : frame >= departStart
      ? interpolate(frame, [departStart, departEnd], [CARRETA_STOP_X, 2150], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.cubic),
        })
      : CARRETA_STOP_X;

  // Background scrolls while moving and stays still while stopped / after leaving.
  const travel = isArriving
    ? interpolate(frame, [0, STOP_FRAME], [0, 620], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : frame >= departStart
      ? interpolate(frame, [departStart, departEnd], [620, 1620], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.cubic),
        })
      : 620;

  const carretaStatus = isArriving
    ? 'CHEGANDO AO PONTO'
    : isParked
      ? 'PARADA NO PONTO'
      : isLeaving
        ? 'SEGUINDO VIAGEM'
        : 'PONTO DEIXADO PARA TRÁS';

  const signPop = spring({
    frame: Math.max(0, frame - (STOP_FRAME + 2)),
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  const photoStart = departEnd - 18;
  const photoPop = spring({
    frame: Math.max(0, frame - photoStart),
    fps,
    config: { damping: 13, stiffness: 120 },
  });

  const avgTargetX =
    characters.reduce((acc, c) => acc + c.targetX, 0) / Math.max(1, characters.length);
  const isCrowd = characters.length > 1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B2241', overflow: 'hidden' }}>
      {/* Brake, stop-sign & departure SFX */}
      <Sequence from={STOP_FRAME - 28} durationInFrames={58}>
        <SafeAudio category="sfx" name="freio" volume={0.8} />
      </Sequence>
      <Sequence from={STOP_FRAME + 2} durationInFrames={40}>
        <SafeAudio category="sfx" name="plim" volume={0.72} />
      </Sequence>
      <Sequence from={lastExitEnd - 6} durationInFrames={110}>
        <SafeAudio category="sfx" name="aplausos" volume={0.32} />
      </Sequence>
      <Sequence from={departStart} durationInFrames={46}>
        <SafeAudio category="sfx" name="whoosh" volume={0.65} />
      </Sequence>

      <SenacRoadBackdrop
        theme={theme}
        panSpeed={isArriving || isLeaving ? 0.6 : 0}
        travel={travel}
        showCarreta
        carretaX={carretaX}
        carretaY={CARRETA_TOP}
        carretaScale={CARRETA_SCALE}
        carretaLabel={`${carretaBaseLabel} • ${carretaStatus}`}
        carretaAccent={carretaAccent}
      />

      <SenacSignPlate
        eyebrow={monthEyebrow}
        headlineTop={headlineTop}
        headlineBottom={headlineBottom}
        enterFrame={4}
        style={{ maxWidth: 1050 }}
      />

      {/* Specific street stop sign */}
      <div
        style={{
          position: 'absolute',
          left: 1318,
          top: 64,
          width: 544,
          zIndex: 28,
          transform: `scale(${signPop})`,
          transformOrigin: 'top center',
          opacity: Math.min(1, signPop),
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '6px solid #0B2241',
            borderRadius: 22,
            boxShadow: '10px 10px 0px #0B2241',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              backgroundColor: '#F59E0B',
              padding: '10px 18px',
              fontFamily: FONT_MONTSERRAT,
              fontSize: 19,
              fontWeight: 900,
              color: '#0B2241',
              letterSpacing: '0.05em',
            }}
          >
            📍 PONTO DE DESPEDIDA • AV. SENAC, 2026
          </div>
          <div style={{ padding: '12px 22px 14px' }}>
            <div
              style={{
                fontFamily: FONT_BANGERS,
                fontSize: 36,
                color: '#0B2241',
                lineHeight: 1.05,
              }}
            >
              PARADA: {stopName}
            </div>
            <div
              style={{
                fontFamily: FONT_MONTSERRAT,
                fontSize: 17,
                fontWeight: 800,
                color: '#B45309',
                marginTop: 6,
                letterSpacing: '0.03em',
              }}
            >
              {isCrowd ? 'A CARRETA PARA E ELES DESEM AQUI!' : 'A CARRETA PARA E ELA DESCE AQUI!'}
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1582,
          top: 218,
          width: 16,
          height: 430,
          backgroundColor: '#334155',
          border: '4px solid #0B2241',
          borderRadius: 8,
          zIndex: 12,
        }}
      />

      {/* Characters step down from the carreta door and wave goodbye at the stop */}
      {characters.map((character) => {
        const delay = character.delay ?? 0;
        const start = EXIT_START + delay;
        if (frame < start) return null;

        const p = interpolate(frame, [start, start + EXIT_DURATION], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const eased = Easing.out(Easing.cubic)(p);

        const left = interpolate(eased, [0, 1], [DOOR_X, character.targetX]);
        const baseBottom = interpolate(eased, [0, 1], [305, 20]);
        const scale = interpolate(eased, [0, 1], [0.5, 1]);
        const exitHop = p < 1 ? -Math.sin(p * Math.PI) * 42 : -Math.abs(Math.sin((frame - (start + EXIT_DURATION)) * 0.16)) * 9;
        const opacity = interpolate(frame, [start, start + 7], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const pose: V3Pose = p >= 0.7 ? 'wave' : 'corpo';
        const exiting = p < 1;

        return (
          <div
            key={`${character.id}-${delay}`}
            style={{
              position: 'absolute',
              left,
              bottom: baseBottom + exitHop,
              zIndex: exiting ? 36 : 31,
              transform: `translateX(-50%) scale(${scale})`,
              transformOrigin: 'bottom center',
              opacity,
            }}
          >
            <V3Character
              id={character.id}
              pose={pose}
              height={character.height ?? 450}
              label={character.label}
            />
          </div>
        );
      })}

      {/* Farewell quote bubble */}
      {frame >= lastExitEnd - 18 && (
        <div
          style={{
            position: 'absolute',
            left: isCrowd ? 1020 : 1120,
            top: 300,
            zIndex: 52,
          }}
        >
          <ComicBubble
            text={quote.text}
            speaker={quote.speaker}
            tailPosition="bottom-left"
            enterFrame={lastExitEnd - 18}
            fontSize={27}
            maxWidth={isCrowd ? 640 : 620}
          />
        </div>
      )}

      {/* Optional memory photo card (Geovana's July farewell photo) */}
      {photoCard && frame >= photoStart && (
        <div
          style={{
            position: 'absolute',
            left: 76,
            top: 304,
            width: 590,
            zIndex: 26,
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: '16px 16px 14px',
            boxShadow: '0 26px 55px rgba(0,0,0,0.55)',
            transform: `rotate(-2deg) scale(${0.88 + photoPop * 0.12})`,
            transformOrigin: 'center center',
            opacity: Math.min(1, photoPop),
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 392,
              borderRadius: 10,
              overflow: 'hidden',
              backgroundColor: '#0F172A',
            }}
          >
            <Img
              src={staticFile(photoCard.src)}
              alt={photoCard.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 6px 0',
            }}
          >
            <span
              style={{
                fontFamily: FONT_FREDOKA,
                fontSize: 27,
                fontWeight: 700,
                color: '#0B2241',
              }}
            >
              {photoCard.title}
            </span>
            <span
              style={{
                fontFamily: FONT_MONTSERRAT,
                fontSize: 18,
                fontWeight: 800,
                color: '#64748B',
                whiteSpace: 'nowrap',
              }}
            >
              {photoCard.dateLabel}
            </span>
          </div>
          <div
            style={{
              padding: '2px 6px 0',
              fontFamily: FONT_MONTSERRAT,
              fontSize: 14,
              fontWeight: 700,
              color: '#475569',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {photoCard.caption}
          </div>
        </div>
      )}

      <ConfettiBurst
        startFrame={lastExitEnd - 10}
        durationFrames={Math.min(240, Math.max(120, durationFrames - (lastExitEnd - 10)))}
        count={isCrowd ? 58 : 46}
        originX={avgTargetX}
        originY={610}
        mode="hearts"
        spread={840}
        seed={`farewell-${stopName}`}
      />
    </AbsoluteFill>
  );
};
