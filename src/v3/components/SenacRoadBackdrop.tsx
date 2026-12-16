import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { FONT_MONTSERRAT } from '../../utils/fonts';

export type V3RoadTheme = 'day' | 'sunset' | 'night' | 'festive';

export interface SenacRoadBackdropProps {
  theme?: V3RoadTheme;
  panSpeed?: number;
  travel?: number;
  showCarreta?: boolean;
  carretaX?: number;
  carretaY?: number;
  carretaScale?: number;
  carretaLabel?: string;
  carretaAccent?: 'taperoa' | 'castro-alves';
  carretaDirty?: number;
  carretaSparkle?: boolean;
  showCarreta2?: boolean;
  carreta2X?: number;
  carreta2Y?: number;
  carreta2Scale?: number;
  carreta2Label?: string;
  carreta2Accent?: 'taperoa' | 'castro-alves';
}

export const SenacRoadBackdrop: React.FC<SenacRoadBackdropProps> = ({
  theme = 'day',
  panSpeed = 1,
  travel,
  showCarreta = true,
  carretaX = 140,
  carretaY = 585,
  carretaScale = 0.72,
  carretaLabel,
  carretaAccent = 'castro-alves',
  carretaDirty = 0,
  carretaSparkle = false,
  showCarreta2 = false,
  carreta2X = 640,
  carreta2Y = 515,
  carreta2Scale = 0.54,
  carreta2Label,
  carreta2Accent = 'taperoa',
}) => {
  const frame = useCurrentFrame();
  const dist = travel !== undefined ? travel : frame * 5.5 * panSpeed;
  const shift = dist % 1920;

  const engineBounce = panSpeed > 0.02 ? Math.sin(frame * 0.45) * 2.5 : 0;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#0B2241' }}>
      {/* Seamless scrolling illustrated tropical road backdrop */}
      {[0, 1].map((rep) => (
        <div
          key={rep}
          style={{
            position: 'absolute',
            top: 0,
            left: rep * 1920 - shift,
            width: 1920,
            height: 1080,
          }}
        >
          <Img
            src={staticFile('Personagens/estilo-desenho.jpeg')}
            alt=""
            style={{
              width: 1920,
              height: 1080,
              objectFit: 'cover',
              transform: rep === 1 ? 'scaleX(-1)' : undefined,
              display: 'block',
            }}
          />
        </div>
      ))}

      {/* Atmospheric Theme Tint Overlays */}
      {theme === 'sunset' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(234, 88, 12, 0.34) 0%, rgba(251, 146, 60, 0.24) 55%, rgba(124, 45, 18, 0.28) 100%)',
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          }}
        />
      )}

      {(theme === 'night' || theme === 'festive') && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              theme === 'festive'
                ? 'linear-gradient(180deg, rgba(15, 23, 42, 0.72) 0%, rgba(30, 27, 75, 0.56) 62%, rgba(15, 23, 42, 0.45) 100%)'
                : 'linear-gradient(180deg, rgba(2, 6, 23, 0.80) 0%, rgba(15, 23, 42, 0.65) 65%, rgba(2, 6, 23, 0.5) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Second Optional Carreta-Escola Sprite (background lane) */}
      {showCarreta2 && (
        <div
          style={{
            position: 'absolute',
            left: carreta2X,
            top: carreta2Y + engineBounce,
            transform: `scale(${carreta2Scale})`,
            transformOrigin: 'left top',
            zIndex: 8,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 45,
              bottom: -10,
              width: 1460,
              height: 44,
              borderRadius: '50%',
              backgroundColor: 'rgba(15, 23, 42, 0.35)',
              filter: 'blur(6px)',
            }}
          />
          <Img
            src={staticFile('v3-sprites/carreta.png')}
            alt="Carreta-Escola Senac 2"
            style={{ width: 1561, height: 451, display: 'block', position: 'relative' }}
          />
          {carreta2Label && (
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: -54,
                backgroundColor: carreta2Accent === 'taperoa' ? '#F7941D' : '#0B2241',
                color: carreta2Accent === 'taperoa' ? '#0B2241' : '#FDE047',
                border: '4px solid #F59E0B',
                borderRadius: 14,
                padding: '6px 26px',
                fontFamily: FONT_MONTSERRAT,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: '0.05em',
                boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
                whiteSpace: 'nowrap',
              }}
            >
              📍 {carreta2Label}
            </div>
          )}
        </div>
      )}

      {/* Illustrated Senac Carreta-Escola Sprite */}
      {showCarreta && (
        <div
          style={{
            position: 'absolute',
            left: carretaX,
            top: carretaY + engineBounce,
            transform: `scale(${carretaScale})`,
            transformOrigin: 'left top',
            zIndex: 10,
          }}
        >
          {/* Ground shadow */}
          <div
            style={{
              position: 'absolute',
              left: 45,
              bottom: -10,
              width: 1460,
              height: 44,
              borderRadius: '50%',
              backgroundColor: 'rgba(15, 23, 42, 0.42)',
              filter: 'blur(6px)',
            }}
          />

          <Img
            src={staticFile('v3-sprites/carreta.png')}
            alt="Carreta-Escola Senac"
            style={{
              width: 1561,
              height: 451,
              display: 'block',
              position: 'relative',
            }}
          />

          {/* Mud/dust layer during Pit-Stop scene */}
          {carretaDirty > 0 && (
            <svg
              viewBox="0 0 1561 451"
              style={{ position: 'absolute', inset: 0, width: 1561, height: 451, opacity: carretaDirty, pointerEvents: 'none' }}
            >
              <ellipse cx="320" cy="345" rx="140" ry="38" fill="#78350F" opacity="0.72" />
              <ellipse cx="780" cy="350" rx="185" ry="42" fill="#92400E" opacity="0.68" />
              <ellipse cx="1220" cy="355" rx="110" ry="34" fill="#78350F" opacity="0.7" />
              <circle cx="520" cy="210" r="34" fill="#92400E" opacity="0.52" />
              <circle cx="960" cy="195" r="42" fill="#78350F" opacity="0.48" />
            </svg>
          )}

          {/* Clean sparkle effect */}
          {carretaSparkle && (
            <svg
              viewBox="0 0 1561 451"
              style={{ position: 'absolute', inset: 0, width: 1561, height: 451, pointerEvents: 'none' }}
            >
              {[
                { x: 240, y: 110, p: 0 },
                { x: 640, y: 75, p: 1.4 },
                { x: 1080, y: 95, p: 2.8 },
                { x: 1390, y: 165, p: 4.1 },
              ].map((s, idx) => {
                const sc = 0.7 + 0.65 * Math.abs(Math.sin(frame * 0.22 + s.p));
                return (
                  <g key={idx} transform={`translate(${s.x}, ${s.y}) scale(${sc})`}>
                    <polygon
                      points="0,-28 7,-7 28,0 7,7 0,28 -7,7 -28,0 -7,-7"
                      fill="#FEF08A"
                      stroke="#F59E0B"
                      strokeWidth="3"
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* Crisp Senac Route Badge identifying Taperoá (Shirlei) vs Castro Alves (Bruno) */}
          {carretaLabel && (
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: -54,
                backgroundColor: carretaAccent === 'taperoa' ? '#F7941D' : '#0B2241',
                color: carretaAccent === 'taperoa' ? '#0B2241' : '#FDE047',
                border: '4px solid #F59E0B',
                borderRadius: 14,
                padding: '6px 26px',
                fontFamily: FONT_MONTSERRAT,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: '0.05em',
                boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
                whiteSpace: 'nowrap',
              }}
            >
              📍 {carretaLabel}
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
