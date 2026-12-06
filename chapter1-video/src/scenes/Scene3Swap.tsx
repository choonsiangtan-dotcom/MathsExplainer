import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { THEME, popSpring, smooth } from '../theme';

type Scene3SwapProps = {
  readonly swapFrame?: number;
};

export const Scene3Swap: React.FC<Scene3SwapProps> = ({ swapFrame = 432 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Focus on angle x at R (frames 0..swapFrame)
  // Phase 2: SWAP! Focus on angle y at P (frames swapFrame..end)
  const swapProgress = smooth(frame, swapFrame, swapFrame + 40);
  const isPhase2 = swapProgress > 0.5;

  const swapBannerPop = popSpring(frame, fps, swapFrame + 5);
  const swapBannerFade =
    frame > swapFrame + 95 ? smooth(frame, swapFrame + 95, swapFrame + 125, 1, 0) : 1;

  const P: [number, number] = [210, 155];
  const Q: [number, number] = [210, 565];
  const R: [number, number] = [740, 565];

  const phase1Beam = smooth(frame, 25, 65);
  const phase2Beam = smooth(frame, swapFrame + 45, swapFrame + 80);

  const pqIsOpp = !isPhase2;
  const pqColor = pqIsOpp ? THEME.opp : THEME.adj;
  const qrColor = pqIsOpp ? THEME.adj : THEME.opp;

  const pqLabel = pqIsOpp ? 'OPPOSITE (PQ)' : 'ADJACENT (PQ)';
  const qrLabel = pqIsOpp ? 'ADJACENT (QR)' : 'OPPOSITE (QR)';

  const tipPop = popSpring(frame, fps, swapFrame + 130);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: THEME.fontSans,
        color: THEME.ink,
      }}
    >
      {/* Header */}
      <div style={{ position: 'absolute', left: 72, top: 44 }}>
        <div style={{ fontSize: 21, fontWeight: 800, color: THEME.angDark, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Step 2 · Stand at the Reference Acute Angle
        </div>
        <h2 style={{ fontSize: 46, fontWeight: 800, margin: '4px 0 0' }}>
          Opposite &amp; Adjacent{' '}
          <span style={{ color: isPhase2 ? THEME.violet : THEME.opp }}>
            {isPhase2 ? 'SWAP Sides!' : 'Depend on Your Angle'}
          </span>
        </h2>
      </div>

      {/* Main Triangle Diagram */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
        {/* Triangle interior */}
        <polygon
          points={`${P[0]},${P[1]} ${Q[0]},${Q[1]} ${R[0]},${R[1]}`}
          fill={isPhase2 ? 'rgba(124, 58, 237, 0.08)' : 'rgba(245, 158, 11, 0.08)'}
        />

        {/* Right angle box at Q */}
        <polyline
          points={`${Q[0]},${Q[1] - 36} ${Q[0] + 36},${Q[1] - 36} ${Q[0] + 36},${Q[1]}`}
          fill="none"
          stroke={THEME.ink}
          strokeWidth={3.5}
        />

        {/* Angle x arc at R */}
        <path
          d={`M ${R[0] - 80},${R[1]} A 80 80 0 0 1 ${R[0] - 63},${R[1] - 49} L ${R[0]},${R[1]} Z`}
          fill="rgba(245,158,11,0.38)"
          stroke={THEME.ang}
          strokeWidth={3.5}
          opacity={1 - swapProgress * 0.75}
        />
        <text
          x={630}
          y={542}
          fontSize={30}
          fontWeight={800}
          fill={THEME.angDark}
          opacity={1 - swapProgress * 0.7}
        >
          x
        </text>

        {/* Angle y arc at P */}
        <path
          d={`M ${P[0]},${P[1] + 82} A 82 82 0 0 0 ${P[0] + 64},${P[1] + 50} L ${P[0]},${P[1]} Z`}
          fill="rgba(245,158,11,0.42)"
          stroke={THEME.ang}
          strokeWidth={3.5}
          opacity={swapProgress}
        />
        <text
          x={236}
          y={260}
          fontSize={30}
          fontWeight={800}
          fill={THEME.angDark}
          opacity={swapProgress}
        >
          y
        </text>

        {/* Sightline Beam Phase 1: from R(x) across to PQ */}
        {!isPhase2 && phase1Beam > 0 && (
          <line
            x1={R[0]}
            y1={R[1]}
            x2={interpolate(phase1Beam, [0, 1], [R[0], P[0] + 8])}
            y2={interpolate(phase1Beam, [0, 1], [R[1], (P[1] + Q[1]) / 2])}
            stroke={THEME.opp}
            strokeWidth={5}
            strokeDasharray="10 8"
          />
        )}

        {/* Sightline Beam Phase 2: from P(y) across to QR */}
        {isPhase2 && phase2Beam > 0 && (
          <line
            x1={P[0]}
            y1={P[1]}
            x2={interpolate(phase2Beam, [0, 1], [P[0], (Q[0] + R[0]) / 2])}
            y2={interpolate(phase2Beam, [0, 1], [P[1], Q[1] - 8])}
            stroke={THEME.opp}
            strokeWidth={5}
            strokeDasharray="10 8"
          />
        )}

        {/* Three Sides */}
        <line x1={P[0]} y1={P[1]} x2={R[0]} y2={R[1]} stroke={THEME.hyp} strokeWidth={10} strokeLinecap="round" />
        <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={pqColor} strokeWidth={10} strokeLinecap="round" />
        <line x1={Q[0]} y1={Q[1]} x2={R[0]} y2={R[1]} stroke={qrColor} strokeWidth={10} strokeLinecap="round" />

        {/* Vertex Labels */}
        <text x={175} y={155} fontSize={30} fontWeight={800}>P</text>
        <text x={175} y={596} fontSize={30} fontWeight={800}>Q</text>
        <text x={755} y={596} fontSize={30} fontWeight={800}>R</text>

        {/* Side Pills */}
        {/* Hypotenuse */}
        <g transform="translate(525, 315)">
          <rect x={-115} y={-23} width={230} height={46} rx={23} fill={THEME.hypSoft} stroke={THEME.hyp} strokeWidth={2.5} />
          <text x={0} y={7} textAnchor="middle" fontSize={21} fontWeight={800} fill={THEME.hyp}>
            Hypotenuse (PR)
          </text>
        </g>

        {/* PQ Pill */}
        <g transform="translate(125, 365)">
          <rect x={-96} y={-23} width={192} height={46} rx={23} fill={pqIsOpp ? THEME.oppSoft : THEME.adjSoft} stroke={pqColor} strokeWidth={2.5} />
          <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={pqColor}>
            {pqLabel}
          </text>
        </g>

        {/* QR Pill */}
        <g transform="translate(475, 620)">
          <rect x={-105} y={-23} width={210} height={46} rx={23} fill={pqIsOpp ? THEME.adjSoft : THEME.oppSoft} stroke={qrColor} strokeWidth={2.5} />
          <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={qrColor}>
            {qrLabel}
          </text>
        </g>
      </svg>

      {/* Kinetic SWAP! Badge */}
      {frame >= swapFrame && swapBannerFade > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: 380,
            top: 390,
            backgroundColor: THEME.violet,
            color: '#FFFFFF',
            padding: '14px 32px',
            borderRadius: 999,
            fontSize: 32,
            fontWeight: 800,
            boxShadow: '0 14px 34px rgba(124, 58, 237, 0.35)',
            scale: `${swapBannerPop}`,
            opacity: swapBannerFade,
          }}
        >
          ⚡ ANGLE SWAPPED: x → y!
        </div>
      )}

      {/* Right Column Live Explanation Cards */}
      <div
        style={{
          position: 'absolute',
          right: 68,
          top: 185,
          width: 430,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            backgroundColor: THEME.surface,
            border: `2.5px solid ${isPhase2 ? THEME.violet : THEME.ang}`,
            borderRadius: 22,
            padding: 26,
            boxShadow: '0 14px 30px rgba(22, 27, 38, 0.08)',
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: THEME.angDark, marginBottom: 12 }}>
            {isPhase2 ? 'Now standing at ∠QPR (y):' : 'Standing at ∠PRQ (x):'}
          </div>
          <div style={{ fontSize: 23, lineHeight: 1.55, fontWeight: 600 }}>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: THEME.opp, fontWeight: 800 }}>● Opposite:</span>{' '}
              {isPhase2 ? 'QR (across from y)' : 'PQ (across from x)'}
            </div>
            <div style={{ marginBottom: 10 }}>
              <span style={{ color: THEME.adj, fontWeight: 800 }}>● Adjacent:</span>{' '}
              {isPhase2 ? 'PQ (next to y)' : 'QR (next to x)'}
            </div>
            <div>
              <span style={{ color: THEME.hyp, fontWeight: 800 }}>● Hypotenuse:</span> PR (unchanged!)
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: THEME.angSoft,
            border: `2px solid ${THEME.ang}`,
            borderRadius: 18,
            padding: '18px 22px',
            fontSize: 22,
            fontWeight: 700,
            opacity: tipPop,
            scale: `${0.92 + 0.08 * tipPop}`,
          }}
        >
          <div style={{ fontSize: 17, textTransform: 'uppercase', color: THEME.angDark, fontWeight: 800, marginBottom: 4 }}>
            💡 KSSM Textbook Tip (p. 108)
          </div>
          Acute angles: <span style={{ fontFamily: THEME.fontMono }}>0° &lt; θ &lt; 90°</span>
          <br />
          And together: <span style={{ fontFamily: THEME.fontMono }}>x + y = 90°</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
