import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { FernandaRunner } from '../components/FernandaRunner';
import { PhotoGalleryOverlay } from '../components/PhotoGalleryOverlay';
import { SafeAudio } from '../components/SafeAudio';
import { getSubEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

interface DezBeat {
  title: string;
  tag: string;
  icon: 'code' | 'carpet' | 'gift' | 'coffee' | 'valenca' | 'stork';
  accent: string;
}

const DEZ_BEATS: DezBeat[] = [
  { title: 'Formatura de Desenvolvimento', tag: 'DEV & ADMINISTRAÇÃO', icon: 'code', accent: '#2563EB' },
  { title: 'Visita das Diretoras', tag: 'TAPETE VERMELHO!', icon: 'carpet', accent: '#DC2626' },
  { title: 'Natal Solidário', tag: 'PRESENTES & AFETO', icon: 'gift', accent: '#16A34A' },
  { title: 'Café Com Elas', tag: 'BRINDE ESPECIAL', icon: 'coffee', accent: '#EC4899' },
  { title: 'Carreta em Valença', tag: 'ROTA DO BAIXO SUL', icon: 'valenca', accent: '#F59E0B' },
  { title: 'Chá de Fralda de Jefferson', tag: 'A CEGONHA VOLTOU!', icon: 'stork', accent: '#0EA5E9' },
];

export const Cena11Dezembro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const devPhotos = getSubEventPhotos('dezembro_formatura_dev');
  const confraPhotos = getSubEventPhotos('dezembro_confraternizacao');

  const slotLen = 72;
  const beatIdx = Math.min(DEZ_BEATS.length - 1, Math.floor(Math.max(0, frame - 8) / slotLen));
  const beatLocal = Math.max(0, (frame - 8) % slotLen);
  const currentBeat = DEZ_BEATS[beatIdx];

  const cardPop = spring({
    frame: beatLocal,
    fps,
    config: { damping: 10, stiffness: 160 },
  });

  // Stork returns in the last segment (frame 340..450)
  const storkX = interpolate(frame, [340, 448], [-320, 2060], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const storkFlap = Math.sin(frame * 0.45) * 16;

  // Red carpet stretch when beatIdx === 1 ("Visita das Diretoras")
  const showRedCarpet = beatIdx === 1;

  const activePhotos = beatIdx === 0 ? devPhotos : confraPhotos;

  return (
    <AbsoluteFill>
      <RoadBackground speed={1.15} theme="festive" />

      <Sequence from={12} durationInFrames={40}>
        <SafeAudio category="sfx" name="plim" volume={0.75} />
      </Sequence>
      <Sequence from={355} durationInFrames={70}>
        <SafeAudio category="sfx" name="whoosh" volume={0.8} />
      </Sequence>

      <RoadSign
        month="DEZEMBRO"
        title="CLIMA DE NATAL & RETA FINAL!"
        subtitle="Formaturas, visitas ilustres, solidariedade e celebrações"
        variant="festive"
        enterFrame={4}
      />

      {/* Red Carpet Strip on Asphalt during Visita das Diretoras */}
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

      {/* Rapid Festive Montage Card (Top-Left/Center) */}
      <div
        style={{
          position: 'absolute',
          left: 56,
          top: 210,
          zIndex: 28,
          transform: `scale(${cardPop})`,
          width: 620,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '6px solid #1E1B4B',
            borderRadius: 24,
            padding: '18px 24px',
            boxShadow: '9px 9px 0px #1E1B4B',
          }}
        >
          <div className="flex items-center justify-between gap-4">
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
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                {currentBeat.tag}
              </div>
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 42, color: '#1E1B4B', lineHeight: 1.05, marginTop: 6 }}>
                {currentBeat.title}
              </div>
            </div>

            {/* Dynamic Comic Icon per Beat */}
            <svg viewBox="0 0 90 90" style={{ width: 90, height: 90, flexShrink: 0 }}>
              {currentBeat.icon === 'code' && (
                <g>
                  <rect x="10" y="16" width="70" height="44" rx="6" fill="#1E293B" stroke="#1E1B4B" strokeWidth="4" />
                  <polygon points="4,62 86,62 78,74 12,74" fill="#94A3B8" stroke="#1E1B4B" strokeWidth="4" />
                  <text x="45" y="45" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="24" fill="#38BDF8">
                    {'</>'}
                  </text>
                </g>
              )}
              {currentBeat.icon === 'carpet' && (
                <g>
                  <polygon points="10,74 30,22 60,22 80,74" fill="#DC2626" stroke="#1E1B4B" strokeWidth="4" />
                  <polygon points="45,10 49,22 62,22 52,30 55,42 45,34 35,42 38,30 28,22 41,22" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3" />
                </g>
              )}
              {currentBeat.icon === 'gift' && (
                <g>
                  <rect x="16" y="30" width="58" height="46" rx="6" fill="#EF4444" stroke="#1E1B4B" strokeWidth="4" />
                  <rect x="39" y="30" width="12" height="46" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3" />
                  <rect x="12" y="22" width="66" height="14" rx="4" fill="#16A34A" stroke="#1E1B4B" strokeWidth="4" />
                </g>
              )}
              {currentBeat.icon === 'coffee' && (
                <g>
                  <rect x="14" y="34" width="24" height="32" rx="5" fill="#F472B6" stroke="#1E1B4B" strokeWidth="3.5" />
                  <rect x="50" y="34" width="24" height="32" rx="5" fill="#FACC15" stroke="#1E1B4B" strokeWidth="3.5" />
                  <path d="M36 22 L45 14 L54 22" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
                </g>
              )}
              {currentBeat.icon === 'valenca' && (
                <g>
                  <rect x="10" y="20" width="70" height="36" rx="8" fill="#15803D" stroke="#1E1B4B" strokeWidth="4" />
                  <text x="45" y="45" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="20" fill="#FFFFFF">
                    VALENÇA
                  </text>
                  <rect x="41" y="56" width="8" height="22" fill="#64748B" stroke="#1E1B4B" strokeWidth="3" />
                </g>
              )}
              {currentBeat.icon === 'stork' && (
                <g>
                  <rect x="16" y="26" width="58" height="44" rx="8" fill="#BAE6FD" stroke="#1E1B4B" strokeWidth="4" />
                  <text x="45" y="55" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="19" fill="#0369A1">
                    JEFFERSON
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* Photo Gallery Top-Right */}
      <PhotoGalleryOverlay
        photos={activePhotos}
        fallbackLabels={['Formatura Desenvolvimento', 'Confraternização Dezembro']}
        title={beatIdx === 0 ? 'Formatura Dev & Adm' : 'Dezembro • Celebrações'}
        startFrame={8}
        framesPerPhoto={28}
        layout="polaroid-stack"
        maxPhotos={13}
        width={435}
        height={330}
        style={{ position: 'absolute', right: 48, top: 38, zIndex: 28 }}
      />

      {/* Both Festive Carretas with Christmas Lights & Santa Hat */}
      <Carreta
        variant="carreta2"
        driverId="shirley"
        headlights
        decorations={['christmas']}
        speed={1.15}
        bannerText="NATAL NA CARRETA 2!"
        scale={0.8}
        style={{ position: 'absolute', left: 100, top: 510, zIndex: 16 }}
      />
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        headlights
        decorations={frame >= 380 ? ['christmas', 'diapers'] : ['christmas']}
        speed={1.15}
        bannerText="HO-HO-HO • CARRETA SENAC 2026!"
        scale={0.92}
        style={{ position: 'absolute', left: 340, top: 635, zIndex: 20 }}
      />

      {/* Fernanda running on the Red Carpet during Visita das Diretoras */}
      {showRedCarpet && (
        <FernandaRunner
          startFrame={80}
          durationFrames={72}
          direction="left-to-right"
          y={745}
          propItem="red-carpet"
          quote="Diretoras chegando! Tapete estendido!"
        />
      )}

      {/* Stork Returning with Jefferson's Diaper Shower Banner */}
      {frame >= 340 && (
        <div style={{ position: 'absolute', left: storkX, top: 205, zIndex: 35 }}>
          <svg viewBox="0 0 580 140" style={{ width: 580, height: 140, overflow: 'visible' }}>
            <line x1="205" y1="68" x2="265" y2="68" stroke="#1E1B4B" strokeWidth="4" />
            <rect x="-155" y="32" width="360" height="68" rx="14" fill="#BAE6FD" stroke="#1E1B4B" strokeWidth="5" />
            <text x="25" y="75" textAnchor="middle" fontFamily={FONT_BANGERS} fontSize="29" fill="#0369A1">
              CHÁ DE FRALDA DE JEFFERSON!
            </text>
            <ellipse cx="320" cy="70" rx="52" ry="26" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4.5" />
            <path d={`M300 60 Q325 ${15 + storkFlap} 355 55`} fill="#E2E8F0" stroke="#1E1B4B" strokeWidth="4.5" />
            <circle cx="405" cy="28" r="14" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="4" />
            <polygon points="418,26 476,34 418,36" fill="#F97316" stroke="#1E1B4B" strokeWidth="3.5" />
          </svg>
        </div>
      )}
    </AbsoluteFill>
  );
};
