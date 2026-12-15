import React from 'react';
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RoadBackground } from '../components/RoadBackground';
import { Carreta } from '../components/Carreta';
import { RoadSign } from '../components/RoadSign';
import { PhotoGalleryOverlay } from '../components/PhotoGalleryOverlay';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { SafeAudio } from '../components/SafeAudio';
import { getEventPhotos, getSubEventPhotos } from '../data/assets';
import { FONT_BANGERS, FONT_FREDOKA } from '../utils/fonts';

export const Cena03MarcoAbril: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isApril = frame >= 225;
  const marcoPhotos = getEventPhotos('03_marco_jornada');
  const abrilPhotos = getSubEventPhotos('abril_aniversario');
  const mocaoPhotos = getSubEventPhotos('mocao_aplauso');

  const carreta1X = interpolate(frame, [0, 75], [-600, 320], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const junctionScale = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  const mocaoScale = spring({
    frame: Math.max(0, frame - 250),
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  return (
    <AbsoluteFill>
      <RoadBackground speed={1.05} theme="day" />

      {/* SFX */}
      <Sequence from={30} durationInFrames={60}>
        <SafeAudio category="sfx" name="plim" volume={0.85} />
      </Sequence>
      <Sequence from={240} durationInFrames={130}>
        <SafeAudio category="sfx" name="aplausos" volume={0.85} />
      </Sequence>

      {/* March Part (0..224) */}
      {!isApril && (
        <>
          <RoadSign
            month="MARÇO"
            title="JORNADA PEDAGÓGICA & CARRETA ZERO KM!"
            subtitle="Conexão SAJ ↔ SSA e a chegada da Primeira Carreta"
            variant="highway"
            enterFrame={4}
          />

          {/* Highway Interchange Sign SAJ / SSA */}
          <div
            style={{
              position: 'absolute',
              left: 980,
              top: 230,
              zIndex: 16,
              transform: `scale(${junctionScale})`,
            }}
          >
            <div
              style={{
                backgroundColor: '#15803D',
                border: '6px solid #1E1B4B',
                outline: '4px solid #FFFFFF',
                outlineOffset: -10,
                borderRadius: 18,
                padding: '16px 28px',
                boxShadow: '8px 8px 0px #1E1B4B',
                color: '#FFFFFF',
              }}
            >
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 34, color: '#FACC15', letterSpacing: '0.05em' }}>
                TREVO JORNADA PEDAGÓGICA
              </div>
              <div className="flex items-center gap-6 mt-2" style={{ fontFamily: FONT_BANGERS, fontSize: 38 }}>
                <span>↙ SAJ</span>
                <span>•</span>
                <span>SSA ↗</span>
              </div>
            </div>
            <div
              style={{
                width: 18,
                height: 290,
                backgroundColor: '#64748B',
                border: '3px solid #1E1B4B',
                margin: '0 auto',
              }}
            />
          </div>

          <PhotoGalleryOverlay
            photos={marcoPhotos}
            fallbackLabels={['Jornada Pedagógica', 'Primeira Carreta 2026']}
            title="Março • Jornada & 80 Anos"
            startFrame={18}
            framesPerPhoto={55}
            layout="polaroid-stack"
            width={400}
            height={300}
            style={{ position: 'absolute', right: 48, top: 36, zIndex: 28 }}
          />
        </>
      )}

      {/* April Part (225..449) */}
      {isApril && (
        <>
          <RoadSign
            month="ABRIL"
            title="ANIVERSÁRIO DA UNIDADE & MOÇÃO DE APLAUSOS!"
            subtitle="Bolo no teto e reconhecimento oficial na estrada"
            variant="milestone"
            enterFrame={228}
          />

          {/* Cheering Crowd + Banner: Moção de Aplausos */}
          <div
            style={{
              position: 'absolute',
              left: 980,
              top: 380,
              zIndex: 16,
              transform: `scale(${mocaoScale})`,
            }}
          >
            <div
              style={{
                backgroundColor: '#FEF08A',
                border: '6px solid #1E1B4B',
                borderRadius: 20,
                padding: '14px 32px',
                boxShadow: '8px 8px 0px #1E1B4B',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: FONT_BANGERS, fontSize: 44, color: '#1D4ED8', letterSpacing: '0.05em' }}>
                MOÇÃO DE APLAUSOS!
              </div>
              <div style={{ fontFamily: FONT_FREDOKA, fontSize: 20, fontWeight: 700, color: '#1E1B4B' }}>
                Reconhecimento ao trabalho da equipe!
              </div>
            </div>

            {/* Cartoon cheering silhouettes */}
            <svg viewBox="0 0 420 130" style={{ width: 420, height: 130, marginTop: -8 }}>
              {[50, 125, 205, 285, 360].map((cx, i) => {
                const clap = Math.sin(frame * 0.55 + i) * 8;
                return (
                  <g key={i} transform={`translate(${cx}, ${65 + clap * 0.4})`}>
                    <circle cx="0" cy="-22" r="18" fill={i % 2 === 0 ? '#F97316' : '#3B82F6'} stroke="#1E1B4B" strokeWidth="4" />
                    <path d="M-24 22 C-24 -2 24 -2 24 22 Z" fill={i % 2 === 0 ? '#FACC15' : '#22C55E'} stroke="#1E1B4B" strokeWidth="4" />
                    <line x1="-22" y1="0" x2="-34" y2={-22 + clap} stroke="#1E1B4B" strokeWidth="5" strokeLinecap="round" />
                    <line x1="22" y1="0" x2="34" y2={-22 - clap} stroke="#1E1B4B" strokeWidth="5" strokeLinecap="round" />
                  </g>
                );
              })}
            </svg>
          </div>

          <PhotoGalleryOverlay
            photos={[...abrilPhotos, ...mocaoPhotos]}
            fallbackLabels={['Aniversário da Unidade', 'Moção de Aplausos']}
            title="Abril • Aniversário & Moção"
            startFrame={230}
            framesPerPhoto={28}
            layout="polaroid-stack"
            maxPhotos={12}
            width={410}
            height={305}
            style={{ position: 'absolute', right: 48, top: 36, zIndex: 28 }}
          />

          <ConfettiBurst
            startFrame={235}
            durationFrames={190}
            count={46}
            originX={680}
            originY={360}
            spread={700}
            seed="abril-bday"
          />
        </>
      )}

      {/* Carreta with New-Truck Sparkle (March) & Birthday Cake on Roof (April) */}
      <Carreta
        variant="carreta1"
        driverId="bruno"
        driverSunglasses
        speed={1.05}
        sparkle={!isApril}
        decorations={isApril ? ['cake'] : []}
        bannerText={isApril ? 'PARABÉNS UNIDADE SENAC!' : 'CARRETA ZERO KM • MARÇO 2026'}
        scale={0.95}
        style={{
          position: 'absolute',
          left: carreta1X,
          top: 615,
          zIndex: 20,
        }}
      />
    </AbsoluteFill>
  );
};
