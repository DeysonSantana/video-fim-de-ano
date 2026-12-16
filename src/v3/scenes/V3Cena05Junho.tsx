import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { ComicBubble } from '../../components/ComicBubble';
import { getEventPhotos } from '../../data/assets';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { CharacterHostBeat } from '../components/CharacterHostBeat';
import { V3Character } from '../components/V3Character';

export const V3Cena05Junho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const junePhotos = getEventPhotos('06_junho_festas');

  // Reordered:
  // 0..170: FullScreenPhotoBeat (first 4 June photos)
  // 170..280: TravelAlbumPolaroid (last 2 June photos, Alessandra reacting)
  // 280..600: PRIMEIRO — Limpeza com MUITO esforço da Carreta de Castro Alves (Bruno) por Renan & Moisés!
  // 600..840: DEPOIS — Visita de Jaquinson do RH!

  const isPitStop = frame >= 280 && frame < 600;
  const dirty =
    frame < 445 ? interpolate(frame, [280, 320], [0.95, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const isClean = frame >= 460;

  const foamOpacity =
    frame < 405
      ? 0
      : frame < 420
        ? interpolate(frame, [405, 420], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : frame <= 475
          ? 1
          : interpolate(frame, [475, 495], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const crewPop = spring({
    frame: Math.max(0, frame - 300),
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  return (
    <AbsoluteFill>
      <Sequence from={285} durationInFrames={55}>
        <SafeAudio category="sfx" name="freio" volume={0.8} />
      </Sequence>
      <Sequence from={320} durationInFrames={130}>
        <SafeAudio category="sfx" name="pitstop" volume={0.9} />
      </Sequence>
      <Sequence from={480} durationInFrames={65}>
        <SafeAudio category="sfx" name="plim" volume={0.95} />
      </Sequence>
      <Sequence from={608} durationInFrames={140}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>

      <Sequence from={0} durationInFrames={170}>
        <FullScreenPhotoBeat
          photos={junePhotos.slice(0, 4)}
          eyebrow="JUNHO DE 2026 • SÃO JOÃO, COPA & RH"
          caption="Arraiá, Copa e Formatura da Turma de RH!"
          durationFrames={170}
        />
      </Sequence>

      <Sequence from={170} durationInFrames={110}>
        <TravelAlbumPolaroid
          photos={junePhotos.slice(4, 6)}
          eyebrow="ÁLBUM DE VIAGEM • JUNHO"
          title="Clima de São João!"
          caption="Festa junina e conquista do RH"
          dateLabel="06 / 2026"
          characterId="alessandra"
          pose="laugh"
          durationFrames={110}
        />
      </Sequence>

      {/* 280..600: Pit-Stop Heavy Effort Cleaning of Bruno's Carreta Castro Alves */}
      {isPitStop && (
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="day"
            panSpeed={0}
            showCarreta
            carretaX={120}
            carretaY={565}
            carretaScale={0.72}
            carretaDirty={dirty}
            carretaSparkle={isClean}
            carretaLabel={
              isClean
                ? 'CARRETA CASTRO ALVES (BRUNO) — BRILHANDO!'
                : 'CARRETA CASTRO ALVES (BRUNO) — POEIRA PESADA!'
            }
            carretaAccent="castro-alves"
          />

          <SenacSignPlate
            eyebrow="JUNHO • OPERAÇÃO PIT-STOP"
            headlineTop="LIMPANDO A CARRETA DE CASTRO ALVES!"
            enterFrame={284}
          />

          <div style={{ position: 'absolute', left: 100, top: 305, zIndex: 32 }}>
            <ComicBubble
              text={
                isClean
                  ? 'PLIM!! Carreta de Castro Alves novinha pra visita do RH!'
                  : 'UFF! Quanta poeira na carreta do Bruno! Força total, Renan e Moisés!'
              }
              speaker={isClean ? 'MISSÃO CUMPRIDA' : 'ESFORÇO MÁXIMO'}
              variant="dramatic"
              tailPosition="bottom-right"
              enterFrame={305}
              fontSize={36}
              maxWidth={780}
            />
          </div>

          {frame < 485 && (
            <div
              style={{
                position: 'absolute',
                right: 75,
                bottom: 20,
                zIndex: 28,
                display: 'flex',
                alignItems: 'flex-end',
                gap: 28,
                transform: `scale(${crewPop})`,
              }}
            >
              <div style={{ transform: `translateX(${Math.sin(frame * 0.85) * 14}px)` }}>
                <V3Character id="renan" pose="surprised" height={490} label="Renan (Esfregando!)" />
              </div>
              <div style={{ transform: `translateX(${Math.cos(frame * 0.85) * 14}px)` }}>
                <V3Character id="moises" pose="surprised" height={490} label="Moisés (No Suor!)" />
              </div>
            </div>
          )}

          {foamOpacity > 0 && (
            <AbsoluteFill style={{ opacity: foamOpacity, zIndex: 44, pointerEvents: 'none' }}>
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(224, 242, 254, 0.94)' }} />
              <ConfettiBurst
                startFrame={405}
                durationFrames={95}
                count={70}
                originX={960}
                originY={540}
                mode="foam"
                spread={920}
                seed="v3-foam"
              />
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}

      {/* 600..840: DEPOIS — Visita de Jaquinson do RH */}
      <Sequence from={600} durationInFrames={240}>
        <CharacterHostBeat
          characterId="jaquinson"
          pose1="wave"
          pose2="explain"
          poseSwitchFrame={105}
          speakerTag="JAQUINSON • RH"
          headline="Carreta de Castro Alves brilhando! Cheguei pra visita do RH!"
          subtext="Depois daquele trato caprichado do Renan e do Moisés, nota 10!"
          carretaLabel="CARRETA CASTRO ALVES • BRILHANDO!"
          carretaAccent="castro-alves"
        />
        <ConfettiBurst startFrame={10} durationFrames={210} count={48} originX={380} originY={180} spread={680} seed="v3-jaq" />
      </Sequence>
    </AbsoluteFill>
  );
};
