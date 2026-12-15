import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../../components/RoadBackground';
import { Carreta } from '../../components/Carreta';
import { RoadSignV2 } from '../components/RoadSignV2';
import { HeroPhotoStage } from '../components/HeroPhotoStage';
import { getEventPhotos, getSubEventPhotos } from '../../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../../utils/fonts';

export const Cena07JulhoAgostoV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isAugust = frame >= 360;
  const julyPhotos = getSubEventPhotos('julho_carreta_taperoa');
  const augustPhotos = getEventPhotos('08_agosto_eventos');

  const speed = isAugust
    ? interpolate(frame, [360, 410], [0.75, 0.3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0.75;

  const travel = isAugust
    ? 360 * 9 + (frame - 360) * 3.6
    : frame * 9;

  const routeProgress = interpolate(frame, [25, 310], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const miniX = interpolate(routeProgress, [0, 0.5, 1], [110, 300, 470]);
  const miniY = interpolate(routeProgress, [0, 0.5, 1], [250, 175, 115]);

  const mapScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 12, stiffness: 135 },
  });

  const augScale = spring({
    frame: Math.max(0, frame - 375),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground speed={speed} travel={travel} theme={isAugust ? 'sunset' : 'day'} />

      {!isAugust ? (
        <>
          <RoadSignV2
            month="JULHO"
            title="CARRETA EM TAPEROÁ & NILO PEÇANHA"
            subtitle="Nossa rota levando capacitação pelo Baixo Sul"
            variant="highway"
            enterFrame={4}
          />

          {/* Compact Indiana Jones Map on Left */}
          <div
            style={{
              position: 'absolute',
              left: 48,
              top: 195,
              zIndex: 25,
              transform: `scale(${mapScale}) rotate(-1deg)`,
              backgroundColor: '#FEF3C7',
              border: '6px solid #78350F',
              borderRadius: 24,
              padding: 18,
              boxShadow: '10px 10px 0px #1E1B4B',
              width: 560,
            }}
          >
            <div style={{ fontFamily: FONT_BANGERS, fontSize: 34, color: '#78350F', marginBottom: 8 }}>
              🗺️ ROTA DA CARRETA — JULHO
            </div>
            <svg viewBox="0 0 580 320" style={{ width: '100%', height: 320, backgroundColor: '#FDE68A', borderRadius: 16, border: '3px solid #92400E' }}>
              <ellipse cx="140" cy="240" rx="110" ry="60" fill="none" stroke="#D97706" strokeWidth="2.5" opacity="0.45" />
              <ellipse cx="450" cy="115" rx="105" ry="62" fill="none" stroke="#D97706" strokeWidth="2.5" opacity="0.45" />
              <path
                d="M115 255 Q240 245 305 180 Q380 120 475 115"
                fill="none"
                stroke="#DC2626"
                strokeWidth="9"
                strokeDasharray="16 12"
                strokeDashoffset={450 * (1 - routeProgress)}
                strokeLinecap="round"
              />
              <circle cx="115" cy="255" r="15" fill="#16A34A" stroke="#1E1B4B" strokeWidth="4" />
              <text x="115" y="298" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="30" fill="#1E1B4B">
                TAPEROÁ
              </text>
              <circle cx="475" cy="115" r="15" fill="#DC2626" stroke="#1E1B4B" strokeWidth="4" />
              <text x="445" y="84" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="30" fill="#1E1B4B">
                NILO PEÇANHA
              </text>
              <g transform={`translate(${miniX - 24}, ${miniY - 20})`}>
                <rect x="0" y="6" width="38" height="20" rx="4" fill="#2563EB" stroke="#1E1B4B" strokeWidth="3" />
                <rect x="36" y="10" width="16" height="16" rx="3" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3" />
                <circle cx="10" cy="28" r="5" fill="#1E1B4B" />
                <circle cx="42" cy="28" r="5" fill="#1E1B4B" />
              </g>
            </svg>
          </div>

          {/* LARGE Hero Photos on Right */}
          <HeroPhotoStage
            photos={julyPhotos}
            fallbackLabels={['Carreta em Taperoá', 'Nilo Peçanha']}
            title="CARRETA DE TAPEROÁ • MISSÃO"
            subtitle="5 registros únicos"
            mode="dual"
            startFrame={10}
            durationFrames={345}
            loop={false}
            width={1180}
            height={545}
            accentColor="#FACC15"
            style={{ position: 'absolute', right: 48, top: 185, zIndex: 28 }}
          />
        </>
      ) : (
        <>
          <RoadSignV2
            month="AGOSTO"
            title="CONEXÃO, CUIDADO & RECONHECIMENTO"
            subtitle="Certificados em Taperoá • Agosto Lilás • Dia dos Pais"
            variant="milestone"
            enterFrame={364}
          />

          <div
            style={{
              position: 'absolute',
              left: 48,
              top: 195,
              width: 780,
              zIndex: 25,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              transform: `scale(${augScale})`,
            }}
          >
            {[
              { title: 'Certificados em Taperoá', desc: 'Conquistas celebradas junto aos alunos!', bg: '#FEF3C7', badge: '🎓 ENTREGA', badgeBg: '#1D4ED8' },
              { title: 'Agosto Lilás • Roda de Conversa', desc: 'Acolhimento, diálogo e conscientização.', bg: '#F3E8FF', badge: '💜 AGOSTO LILÁS', badgeBg: '#9333EA' },
              { title: 'Dia dos Pais', desc: 'Homenagem especial aos pais da equipe!', bg: '#E0F2FE', badge: '👔 HOMENAGEM', badgeBg: '#0284C7' },
            ].map((card, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: card.bg,
                  border: '5px solid #1E1B4B',
                  borderRadius: 22,
                  padding: '16px 22px',
                  boxShadow: '8px 8px 0px #1E1B4B',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    style={{
                      backgroundColor: card.badgeBg,
                      color: '#FFFFFF',
                      border: '3px solid #1E1B4B',
                      borderRadius: 999,
                      padding: '2px 14px',
                      fontFamily: FONT_BANGERS,
                      fontSize: 22,
                    }}
                  >
                    {card.badge}
                  </span>
                  <span style={{ fontFamily: FONT_BANGERS, fontSize: 36, color: '#1E1B4B' }}>
                    {card.title}
                  </span>
                </div>
                <div style={{ fontFamily: FONT_FREDOKA, fontSize: 23, fontWeight: 700, color: '#334155', marginTop: 4 }}>
                  {card.desc}
                </div>
              </div>
            ))}
          </div>

          <HeroPhotoStage
            photos={augustPhotos}
            fallbackLabels={['Agosto Lilás • Roda de Conversa', 'Certificados Taperoá']}
            title="AGOSTO LILÁS"
            subtitle="Roda de conversa e cuidado"
            mode="single"
            startFrame={370}
            durationFrames={345}
            loop={false}
            width={920}
            height={555}
            accentColor="#C084FC"
            style={{ position: 'absolute', right: 48, top: 185, zIndex: 28 }}
          />
        </>
      )}

      <Carreta
        variant="carreta2"
        driverId="shirley"
        speed={speed}
        travel={travel}
        routeBadge="CARRETA TAPEROÁ"
        bannerText={isAugust ? 'CARRETA DE TAPEROÁ (SHIRLEI) • AGOSTO' : 'CARRETA DE TAPEROÁ (SHIRLEI) • NILO PEÇANHA'}
        scale={0.62}
        style={{ position: 'absolute', left: 100, top: 790, zIndex: 18, transformOrigin: 'left top' }}
      />
    </AbsoluteFill>
  );
};
