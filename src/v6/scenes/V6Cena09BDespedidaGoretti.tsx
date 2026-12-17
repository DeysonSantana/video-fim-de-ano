import React from 'react';
import { FarewellStopScene } from '../components/FarewellStopScene';

export const V6Cena09BDespedidaGoretti: React.FC = () => {
  return (
    <FarewellStopScene
      monthEyebrow="OUTUBRO DE 2026 • DESPEDIDA NA ESTRADA"
      headlineTop="PONTO DE DESPEDIDA"
      headlineBottom="GORETTI"
      stopName="GORETTI"
      theme="sunset"
      carretaAccent="taperoa"
      carretaBaseLabel="CARRETA TAPEROÁ"
      characters={[{ id: 'goretti', label: 'Goretti ♥', targetX: 1400, delay: 0 }]}
      quote={{
        speaker: 'GORETTI',
        text: 'Desembarquei no meu ponto! Obrigada por tanto carinho e aprendizado, equipe Senac!',
      }}
      durationFrames={360}
    />
  );
};
