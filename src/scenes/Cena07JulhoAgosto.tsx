import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { PhotoGalleryOverlay } from '../components/PhotoGalleryOverlay';
import { getEventPhotos, getSubEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export const Cena07JulhoAgosto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isAugust = frame >= 215;
  const julyPhotos = getSubEventPhotos('julho_carreta_taperoa');
  const augustPhotos = getEventPhotos('08_agosto_eventos');

  // Speed slows down smoothly in August
  const speed = isAugust
    ? interpolate(frame, [215, 255], [1.0, 0.42], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 1.05;

  const travel = isAugust
    ? 215 * 12.6 + (frame - 215) * 5.2
    : frame * 12.6;

  // Indiana Jones dotted route progress (0..1 between frame 25 and 195)
  const routeProgress = interpolate(frame, [25, 195], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Mini truck position along SVG path from Taperoá (120, 260) -> curve -> Nilo Peçanha (480, 120)
  const miniX = interpolate(routeProgress, [0, 0.5, 1], [110, 300, 470]);
  const miniY = interpolate(routeProgress, [0, 0.5, 1], [250, 175, 115]);

  const mapScale = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 11, stiffness: 150 },
  });

  const augCardScale = spring({
    frame: Math.max(0, frame - 230),
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground
        speed={speed}
        travel={travel}
        theme={isAugust ? 'sunset' : 'day'}
      />

      {/* July Part: Indiana Jones Topographic Map Taperoá -> Nilo Peçanha */}
      {!isAugust && (
        <>
          <RoadSign
            month="JULHO"
            title="CARRETA EM TAPEROÁ & NILO PEÇANHA"
            subtitle="Missão na estrada pelo Baixo Sul"
            variant="highway"
            enterFrame={4}
          />

          {/* Topographic Map Panel */}
          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 200,
              zIndex: 25,
              transform: `scale(${mapScale}) rotate(-1.5deg)`,
              backgroundColor: '#FEF3C7',
              border: '6px solid #78350F',
              borderRadius: 22,
              padding: 18,
              boxShadow: '10px 10px 0px #1E1B4B',
              width: 620,
            }}
          >
            <div style={{ fontFamily: FONT_BANGERS, fontSize: 30, color: '#78350F', marginBottom: 6 }}>
              🗺️ ROTA DA CARRETA — JULHO 2026
            </div>
            <svg viewBox="0 0 580 320" style={{ width: '100%', height: 300, backgroundColor: '#FDE68A', borderRadius: 14, border: '3px solid #92400E' }}>
              {/* Topographic contour rings */}
              <ellipse cx="140" cy="240" rx="110" ry="60" fill="none" stroke="#D97706" strokeWidth="2.5" opacity="0.45" />
              <ellipse cx="140" cy="240" rx="70" ry="38" fill="none" stroke="#D97706" strokeWidth="2.5" opacity="0.55" />
              <ellipse cx="450" cy="115" rx="105" ry="62" fill="none" stroke="#D97706" strokeWidth="2.5" opacity="0.45" />
              <ellipse cx="450" cy="115" rx="65" ry="38" fill="none" stroke="#D97706" strokeWidth="2.5" opacity="0.55" />

              {/* Animated Red Dashed Path */}
              <path
                d="M115 255 Q240 245 305 180 Q380 120 475 115"
                fill="none"
                stroke="#DC2626"
                strokeWidth="8"
                strokeDasharray="16 12"
                strokeDashoffset={450 * (1 - routeProgress)}
                strokeLinecap="round"
              />

              {/* City Pins */}
              <circle cx="115" cy="255" r="14" fill="#16A34A" stroke="#1E1B4B" strokeWidth="4" />
              <text x="115" y="294" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="26" fill="#1E1B4B">
                TAPEROÁ
              </text>

              <circle cx="475" cy="115" r="14" fill="#DC2626" stroke="#1E1B4B" strokeWidth="4" />
              <text x="460" y="88" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="26" fill="#1E1B4B">
                NILO PEÇANHA
              </text>

              {/* Miniature Carreta Moving on Map */}
              <g transform={`translate(${miniX - 24}, ${miniY - 20})`}>
                <rect x="0" y="6" width="38" height="20" rx="4" fill="#2563EB" stroke="#1E1B4B" strokeWidth="3" />
                <rect x="36" y="10" width="16" height="16" rx="3" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3" />
                <circle cx="10" cy="28" r="5" fill="#1E1B4B" />
                <circle cx="42" cy="28" r="5" fill="#1E1B4B" />
              </g>
            </svg>
          </div>

          <PhotoGalleryOverlay
            photos={julyPhotos}
            fallbackLabels={['Carreta em Taperoá', 'Capacitação em Nilo Peçanha']}
            title="Julho • Carreta Taperoá"
            startFrame={16}
            framesPerPhoto={38}
            layout="polaroid-stack"
            width={450}
            height={340}
            style={{ position: 'absolute', right: 64, top: 80, zIndex: 25 }}
          />
        </>
      )}

      {/* August Part: Slower, Warm Sunset, Certificates, Agosto Lilás, Dia dos Pais */}
      {isAugust && (
        <>
          <RoadSign
            month="AGOSTO"
            title="CONEXÃO, CUIDADO & RECONHECIMENTO"
            subtitle="Certificados em Taperoá • Agosto Lilás • Dia dos Pais"
            variant="milestone"
            enterFrame={218}
          />

          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 215,
              width: 1120,
              zIndex: 24,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 20,
              transform: `scale(${augCardScale})`,
            }}
          >
            {[
              {
                title: 'Certificados em Taperoá',
                desc: 'Conquistas celebradas de perto!',
                bg: '#FEF3C7',
                badge: '🎓 ENTREGA',
                badgeBg: '#1D4ED8',
              },
              {
                title: 'Agosto Lilás',
                desc: 'Roda de Conversa, diálogo e acolhimento.',
                bg: '#F3E8FF',
                badge: '💜 RODA DE CONVERSA',
                badgeBg: '#9333EA',
              },
              {
                title: 'Dia dos Pais',
                desc: 'Homenagem aos pais da nossa equipe!',
                bg: '#E0F2FE',
                badge: '👔 DIA DOS PAIS',
                badgeBg: '#0284C7',
              },
            ].map((card, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: card.bg,
                  border: '5px solid #1E1B4B',
                  borderRadius: 20,
                  padding: 18,
                  boxShadow: '7px 7px 0px #1E1B4B',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    backgroundColor: card.badgeBg,
                    color: '#FFFFFF',
                    border: '3px solid #1E1B4B',
                    borderRadius: 999,
                    padding: '2px 12px',
                    fontFamily: FONT_BANGERS,
                    fontSize: 20,
                    marginBottom: 8,
                  }}
                >
                  {card.badge}
                </div>
                <div style={{ fontFamily: FONT_BANGERS, fontSize: 32, color: '#1E1B4B', lineHeight: 1.05 }}>
                  {card.title}
                </div>
                <div style={{ fontFamily: FONT_FREDOKA, fontSize: 18, fontWeight: 600, color: '#334155', marginTop: 6 }}>
                  {card.desc}
                </div>
              </div>
            ))}
          </div>

          <PhotoGalleryOverlay
            photos={augustPhotos}
            fallbackLabels={['Agosto Lilás • Roda de Conversa', 'Entrega de Certificados', 'Dia dos Pais']}
            title="Agosto • Cuidado & Certificados"
            startFrame={224}
            framesPerPhoto={50}
            layout="polaroid-stack"
            width={430}
            height={330}
            style={{ position: 'absolute', right: 56, top: 80, zIndex: 26 }}
          />
        </>
      )}

      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={speed}
        travel={travel}
        bannerText={isAugust ? 'AGOSTO LILÁS • TAPEROÁ • DIA DOS PAIS' : 'ROTA TAPEROÁ ↔ NILO PEÇANHA'}
        scale={0.92}
        style={{
          position: 'absolute',
          left: 280,
          top: 635,
          zIndex: 18,
        }}
      />
    </AbsoluteFill>
  );
};
