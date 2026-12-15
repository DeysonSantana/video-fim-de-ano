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
import { getSubEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export const Cena09OutubroV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cuidadoPhotos = getSubEventPhotos('outubro_cuidado');
  const despedidaPhotos = getSubEventPhotos('outubro_despedidas');
  const zenaidePhotos = getSubEventPhotos('outubro_zenaide');

  // 0..240: Semana do Cuidado & Convênios — GIANT HeroPhotoStage
  // 240..530: Despedida — Goretti, Carla e Renan descem da carreta!
  // 530..780: Chá de Fralda de Zenaide — Cegonha + giant Zenaide photos!

  const phase = frame < 240 ? 'cuidado' : frame < 530 ? 'despedida' : 'zenaide';

  const speed =
    phase === 'cuidado'
      ? 0.7
      : phase === 'despedida'
        ? interpolate(frame, [240, 275], [0.7, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : interpolate(frame, [530, 580], [0, 1.05], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const travel =
    phase === 'cuidado'
      ? frame * 8.4
      : phase === 'despedida'
        ? 240 * 8.4 + 120
        : 240 * 8.4 + 120 + (frame - 530) * 11;

  const farewellPop = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: { damping: 11, stiffness: 135 },
  });

  const storkX = interpolate(frame, [535, 760], [-360, 2060], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const storkFlap = Math.sin(frame * 0.4) * 16;

  const parachuteY = interpolate(frame, [575, 690], [200, 725], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const carretaScale = phase === 'despedida' ? 0.8 : 0.6;
  const carretaTop = phase === 'despedida' ? 660 : 790;

  return (
    <AbsoluteFill>
      <RoadBackground
        speed={speed}
        travel={travel}
        theme={phase === 'despedida' ? 'sunset' : 'day'}
      />

      <Sequence from={545} durationInFrames={65}>
        <SafeAudio category="sfx" name="whoosh" volume={0.75} />
      </Sequence>
      <Sequence from={645} durationInFrames={70}>
        <SafeAudio category="sfx" name="plim" volume={0.85} />
      </Sequence>

      <RoadSignV2
        month="OUTUBRO"
        title={
          phase === 'cuidado'
            ? 'SEMANA DO CUIDADO & CONVÊNIOS'
            : phase === 'despedida'
              ? 'ATÉ BREVE, GORETTI, IRANI, CARLA E RENAN! ♥'
              : 'CHÁ DE FRALDA DA ZENAIDE!'
        }
        subtitle={
          phase === 'cuidado'
            ? 'Cuidado com a equipe e entrega de certificados'
            : phase === 'despedida'
              ? 'Desembarque cheio de carinho e gratidão na estrada!'
              : 'Entrega aérea especial para a mamãe Zenaide!'
        }
        variant={phase === 'zenaide' ? 'festive' : 'milestone'}
        enterFrame={4}
      />

      {/* Phase 1: Semana do Cuidado GIANT Photos */}
      {phase === 'cuidado' && (
        <HeroPhotoStage
          photos={cuidadoPhotos}
          fallbackLabels={['Semana do Cuidado', 'Certificados Convênios']}
          title="OUTUBRO • SEMANA DO CUIDADO"
          subtitle="3 registros únicos"
          mode="single"
          startFrame={8}
          durationFrames={228}
          loop={false}
          width={1100}
          height={575}
          accentColor="#38BDF8"
          style={{
            position: 'absolute',
            left: '50%',
            top: 170,
            transform: 'translateX(-50%)',
            zIndex: 25,
          }}
        />
      )}

      {/* Phase 2: Goretti, Irani, Carla e Renan step off the Carreta */}
      {phase === 'despedida' && (
        <>
          <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, pointerEvents: 'none', zIndex: 14 }}>
            <defs>
              <linearGradient id="despedida-warm-v2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points="1280,0 760,980 1840,980" fill="url(#despedida-warm-v2)" />
          </svg>

          <ConfettiBurst
            startFrame={260}
            durationFrames={250}
            count={36}
            originX={520}
            originY={670}
            mode="hearts"
            spread={560}
            seed="despedida-v2"
          />

          {/* Goretti, Irani, Carla & Renan standing together waving */}
          <div
            style={{
              position: 'absolute',
              left: 775,
              top: 560,
              zIndex: 30,
              transform: `scale(${farewellPop})`,
              display: 'flex',
              alignItems: 'flex-end',
              gap: 24,
            }}
          >
            {[
              { id: 'goretti', label: 'GORETTI', color: '#E11D48' },
              { id: 'irani', label: 'IRANI', color: '#059669' },
              { id: 'carla', label: 'CARLA', color: '#9333EA' },
              { id: 'renan', label: 'RENAN', color: '#0284C7' },
            ].map((person, idx) => {
              const waveY = Math.sin(frame * 0.2 + idx * 1.4) * -8;
              return (
                <div
                  key={person.id}
                  className="flex flex-col items-center"
                  style={{ transform: `translateY(${waveY}px)` }}
                >
                  <SafePhoto
                    characterId={person.id}
                    variant="avatar"
                    style={{
                      width: 158,
                      height: 158,
                      border: `6px solid ${person.color}`,
                      boxShadow: '0 0 0 5px #1E1B4B, 8px 8px 0px #1E1B4B',
                    }}
                  />
                  <div
                    style={{
                      marginTop: -14,
                      backgroundColor: person.color,
                      color: '#FFFFFF',
                      border: '4px solid #1E1B4B',
                      borderRadius: 999,
                      padding: '4px 20px',
                      fontFamily: FONT_BANGERS,
                      fontSize: 30,
                      boxShadow: '4px 4px 0px #1E1B4B',
                    }}
                  >
                    {person.label} ♥
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ position: 'absolute', left: 50, top: 205, zIndex: 32 }}>
            <ComicBubble
              text="Desceram da carreta com muita gratidão: Goretti, Irani, Carla e Renan! Vocês ficam pra sempre na nossa história!"
              speaker="EQUIPE SENAC"
              tailPosition="bottom-right"
              enterFrame={275}
              fontSize={30}
              maxWidth={630}
            />
          </div>

          <HeroPhotoStage
            photos={despedidaPhotos}
            fallbackLabels={['Despedida Especial']}
            title="HOMENAGEM & GRATIDÃO"
            mode="single"
            startFrame={255}
            durationFrames={265}
            loop={false}
            width={620}
            height={390}
            accentColor="#FB7185"
            style={{ position: 'absolute', right: 48, top: 155, zIndex: 28 }}
          />
        </>
      )}

      {/* Phase 3: Zenaide Baby Shower Stork + Giant Photos */}
      {phase === 'zenaide' && (
        <>
          <HeroPhotoStage
            photos={zenaidePhotos}
            fallbackLabels={['Chá de Fralda de Zenaide']}
            title="CHÁ DE FRALDA DA ZENAIDE!"
            subtitle="Festa especial da equipe"
            mode="dual"
            startFrame={538}
            durationFrames={235}
            loop={false}
            width={1240}
            height={555}
            accentColor="#F472B6"
            style={{
              position: 'absolute',
              left: '50%',
              top: 185,
              transform: 'translateX(-50%)',
              zIndex: 25,
            }}
          />

          <div style={{ position: 'absolute', left: storkX, top: 120, zIndex: 36 }}>
            <svg viewBox="0 0 560 150" style={{ width: 560, height: 150, overflow: 'visible' }}>
              <line x1="190" y1="68" x2="250" y2="68" stroke="#1E1B4B" strokeWidth="4" />
              <rect x="-150" y="34" width="340" height="66" rx="14" fill="#FBCFE8" stroke="#1E1B4B" strokeWidth="5" />
              <text x="20" y="76" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="29" fill="#9D174D">
                CHÁ DE FRALDA DE ZENAIDE!
              </text>
              <ellipse cx="305" cy="70" rx="54" ry="28" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4.5" />
              <path d={`M285 60 Q310 ${15 + storkFlap} 340 55`} fill="#E2E8F0" stroke="#1E1B4B" strokeWidth="4.5" />
              <circle cx="395" cy="26" r="14" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
              <polygon points="408,24 468,32 408,34" fill="#F97316" stroke="#1E1B4B" strokeWidth="3.5" />
            </svg>
          </div>

          {frame >= 575 && frame < 695 && (
            <div style={{ position: 'absolute', left: 320, top: parachuteY, zIndex: 34 }}>
              <svg viewBox="0 0 120 130" style={{ width: 110, height: 120 }}>
                <path d="M12 48 C12 8 108 8 108 48 Z" fill="#F472B6" stroke="#1E1B4B" strokeWidth="4" />
                <line x1="16" y1="48" x2="45" y2="85" stroke="#1E1B4B" strokeWidth="3" />
                <line x1="104" y1="48" x2="75" y2="85" stroke="#1E1B4B" strokeWidth="3" />
                <rect x="30" y="84" width="60" height="38" rx="8" fill="#BAE6FD" stroke="#1E1B4B" strokeWidth="4" />
                <text x="60" y="109" textAnchor="middle" fontFamily={FONT_FREDOKA} fontSize="14" fontWeight="700" fill="#1E1B4B">
                  FRALDA
                </text>
              </svg>
            </div>
          )}
        </>
      )}

      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={speed}
        travel={travel}
        routeBadge="CARRETA TAPEROÁ"
        decorations={phase === 'zenaide' && frame >= 680 ? ['diapers'] : []}
        bannerText={
          phase === 'despedida'
            ? 'OBRIGADO, GORETTI, IRANI, CARLA E RENAN!'
            : phase === 'zenaide'
              ? 'CARRETA DE TAPEROÁ • CHÁ DE ZENAIDE!'
              : 'CARRETA DE TAPEROÁ • OUTUBRO'
        }
        scale={carretaScale}
        style={{
          position: 'absolute',
          left: 120,
          top: carretaTop,
          zIndex: 18,
          transformOrigin: 'left top',
        }}
      />
    </AbsoluteFill>
  );
};
