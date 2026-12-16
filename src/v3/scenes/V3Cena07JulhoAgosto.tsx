import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { getEventPhotos, getSubEventPhotos } from '../../data/assets';
import { CharacterHostBeat } from '../components/CharacterHostBeat';
import { FullScreenPhotoBeat } from '../components/FullScreenPhotoBeat';
import { TravelAlbumPolaroid } from '../components/TravelAlbumPolaroid';
import { SenacRoadBackdrop } from '../components/SenacRoadBackdrop';
import { SenacSignPlate } from '../components/SenacSignPlate';
import { FONT_MONTSERRAT } from '../../utils/fonts';

export const V3Cena07JulhoAgosto: React.FC = () => {
  const julyPhotos = getSubEventPhotos('julho_carreta_taperoa');
  const augustPhotos = getEventPhotos('08_agosto_eventos');

  return (
    <AbsoluteFill>
      {/* 0..130: Shirlei Host Beat — Tribute to reference video! */}
      <Sequence from={0} durationInFrames={130}>
        <CharacterHostBeat
          characterId="shirley"
          pose1="wave"
          pose2="explain"
          poseSwitchFrame={65}
          speakerTag="SHIRLEI • JULHO"
          headline="Chegamos a Taperoá e Nilo Peçanha!"
          subtext="Nossa Carreta-Escola levando gastronomia e oportunidades!"
          carretaLabel="CARRETA TAPEROÁ • SHIRLEI"
          carretaAccent="taperoa"
        />
      </Sequence>

      {/* 130..280: FullScreenPhotoBeat — first 3 unique Carreta Taperoá photos */}
      <Sequence from={130} durationInFrames={150}>
        <FullScreenPhotoBeat
          photos={julyPhotos.slice(0, 3)}
          eyebrow="TAPEROÁ & NILO PEÇANHA, BA • JULHO DE 2026"
          caption="A aula começa na carreta."
          captions={[
            'A aula começa na carreta.',
            'Da teoria para a bancada.',
            'Prática e aprendizado em Taperoá!',
          ]}
          durationFrames={150}
        />
      </Sequence>

      {/* 280..390: TravelAlbumPolaroid — remaining 2 unique Taperoá photos + Shirlei laughing */}
      <Sequence from={280} durationInFrames={110}>
        <TravelAlbumPolaroid
          photos={julyPhotos.slice(3, 5)}
          eyebrow="ÁLBUM DE VIAGEM"
          title="Olha a turma aí!"
          caption="A turma da carreta-escola"
          dateLabel="07 / 2026"
          characterId="shirley"
          pose="laugh"
          durationFrames={110}
        />
      </Sequence>

      {/* 390..560: Agosto — FullScreenPhotoBeat (1 unique Agosto Lilás photo) */}
      <Sequence from={390} durationInFrames={170}>
        <FullScreenPhotoBeat
          photos={augustPhotos}
          eyebrow="AGOSTO DE 2026 • AGOSTO LILÁS"
          caption="Roda de Conversa: acolhimento, diálogo e respeito."
          durationFrames={170}
        />
      </Sequence>

      {/* 560..720: Agosto Warm Sunset Summary */}
      <Sequence from={560} durationInFrames={160}>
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
            eyebrow="AGOSTO DE 2026 • CONEXÃO & RECONHECIMENTO"
            headlineTop="CERTIFICADOS EM TAPEROÁ"
            headlineBottom="AGOSTO LILÁS & DIA DOS PAIS"
            enterFrame={4}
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
              maxWidth: 700,
              color: '#FFFFFF',
              fontFamily: FONT_MONTSERRAT,
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.3,
              boxShadow: '0 20px 42px rgba(0,0,0,0.45)',
            }}
          >
            💜 Roda de Conversa • 🎓 Entrega de Certificados em Taperoá • 👔 Homenagem ao Dia dos Pais
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
