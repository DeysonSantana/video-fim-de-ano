import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { CharacterHostBeat } from '../components/CharacterHostBeat';

export const V3Cena01Abertura: React.FC = () => {
  const frame = useCurrentFrame();

  const carreta1X = interpolate(frame, [0, 155], [-920, 290], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const carreta2X = interpolate(frame, [0, 145], [1980, 740], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Sequence from={10} durationInFrames={110}>
        <SafeAudio category="sfx" name="manobra" volume={0.85} />
      </Sequence>
      <Sequence from={230} durationInFrames={70}>
        <SafeAudio category="sfx" name="buzina" volume={0.85} />
      </Sequence>
      <Sequence from={445} durationInFrames={75}>
        <SafeAudio category="sfx" name="whoosh" volume={0.8} />
      </Sequence>

      {/* 0..220: Opening Road + Two Senac Carretas + Institutional Title Plate */}
      {frame < 220 && (
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="day"
            panSpeed={0.9}
            showCarreta2
            carreta2X={carreta2X}
            carreta2Y={525}
            carreta2Scale={0.5}
            carreta2Label="CARRETA TAPEROÁ • SHIRLEI"
            carreta2Accent="taperoa"
            showCarreta
            carretaX={carreta1X}
            carretaY={635}
            carretaScale={0.66}
            carretaLabel="CARRETA CASTRO ALVES • BRUNO"
            carretaAccent="castro-alves"
          />

          <SenacSignPlate
            eyebrow="SENAC / RETROSPECTIVA"
            headlineTop="NA ESTRADA"
            headlineBottom="DE 2026"
            enterFrame={6}
          />
        </AbsoluteFill>
      )}

      {/* 220..440: Jeferson Host Beat maneuvering Castro Alves & Taperoá */}
      <Sequence from={220} durationInFrames={220}>
        <CharacterHostBeat
          characterId="jefferson"
          pose1="wave"
          pose2="explain"
          poseSwitchFrame={105}
          speakerTag="JEFERSON • MANOBRA INICIAL"
          headline="Alinhou Castro Alves e Taperoá! Partiu rodar 2026!"
          subtext="Bruno na Carreta de Castro Alves e Shirlei na Carreta de Taperoá!"
          carretaLabel="CASTRO ALVES & TAPEROÁ"
          carretaAccent="castro-alves"
        />
      </Sequence>

      {/* 440..660: Agente Fernanda (Polícia Federal) Host Beat */}
      <Sequence from={440} durationInFrames={220}>
        <CharacterHostBeat
          characterId="fernanda"
          pose1="explain"
          pose2="sassy"
          poseSwitchFrame={105}
          pfBadge
          speakerTag="🛡️ AGENTE FERNANDA • POLÍCIA FEDERAL"
          headline="Vamo, gente, que o ano tá apertado!"
          subtext="Operação Retrospectiva 2026 autorizada! Pé na estrada!"
          carretaLabel="CARRETA CASTRO ALVES • BRUNO"
          carretaAccent="castro-alves"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
