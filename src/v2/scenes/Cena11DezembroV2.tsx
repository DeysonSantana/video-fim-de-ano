import React from 'react';
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { FernandaRunner } from '../../components/FernandaRunner';
import { SafeAudio } from '../../components/SafeAudio';
import { RoadSignV2 } from '../components/RoadSignV2';
import { HeroPhotoStage } from '../components/HeroPhotoStage';
import { getSubEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

interface DezBeat {
  title: string;
  tag: string;
  icon: 'code' | 'carpet' | 'gift' | 'coffee' | 'valenca';
  accent: string;
}

// ZERO spoiler of Chá de Fralda de Jeferson!
const DEZ_BEATS: DezBeat[] = [
  { title: 'Formatura Desenvolvimento & Adm', tag: 'CONQUISTA DA TURMA', icon: 'code', accent: '#2563EB' },
  { title: 'Visita das Diretoras', tag: 'TAPETE VERMELHO!', icon: 'carpet', accent: '#DC2626' },
  { title: 'Natal Solidário', tag: 'PRESENTES & AFETO', icon: 'gift', accent: '#16A34A' },
  { title: 'Café Com Elas', tag: 'BRINDE ESPECIAL', icon: 'coffee', accent: '#EC4899' },
  { title: 'Carreta em Valença & Confraternização', tag: 'RETA FINAL 2026!', icon: 'valenca', accent: '#F59E0B' },
];

export const Cena11DezembroV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const devPhotos = getSubEventPhotos('dezembro_formatura_dev');
  const confraPhotos = getSubEventPhotos('dezembro_confraternizacao');

  // Beat 0 (0..220): Formatura Dev & Adm (9 unique photos, zero repeats!)
  // Beats 1..4 (220..660): Visita das Diretoras, Natal Solidário, Café Com Elas, Valença & Confraternização
  // using confraPhotos.slice(0, 7) (7 unique photos; remaining 6 go exclusively to Cena 12!)
  const isFormatura = frame < 220;
  const beatIdx = isFormatura
    ? 0
    : Math.min(DEZ_BEATS.length - 1, 1 + Math.floor((frame - 220) / 110));
  const beatLocal = isFormatura ? frame : (frame - 220) % 110;
  const currentBeat = DEZ_BEATS[beatIdx];

  const cardPop = spring({
    frame: beatLocal,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  const showRedCarpet = beatIdx === 1;

  return (
    <AbsoluteFill>
      <RoadBackground speed={0.85} theme="festive" />

      <Sequence from={12} durationInFrames={50}>
        <SafeAudio category="sfx" name="plim" volume={0.75} />
      </Sequence>
      <Sequence from={140} durationInFrames={40}>
        <SafeAudio category="sfx" name="whoosh" volume={0.7} />
      </Sequence>

      <RoadSignV2
        month="DEZEMBRO"
        title="CLIMA DE NATAL & RETA FINAL!"
        subtitle="Formaturas, visitas ilustres, solidariedade e confraternização"
        variant="festive"
        enterFrame={4}
      />

      {showRedCarpet && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 865,
            height: 54,
            backgroundColor: '#DC2626',
            borderTop: '5px solid #FACC15',
            borderBottom: '5px solid #FACC15',
            zIndex: 12,
          }}
        />
      )}

      {/* Large Top-Right Current Event Pill */}
      <div
        style={{
          position: 'absolute',
          right: 44,
          top: 22,
          zIndex: 35,
          transform: `scale(${cardPop})`,
          backgroundColor: '#FFFFFF',
          border: '6px solid #1E1B4B',
          borderRadius: 22,
          padding: '12px 24px',
          boxShadow: '9px 9px 0px #1E1B4B',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: currentBeat.accent,
              color: '#FFFFFF',
              border: '3px solid #1E1B4B',
              borderRadius: 999,
              padding: '2px 14px',
              fontFamily: FONT_FREDOKA,
              fontSize: 19,
              fontWeight: 700,
            }}
          >
            {currentBeat.tag}
          </div>
          <div style={{ fontFamily: FONT_BANGERS, fontSize: 38, color: '#1E1B4B', lineHeight: 1.05, marginTop: 4 }}>
            {currentBeat.title}
          </div>
        </div>
      </div>

      {/* GIANT Dual Real Photo Stage — Zero Photo Repeats! */}
      {isFormatura ? (
        <HeroPhotoStage
          photos={devPhotos}
          fallbackLabels={['Formatura Dev & Adm']}
          title="FORMATURA DEV & ADMINISTRAÇÃO"
          subtitle="9 fotos únicas da turma!"
          mode="dual"
          startFrame={8}
          durationFrames={210}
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
      ) : (
        <HeroPhotoStage
          photos={confraPhotos.slice(0, 7)}
          fallbackLabels={['Confraternização 2026']}
          title="DEZEMBRO • CELEBRAÇÕES & CONFRATERNIZAÇÃO"
          subtitle="7 fotos únicas da festa!"
          mode="dual"
          startFrame={222}
          durationFrames={432}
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

      {/* Compact Christmas Carretas below */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        headlights
        decorations={['christmas']}
        speed={0.85}
        routeBadge="CARRETA TAPEROÁ"
        bannerText="CARRETA TAPEROÁ • NATAL!"
        scale={0.54}
        style={{ position: 'absolute', left: 50, top: 775, zIndex: 18, transformOrigin: 'left top' }}
      />
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        headlights
        decorations={['christmas']}
        speed={0.85}
        routeBadge="CARRETA CASTRO ALVES"
        bannerText="CARRETA CASTRO ALVES • NATAL!"
        scale={0.6}
        style={{ position: 'absolute', left: 480, top: 800, zIndex: 20, transformOrigin: 'left top' }}
      />

      {showRedCarpet && (
        <FernandaRunner
          startFrame={220}
          durationFrames={110}
          direction="left-to-right"
          y={750}
          propItem="red-carpet"
          bubbleMode="spotlight-banner"
          bubbleTop={695}
          quote="Diretoras chegando! Operação Tapete Vermelho!"
        />
      )}
    </AbsoluteFill>
  );
};
