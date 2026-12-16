import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { ComicBubble } from '../../components/ComicBubble';
import { getSubEventPhotos } from '../../data/assets';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { V3Character } from '../components/V3Character';
import { FONT_BANGERS } from '../../utils/fonts';

export const V3Cena09Outubro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cuidadoPhotos = getSubEventPhotos('outubro_cuidado');
  const despedidaPhotos = getSubEventPhotos('outubro_despedidas');
  const zenaidePhotos = getSubEventPhotos('outubro_zenaide');

  const farewellPop = spring({
    frame: Math.max(0, frame - 235),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const storkX = interpolate(frame, [535, 760], [-360, 2060], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const storkFlap = Math.sin(frame * 0.4) * 16;

  return (
    <AbsoluteFill>
      <Sequence from={545} durationInFrames={65}>
        <SafeAudio category="sfx" name="whoosh" volume={0.75} />
      </Sequence>
      <Sequence from={620} durationInFrames={70}>
        <SafeAudio category="sfx" name="plim" volume={0.85} />
      </Sequence>

      {/* 0..220: Semana do Cuidado & Convênios (3 unique photos) */}
      <Sequence from={0} durationInFrames={220}>
        <FullScreenPhotoBeat
          photos={cuidadoPhotos}
          eyebrow="OUTUBRO DE 2026 • SEMANA DO CUIDADO"
          caption="Cuidar de quem cuida e entrega dos certificados!"
          durationFrames={220}
        />
      </Sequence>

      {/* 220..530: Despedida — Goretti, Irani, Carla e Renan descem da carreta! */}
      {frame >= 220 && frame < 530 && (
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="sunset"
            panSpeed={0}
            showCarreta
            carretaX={60}
            carretaY={630}
            carretaScale={0.55}
            carretaLabel="CARRETA TAPEROÁ • DESPEDIDA"
            carretaAccent="taperoa"
          />

          <SenacSignPlate
            eyebrow="OUTUBRO • HOMENAGEM & GRATIDÃO"
            headlineTop="ATÉ BREVE, GORETTI, IRANI,"
            headlineBottom="CARLA E RENAN! ♥"
            enterFrame={224}
          />

          <ConfettiBurst
            startFrame={235}
            durationFrames={280}
            count={40}
            originX={780}
            originY={640}
            mode="hearts"
            spread={780}
            seed="v3-despedida"
          />

          <div style={{ position: 'absolute', left: 1130, top: 82, zIndex: 32 }}>
            <ComicBubble
              text="Desceram da carreta com muito carinho: Goretti, Irani, Carla e Renan! Vocês ficam pra sempre na nossa história!"
              speaker="EQUIPE SENAC"
              tailPosition="bottom-left"
              enterFrame={240}
              fontSize={30}
              maxWidth={680}
            />
          </div>

          {/* 4 Cartoon Characters Waving Goodbye */}
          <div
            style={{
              position: 'absolute',
              left: 720,
              right: 36,
              bottom: 10,
              zIndex: 30,
              transform: `scale(${farewellPop})`,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-around',
            }}
          >
            <V3Character id="goretti" pose="wave" height={450} label="Goretti ♥" />
            <V3Character id="irani" pose="wave" height={450} label="Irani ♥" />
            <V3Character id="carla" pose="wave" height={450} label="Carla ♥" />
            <V3Character id="renan" pose="wave" height={450} label="Renan ♥" />
          </div>
        </AbsoluteFill>
      )}

      {/* 530..650: Farewell Polaroid Album (2 unique photos) + Stork Flyover */}
      <Sequence from={530} durationInFrames={120}>
        <TravelAlbumPolaroid
          photos={despedidaPhotos}
          eyebrow="ÁLBUM DE VIAGEM • OUTUBRO"
          title="Sempre no coração!"
          caption="Registros cheios de gratidão"
          dateLabel="10 / 2026"
          characterId="goretti"
          pose="laugh"
          durationFrames={120}
        />
      </Sequence>

      {/* 650..780: Chá de Fralda de Zenaide (2 unique photos) */}
      <Sequence from={650} durationInFrames={130}>
        <TravelAlbumPolaroid
          photos={zenaidePhotos}
          eyebrow="CHÁ DE FRALDA • OUTUBRO"
          title="Chá da Zenaide!"
          caption="Entrega especial da cegonha!"
          dateLabel="10 / 2026"
          characterId="carla"
          pose="laugh"
          durationFrames={130}
        />
        <div style={{ position: 'absolute', left: storkX, top: 64, zIndex: 42, pointerEvents: 'none' }}>
          <svg viewBox="0 0 560 150" style={{ width: 520, height: 140, overflow: 'visible' }}>
            <line x1="190" y1="68" x2="250" y2="68" stroke="#0B2241" strokeWidth="4" />
            <rect x="-150" y="34" width="340" height="66" rx="14" fill="#FBCFE8" stroke="#0B2241" strokeWidth="5" />
            <text x="20" y="76" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="29" fill="#9D174D">
              CHÁ DE FRALDA DE ZENAIDE!
            </text>
            <ellipse cx="305" cy="70" rx="54" ry="28" fill="#FFFFFF" stroke="#0B2241" strokeWidth="4.5" />
            <path d={`M285 60 Q310 ${15 + storkFlap} 340 55`} fill="#E2E8F0" stroke="#0B2241" strokeWidth="4.5" />
            <circle cx="395" cy="26" r="14" fill="#FFFFFF" stroke="#0B2241" strokeWidth="4" />
            <polygon points="408,24 468,32 408,34" fill="#F97316" stroke="#0B2241" strokeWidth="3.5" />
          </svg>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
