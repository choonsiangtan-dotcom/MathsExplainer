import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { THEME, dist, popSpring, smooth } from '../theme';

export const Scene2Hypotenuse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Triangle PQR vertices
  const P: [number, number] = [210, 165];
  const Q: [number, number] = [210, 560];
  const R: [number, number] = [740, 560];

  const drawPQ = smooth(frame, 10, 35);
  const drawQR = smooth(frame, 30, 55);
  const drawPR = smooth(frame, 50, 80);

  const rightBoxScale = popSpring(frame, fps, 75);
  const beamProgress = smooth(frame, 95, 130);
  const hypHighlight = popSpring(frame, fps, 125);
  const cardSlide = smooth(frame, 110, 145);

  const lenPQ = dist(P[0], P[1], Q[0], Q[1]);
  const lenQR = dist(Q[0], Q[1], R[0], R[1]);
  const lenPR = dist(P[0], P[1], R[0], R[1]);

  const pulse = 1 + 0.03 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: THEME.fontSans,
        color: THEME.ink,
      }}
    >
      {/* Top Title */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 46,
          opacity: smooth(frame, 0, 20),
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 800, color: THEME.hyp, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Step 1 · Always Find This First
        </div>
        <h2 style={{ fontSize: 48, fontWeight: 800, margin: '4px 0 0' }}>
          Meet the <span style={{ color: THEME.hyp }}>Hypotenuse</span> (Hipotenus)
        </h2>
      </div>

      {/* Triangle Canvas */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
        {/* Fill */}
        <polygon
          points={`${P[0]},${P[1]} ${Q[0]},${Q[1]} ${R[0]},${R[1]}`}
          fill="rgba(37, 99, 235, 0.08)"
          opacity={smooth(frame, 70, 95)}
        />

        {/* Side PQ & QR */}
        <line
          x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]}
          stroke={THEME.ink} strokeWidth={7} strokeLinecap="round"
          strokeDasharray={lenPQ} strokeDashoffset={lenPQ * (1 - drawPQ)}
        />
        <line
          x1={Q[0]} y1={Q[1]} x2={R[0]} y2={R[1]}
          stroke={THEME.ink} strokeWidth={7} strokeLinecap="round"
          strokeDasharray={lenQR} strokeDashoffset={lenQR * (1 - drawQR)}
        />

        {/* Hypotenuse PR */}
        <line
          x1={P[0]} y1={P[1]} x2={R[0]} y2={R[1]}
          stroke={hypHighlight > 0.2 ? THEME.hyp : THEME.ink}
          strokeWidth={hypHighlight > 0.2 ? 11 : 7}
          strokeLinecap="round"
          strokeDasharray={lenPR}
          strokeDashoffset={lenPR * (1 - drawPR)}
        />

        {/* Right angle box at Q */}
        <g opacity={rightBoxScale} transform={`translate(${Q[0]}, ${Q[1]}) scale(${rightBoxScale})`}>
          <rect x={0} y={-44} width={44} height={44} fill="rgba(245,158,11,0.22)" stroke={THEME.ink} strokeWidth={3.5} />
          <text x={58} y={-14} fontSize={26} fontWeight={800} fill={THEME.angDark}>
            90°
          </text>
        </g>

        {/* Pointer beam from 90 deg straight across to Hypotenuse PR */}
        {beamProgress > 0 && (
          <g opacity={beamProgress}>
            <line
              x1={255}
              y1={515}
              x2={interpolate(beamProgress, [0, 1], [255, 462])}
              y2={interpolate(beamProgress, [0, 1], [515, 368])}
              stroke={THEME.hyp}
              strokeWidth={5}
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
            {beamProgress > 0.85 && (
              <circle cx={475} cy={362} r={10} fill={THEME.hyp} />
            )}
          </g>
        )}

        {/* Vertex Labels */}
        <g opacity={smooth(frame, 15, 35)}>
          <text x={175} y={168} fontSize={32} fontWeight={800}>P</text>
          <text x={175} y={592} fontSize={32} fontWeight={800}>Q</text>
          <text x={755} y={592} fontSize={32} fontWeight={800}>R</text>
        </g>

        {/* Floating Hypotenuse Pill */}
        <g
          opacity={hypHighlight}
          transform={`translate(520, 290) scale(${hypHighlight * pulse})`}
        >
          <rect x={-135} y={-28} width={270} height={56} rx={28} fill={THEME.hyp} />
          <text x={0} y={8} textAnchor="middle" fontSize={25} fontWeight={800} fill="#FFFFFF">
            HYPOTENUSE (PR)
          </text>
        </g>
      </svg>

      {/* Right Side Rule Card */}
      <div
        style={{
          position: 'absolute',
          right: 70,
          top: 195,
          width: 420,
          backgroundColor: THEME.surface,
          border: `2.5px solid ${THEME.hyp}`,
          borderRadius: 24,
          padding: 32,
          boxShadow: '0 18px 40px rgba(37, 99, 235, 0.12)',
          opacity: cardSlide,
          translate: `${interpolate(cardSlide, [0, 1], [40, 0])}px 0px`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: THEME.hypSoft,
            color: THEME.hyp,
            padding: '8px 16px',
            borderRadius: 999,
            fontSize: 20,
            fontWeight: 800,
            marginBottom: 18,
          }}
        >
          🔒 LOCKED IN PLACE
        </div>

        <h3 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 16px', lineHeight: 1.25 }}>
          2 Unbreakable Facts:
        </h3>

        <div style={{ fontSize: 24, lineHeight: 1.5, fontWeight: 600, color: THEME.ink }}>
          <p style={{ margin: '0 0 16px' }}>
            <strong style={{ color: THEME.hyp }}>1.</strong> Always directly across from the{' '}
            <strong style={{ color: THEME.angDark }}>90° right angle</strong>.
          </p>
          <p style={{ margin: 0 }}>
            <strong style={{ color: THEME.hyp }}>2.</strong> Always the{' '}
            <strong>longest side</strong> of the right-angled triangle. It{' '}
            <em>never changes</em>!
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
