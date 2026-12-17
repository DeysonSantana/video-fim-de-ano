import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SafeAudio } from '../../components/SafeAudio';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { CharacterHostBeat } from '../../v3/components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../../v3/components/FullScreenPhotoBeat';
import { SenacRoadBackdrop } from '../../v3/components/SenacRoadBackdrop';
import { SenacSignPlate } from '../../v3/components/SenacSignPlate';
import { FONT_FREDOKA, FONT_MONTSERRAT } from '../../utils/fonts';
import { V6_MONTH_EVENTS, buildV6Reel } from '../events';

export const V6Cena07Agosto: React.FC = () => {
  const agosto = buildV6Reel('AGOSTO DE 2026', V6_MONTH_EVENTS.agosto);

  return (
    <AbsoluteFill>
      <Sequence from={420} durationInFrames={90}>
        <SafeAudio category="sfx" name="aplausos" volume={0.45} />
      </Sequence>

      {/* 0..130: Shirlei Host Beat — Agosto Lilás e despedidas */}
      <Sequence from={0} durationInFrames={130}>
        <CharacterHostBeat
          characterId="shirley"
          pose1="wave"
          pose2="explain"
          poseSwitchFrame={65}
          theme="sunset"
          speakerTag="SHIRLEI • AGOSTO"
          headline="Agosto Lilás e a despedida da Irani!"
          subtext="Acolhimento, diálogo e respeito — e gratidão a quem passou pela nossa estrada!"
          carretaLabel="CARRETA TAPEROÁ • SHIRLEI"
          carretaAccent="taperoa"
        />
      </Sequence>

      {/* 130..420: All 3 August photos in chronological folder order */}
      <Sequence from={130} durationInFrames={290}>
        <FullScreenPhotoBeat
          photos={agosto.photos}
          captions={agosto.captions}
          eyebrows={agosto.eyebrows}
          eyebrow="AGOSTO DE 2026"
          caption="Agosto Lilás e despedidas com gratidão!"
          durationFrames={290}
        />
      </Sequence>

      {/* 420..720: Tribute Card */}
      <Sequence from={420} durationInFrames={300}>
        <AbsoluteFill>
          <SenacRoadBackdrop
            theme="sunset"
            panSpeed={0.35}
            showCarreta
            carretaX={200}
            carretaY={605}
            carretaScale={0.62}
            carretaLabel="CARRETA TAPEROÁ • SHIRLEI"
            carretaAccent="taperoa"
          />
          <SenacSignPlate
            eyebrow="AGOSTO DE 2026 • ACOLHIMENTO & GRATIDÃO"
            headlineTop="AGOSTO LILÁS"
            headlineBottom="E DESPEDIDAS COM CARINHO"
            enterFrame={4}
          />
          <ConfettiBurst
            startFrame={20}
            durationFrames={240}
            count={46}
            originX={960}
            originY={540}
            mode="hearts"
            spread={880}
            seed="v6-agosto"
          />
          <div
            style={{
              position: 'absolute',
              right: 64,
              top: 320,
              backgroundColor: 'rgba(11, 34, 65, 0.92)',
              border: '4px solid #F59E0B',
              borderRadius: 24,
              padding: '24px 36px',
              maxWidth: 720,
              color: '#FFFFFF',
              fontFamily: FONT_MONTSERRAT,
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.3,
              boxShadow: '0 20px 42px rgba(0,0,0,0.45)',
            }}
          >
            <div>💜 Agosto Lilás • Roda de Conversa</div>
            <div style={{ fontFamily: FONT_FREDOKA, fontSize: 26, fontWeight: 600, color: '#FEF08A', marginTop: 10 }}>
              Irani: obrigado por cada quilômetro rodado juntos!
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
