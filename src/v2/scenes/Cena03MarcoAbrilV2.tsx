import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { SafeAudio } from '../../components/SafeAudio';
import { RoadSignV2 } from '../components/RoadSignV2';
import { HeroPhotoStage } from '../components/HeroPhotoStage';
import { getEventPhotos, getSubEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export const Cena03MarcoAbrilV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isApril = frame >= 360;
  const marcoPhotos = getEventPhotos('03_marco_jornada');
  const abrilPhotos = getSubEventPhotos('abril_aniversario');
  const mocaoPhotos = getSubEventPhotos('mocao_aplauso');

  const badgeScale = spring({
    frame: Math.max(0, isApril ? frame - 375 : frame - 20),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground speed={0.75} theme="day" />

      <Sequence from={30} durationInFrames={65}>
        <SafeAudio category="sfx" name="plim" volume={0.85} />
      </Sequence>
      <Sequence from={375} durationInFrames={150}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>

      {!isApril ? (
        <>
          <RoadSignV2
            month="MARÇO"
            title="JORNADA PEDAGÓGICA & CARRETA ZERO KM!"
            subtitle="Conexão SAJ ↔ SSA e estreia da Primeira Carreta"
            variant="highway"
            enterFrame={4}
          />

          {/* Compact SAJ/SSA Highway Badge */}
          <div
            style={{
              position: 'absolute',
              right: 48,
              top: 26,
              zIndex: 35,
              transform: `scale(${badgeScale})`,
              backgroundColor: '#15803D',
              border: '6px solid #1E1B4B',
              outline: '4px solid #FFFFFF',
              outlineOffset: -10,
              borderRadius: 20,
              padding: '12px 28px',
              boxShadow: '8px 8px 0px #1E1B4B',
              color: '#FFFFFF',
            }}
          >
            <div style={{ fontFamily: FONT_BANGERS, fontSize: 32, color: '#FACC15' }}>
              TREVO JORNADA PEDAGÓGICA
            </div>
            <div style={{ fontFamily: FONT_BANGERS, fontSize: 38, textAlign: 'center' }}>
              ↙ SAJ &nbsp;•&nbsp; SSA ↗
            </div>
          </div>

          <HeroPhotoStage
            photos={marcoPhotos}
            fallbackLabels={['Jornada Pedagógica SAJ ↔ SSA', '80 Anos Senac']}
            title="MARÇO • JORNADA & CARRETA ZERO KM"
            subtitle="Registros únicos da equipe na estrada"
            mode="single"
            startFrame={10}
            durationFrames={345}
            loop={false}
            width={1140}
            height={575}
            accentColor="#22C55E"
            style={{
              position: 'absolute',
              left: '50%',
              top: 170,
              transform: 'translateX(-50%)',
              zIndex: 25,
            }}
          />
        </>
      ) : (
        <>
          <RoadSignV2
            month="ABRIL"
            title="ANIVERSÁRIO DA UNIDADE & MOÇÃO DE APLAUSOS!"
            subtitle="Bolo no teto da carreta e aplausos para toda a equipe"
            variant="milestone"
            enterFrame={364}
          />

          <div
            style={{
              position: 'absolute',
              right: 48,
              top: 26,
              zIndex: 35,
              transform: `scale(${badgeScale})`,
              backgroundColor: '#FEF08A',
              border: '6px solid #1E1B4B',
              borderRadius: 20,
              padding: '12px 28px',
              boxShadow: '8px 8px 0px #1E1B4B',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: FONT_BANGERS, fontSize: 38, color: '#1D4ED8', lineHeight: 1 }}>
              👏 MOÇÃO DE APLAUSOS!
            </div>
            <div style={{ fontFamily: FONT_FREDOKA, fontSize: 22, fontWeight: 700, color: '#1E1B4B' }}>
              Reconhecimento à nossa unidade!
            </div>
          </div>

          <HeroPhotoStage
            photos={[...abrilPhotos, ...mocaoPhotos.slice(5, 7)]}
            fallbackLabels={['Aniversário da Unidade', 'Moção de Aplausos']}
            title="ABRIL • ANIVERSÁRIO & MOÇÃO"
            subtitle="7 fotos únicas em equipe"
            mode="dual"
            startFrame={368}
            durationFrames={348}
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

          <ConfettiBurst
            startFrame={372}
            durationFrames={300}
            count={55}
            originX={960}
            originY={200}
            spread={850}
            seed="abril-v2"
          />
        </>
      )}

      {/* Compact Carreta Castro Alves cruising smoothly along lower road */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={0.75}
        sparkle={!isApril}
        decorations={isApril ? ['cake'] : []}
        routeBadge="CARRETA CASTRO ALVES"
        bannerText={isApril ? 'PARABÉNS UNIDADE SENAC!' : 'CARRETA CASTRO ALVES ZERO KM!'}
        scale={0.62}
        style={{
          position: 'absolute',
          left: 110,
          top: 790,
          zIndex: 20,
          transformOrigin: 'left top',
        }}
      />
    </AbsoluteFill>
  );
};
