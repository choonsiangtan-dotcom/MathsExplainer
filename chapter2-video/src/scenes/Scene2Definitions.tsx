import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, dist, popSpring, smooth } from '../theme';

export const Scene2Definitions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOp = smooth(frame, 0, 22);
  const bulletinPop = popSpring(frame, fps, 42);

  // Triangle vertices: A (bottom-left acute angle θ), B (bottom-right 90°), C (top-right)
  const A: [number, number] = [115, 550];
  const B: [number, number] = [535, 550];
  const C: [number, number] = [535, 225];

  const drawAdj = smooth(frame, 12, 38);
  const drawOpp = smooth(frame, 28, 54);
  const drawHyp = smooth(frame, 44, 72);
  const labelsOp = smooth(frame, 62, 85);

  const sinCard = popSpring(frame, fps, 145);
  const cosCard = popSpring(frame, fps, 215);
  const tanCard = popSpring(frame, fps, 285);

  const lenAdj = dist(A[0], A[1], B[0], B[1]);
  const lenOpp = dist(B[0], B[1], C[0], C[1]);
  const lenHyp = dist(A[0], A[1], C[0], C[1]);

  const ratios = [
    {
      name: 'Sine',
      symbol: 'sin θ',
      num: 'Opposite',
      numColor: THEME.opp,
      den: 'Hypotenuse',
      denColor: THEME.hyp,
      accent: THEME.opp,
      soft: THEME.oppSoft,
      prog: sinCard,
    },
    {
      name: 'Cosine',
      symbol: 'cos θ',
      num: 'Adjacent',
      numColor: THEME.adj,
      den: 'Hypotenuse',
      denColor: THEME.hyp,
      accent: THEME.adj,
      soft: THEME.adjSoft,
      prog: cosCard,
    },
    {
      name: 'Tangent',
      symbol: 'tan θ',
      num: 'Opposite',
      numColor: THEME.opp,
      den: 'Adjacent',
      denColor: THEME.adj,
      accent: THEME.violet,
      soft: THEME.violetSoft,
      prog: tanCard,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: THEME.fontSans,
        color: THEME.ink,
        overflow: 'hidden',
      }}
    >
      {/* Top Header */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          top: 40,
          opacity: headerOp,
        }}
      >
        <div
          style={{
            fontSize: 19,
            fontWeight: 800,
            color: THEME.hyp,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Core Concept 1 · Trigonometric Ratios
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 800, margin: '4px 0 0', letterSpacing: '-0.02em' }}>
          Sine, Cosine &amp; Tangent
        </h2>
      </div>

      {/* Greek Bulletin Badge (slides in top-right) */}
      <div
        style={{
          position: 'absolute',
          right: 68,
          top: 42,
          backgroundColor: THEME.adjSoft,
          border: `2px solid ${THEME.adj}`,
          borderRadius: 18,
          padding: '12px 22px',
          boxShadow: '0 10px 24px rgba(15, 169, 104, 0.12)',
          opacity: bulletinPop,
          translate: `${interpolate(bulletinPop, [0, 1], [48, 0])}px 0px`,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: THEME.adj,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 2,
          }}
        >
          🏛️ Greek Origin Bulletin
        </div>
        <div style={{ fontSize: 19, fontWeight: 800, color: THEME.ink }}>
          Trigonon (triangle) + Metron (to measure)
        </div>
      </div>

      {/* Left Column: Color-coded Right-Angled Triangle */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
        {/* Card backdrop behind triangle */}
        <rect
          x={68}
          y={160}
          width={560}
          height={495}
          rx={26}
          fill={THEME.surface}
          stroke={THEME.border}
          strokeWidth={2}
        />

        {/* Triangle Fill */}
        <polygon
          points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`}
          fill="rgba(245, 158, 11, 0.08)"
          opacity={labelsOp}
        />

        {/* Adjacent AB */}
        <line
          x1={A[0]}
          y1={A[1]}
          x2={B[0]}
          y2={B[1]}
          stroke={THEME.adj}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={lenAdj}
          strokeDashoffset={lenAdj * (1 - drawAdj)}
        />

        {/* Opposite BC */}
        <line
          x1={B[0]}
          y1={B[1]}
          x2={C[0]}
          y2={C[1]}
          stroke={THEME.opp}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={lenOpp}
          strokeDashoffset={lenOpp * (1 - drawOpp)}
        />

        {/* Hypotenuse AC */}
        <line
          x1={A[0]}
          y1={A[1]}
          x2={C[0]}
          y2={C[1]}
          stroke={THEME.hyp}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={lenHyp}
          strokeDashoffset={lenHyp * (1 - drawHyp)}
        />

        {/* Right angle box at B */}
        <polyline
          points={`${B[0] - 28},${B[1]} ${B[0] - 28},${B[1] - 28} ${B[0]},${B[1] - 28}`}
          fill="none"
          stroke={THEME.ink}
          strokeWidth={3.2}
          opacity={labelsOp}
        />

        {/* Angle theta arc at A */}
        <path
          d={`M ${A[0] + 76},${A[1]} A 76 76 0 0 0 ${A[0] + 60.1},${A[1] - 46.5} L ${A[0]},${A[1]} Z`}
          fill="rgba(245, 158, 11, 0.4)"
          stroke={THEME.ang}
          strokeWidth={3.2}
          opacity={labelsOp}
        />
        <text x={A[0] + 90} y={A[1] - 18} fontSize={28} fontWeight={800} fill={THEME.angDark} opacity={labelsOp}>
          θ
        </text>

        {/* Side Pills */}
        <g opacity={labelsOp}>
          {/* Hypotenuse */}
          <g transform="translate(275, 340)">
            <rect x={-94} y={-21} width={188} height={42} rx={21} fill={THEME.hypSoft} stroke={THEME.hyp} strokeWidth={2.5} />
            <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.hyp}>
              Hypotenuse
            </text>
          </g>

          {/* Opposite */}
          <g transform="translate(530, 392)">
            <rect x={-68} y={-21} width={136} height={42} rx={21} fill={THEME.oppSoft} stroke={THEME.opp} strokeWidth={2.5} />
            <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.opp}>
              Opposite
            </text>
          </g>

          {/* Adjacent */}
          <g transform="translate(325, 606)">
            <rect x={-72} y={-21} width={144} height={42} rx={21} fill={THEME.adjSoft} stroke={THEME.adj} strokeWidth={2.5} />
            <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.adj}>
              Adjacent
            </text>
          </g>
        </g>
      </svg>

      {/* Right Column: Three Sequential Formula Cards */}
      <div
        style={{
          position: 'absolute',
          right: 68,
          top: 160,
          width: 552,
          height: 495,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {ratios.map((r) => (
          <div
            key={r.name}
            style={{
              backgroundColor: THEME.surface,
              border: `2.5px solid ${r.accent}`,
              borderRadius: 22,
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 14px 30px rgba(22, 27, 38, 0.07)',
              opacity: r.prog,
              scale: `${0.9 + 0.1 * r.prog}`,
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: r.soft,
                  color: r.accent,
                  borderRadius: 999,
                  padding: '4px 14px',
                  fontSize: 16,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 8,
                }}
              >
                {r.name}
              </div>
              <div style={{ fontSize: 38, fontWeight: 800, fontFamily: THEME.fontMono, color: THEME.ink }}>
                {r.symbol} <span style={{ color: THEME.muted }}>=</span>
              </div>
            </div>

            {/* Clean Vertical Fraction */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: 210,
                backgroundColor: '#FAFAF7',
                border: `1.5px solid ${THEME.border}`,
                borderRadius: 16,
                padding: '12px 22px',
              }}
            >
              <span style={{ fontSize: 25, fontWeight: 800, color: r.numColor }}>{r.num}</span>
              <div style={{ width: '100%', height: 3, backgroundColor: THEME.ink, margin: '6px 0', borderRadius: 2 }} />
              <span style={{ fontSize: 25, fontWeight: 800, color: r.denColor }}>{r.den}</span>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
