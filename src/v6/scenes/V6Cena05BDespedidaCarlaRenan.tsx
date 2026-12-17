import React from 'react';
import { FarewellStopScene } from '../components/FarewellStopScene';

export const V6Cena05BDespedidaCarlaRenan: React.FC = () => {
  return (
    <FarewellStopScene
      monthEyebrow="JUNHO DE 2026 • DEPOIS DA VISITA DE JAQUINSON"
      headlineTop="PONTO DE DESPEDIDA"
      headlineBottom="CARLA & RENAN"
      stopName="CARLA & RENAN"
      theme="sunset"
      carretaAccent="castro-alves"
      carretaBaseLabel="CARRETA CASTRO ALVES"
      characters={[
        { id: 'carla', label: 'Carla ♥', targetX: 1080, delay: 0 },
        { id: 'renan', label: 'Renan ♥', targetX: 1420, delay: 22 },
      ]}
      quote={{
        speaker: 'CARLA & RENAN',
        text: 'Obrigado, equipe! Depois da visita de Jaquinson, chegou a nossa parada. Foi uma honra rodar 2026 com vocês!',
      }}
      durationFrames={360}
    />
  );
};
