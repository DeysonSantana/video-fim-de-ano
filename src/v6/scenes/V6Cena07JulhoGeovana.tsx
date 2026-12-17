import React from 'react';
import { getSubEventPhotos } from '../../data/assets';
import { FarewellStopScene } from '../components/FarewellStopScene';

export const V6Cena07JulhoGeovana: React.FC = () => {
  const geovanaPhotos = getSubEventPhotos('agosto_despedida_geovana');
  const photo = geovanaPhotos[0];

  return (
    <FarewellStopScene
      monthEyebrow="JULHO DE 2026 • DESPEDIDA NA ESTRADA"
      headlineTop="PONTO DE DESPEDIDA"
      headlineBottom="GEOVANA"
      stopName="GEOVANA"
      theme="sunset"
      carretaAccent="taperoa"
      carretaBaseLabel="CARRETA TAPEROÁ"
      characters={[
        { id: 'geovana', label: 'Geovana ♥', targetX: 1420, delay: 0, height: 450 },
      ]}
      quote={{
        speaker: 'GEOVANA',
        text: 'Chegou a minha parada! Obrigada por cada quilômetro, aprendizado e carinho, equipe Senac!',
      }}
      durationFrames={400}
      photoCard={
        photo
          ? {
              src: photo,
              title: 'Despedida da Geovana',
              caption: 'Registro da despedida • Julho de 2026',
              dateLabel: '07 / 2026',
            }
          : undefined
      }
    />
  );
};
