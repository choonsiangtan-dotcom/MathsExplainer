import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, popSpring, smooth } from '../theme';

type Scene4ExamplesProps = {
  readonly cueFrame?: number;
};

export const Scene4Examples: React.FC<Scene4ExamplesProps> = ({ cueFrame = 420 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOp = smooth(frame, 0, 20);
  const isBeatB = frame >= cueFrame;

  // Beat 4a internal swap: focus x -> swap to y at local frame 345 (synced with narration)
  const swap4a = smooth(frame, 345, 377);
  const focusY = swap4a > 0.5;
  const cardXOp = popSpring(frame, fps, 18);
  const cardYOp = popSpring(frame, fps, 355);
  const compOp = popSpring(frame, fps, 425);

  // Beat 4a triangle PQR: Q=(125, 535) 90 deg, R=(125, 225) top-left (y), P=(545, 535) bottom-right (x)
  const Q1: [number, number] = [125, 535];
  const R1: [number, number] = [125, 225];
  const P1: [number, number] = [545, 535];

  const qrColor = focusY ? THEME.adj : THEME.opp;
  const pqColor = focusY ? THEME.opp : THEME.adj;

  // Beat 4b internal focus: highlight △PQS for x, then △RQS for y at cueFrame + 315
  const local4b = frame - cueFrame;
  const focusTriRqs = local4b >= 315;
  const warnPulse = 1 + 0.05 * Math.sin(Math.max(0, local4b) * 0.25);
  const cardPqs = popSpring(frame, fps, cueFrame + 25);
  const cardRqs = popSpring(frame, fps, cueFrame + 315);
  const beatBOp = smooth(frame, cueFrame, cueFrame + 22);

  // Beat 4b triangle PQR split by altitude QS:
  // P=(105, 535), S=(275, 535), R=(555, 535), Q=(275, 225)
  const P2: [number, number] = [105, 535];
  const S2: [number, number] = [275, 535];
  const R2: [number, number] = [555, 535];
  const Q2: [number, number] = [275, 225];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: THEME.fontSans,
        color: THEME.ink,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ position: 'absolute', left: 68, top: 38, opacity: headerOp }}>
        <div
          style={{
            fontSize: 19,
            fontWeight: 800,
            color: isBeatB ? THEME.opp : THEME.violet,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          {isBeatB
            ? 'Mind Test 5.1b · Diagram 3 Caution (p. 111)'
            : 'Worked Example · Example 2 (p. 111)'}
        </div>
        <h2 style={{ fontSize: 42, fontWeight: 800, margin: '4px 0 0', letterSpacing: '-0.02em' }}>
          {isBeatB ? (
            <>
              Watch Out for <span style={{ color: THEME.opp }}>Split Triangles!</span>
            </>
          ) : (
            <>
              Write All 6 Ratios —{' '}
              <span style={{ color: THEME.violet }}>Swap Opposite &amp; Adjacent</span>
            </>
          )}
        </h2>
      </div>

      {/* BEAT 4A: Example 2 */}
      {!isBeatB && (
        <>
          <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
            <rect
              x={68}
              y={148}
              width={535}
              height={495}
              rx={24}
              fill={THEME.surface}
              stroke={THEME.violet}
              strokeWidth={2}
            />

            {/* Purple Triangle Fill */}
            <polygon
              points={`${Q1[0]},${Q1[1]} ${R1[0]},${R1[1]} ${P1[0]},${P1[1]}`}
              fill="rgba(124, 58, 237, 0.10)"
            />

            {/* Right angle box at Q */}
            <polyline
              points={`${Q1[0]},${Q1[1] - 32} ${Q1[0] + 32},${Q1[1] - 32} ${Q1[0] + 32},${Q1[1]}`}
              fill="none"
              stroke={THEME.ink}
              strokeWidth={3.2}
            />

            {/* Angle x arc at P */}
            <path
              d={`M ${P1[0] - 74},${P1[1]} A 74 74 0 0 1 ${P1[0] - 59.5},${P1[1] - 43.9} L ${P1[0]},${P1[1]} Z`}
              fill={focusY ? 'rgba(245, 158, 11, 0.16)' : 'rgba(245, 158, 11, 0.48)'}
              stroke={THEME.ang}
              strokeWidth={focusY ? 2 : 3.5}
            />
            <text x={P1[0] - 106} y={P1[1] - 16} fontSize={26} fontWeight={800} fill={THEME.angDark}>
              x
            </text>

            {/* Angle y arc at R */}
            <path
              d={`M ${R1[0]},${R1[1] + 74} A 74 74 0 0 0 ${R1[0] + 59.5},${R1[1] + 43.9} L ${R1[0]},${R1[1]} Z`}
              fill={focusY ? 'rgba(245, 158, 11, 0.48)' : 'rgba(245, 158, 11, 0.16)'}
              stroke={THEME.ang}
              strokeWidth={focusY ? 3.5 : 2}
            />
            <text x={R1[0] + 22} y={R1[1] + 94} fontSize={26} fontWeight={800} fill={THEME.angDark}>
              y
            </text>

            {/* Three sides */}
            <line x1={R1[0]} y1={R1[1]} x2={P1[0]} y2={P1[1]} stroke={THEME.hyp} strokeWidth={9} strokeLinecap="round" />
            <line x1={Q1[0]} y1={Q1[1]} x2={R1[0]} y2={R1[1]} stroke={qrColor} strokeWidth={9} strokeLinecap="round" />
            <line x1={Q1[0]} y1={Q1[1]} x2={P1[0]} y2={P1[1]} stroke={pqColor} strokeWidth={9} strokeLinecap="round" />

            {/* Vertex labels */}
            <text x={Q1[0] - 26} y={Q1[1] + 26} fontSize={26} fontWeight={800}>Q</text>
            <text x={R1[0] - 26} y={R1[1] - 12} fontSize={26} fontWeight={800}>R</text>
            <text x={P1[0] + 12} y={P1[1] + 22} fontSize={26} fontWeight={800}>P</text>

            {/* Dynamic Side Pills */}
            <g transform="translate(362, 345)">
              <rect x={-72} y={-19} width={144} height={38} rx={19} fill={THEME.hypSoft} stroke={THEME.hyp} strokeWidth={2.2} />
              <text x={0} y={6} textAnchor="middle" fontSize={18} fontWeight={800} fill={THEME.hyp}>
                Hyp = PR
              </text>
            </g>

            <g transform="translate(178, 380)">
              <rect x={-70} y={-19} width={140} height={38} rx={19} fill={focusY ? THEME.adjSoft : THEME.oppSoft} stroke={qrColor} strokeWidth={2.2} />
              <text x={0} y={6} textAnchor="middle" fontSize={18} fontWeight={800} fill={qrColor}>
                {focusY ? 'Adj = QR' : 'Opp = QR'}
              </text>
            </g>

            <g transform="translate(335, 594)">
              <rect x={-70} y={-19} width={140} height={38} rx={19} fill={focusY ? THEME.oppSoft : THEME.adjSoft} stroke={pqColor} strokeWidth={2.2} />
              <text x={0} y={6} textAnchor="middle" fontSize={18} fontWeight={800} fill={pqColor}>
                {focusY ? 'Opp = PQ' : 'Adj = PQ'}
              </text>
            </g>
          </svg>

          {/* Right Column: 6 Ratios for x and y */}
          <div
            style={{
              position: 'absolute',
              right: 68,
              top: 148,
              width: 585,
              height: 495,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Card 1: Angle x */}
            <div
              style={{
                backgroundColor: THEME.surface,
                border: `2.5px solid ${!focusY ? THEME.ang : THEME.border}`,
                borderRadius: 20,
                padding: '18px 24px',
                boxShadow: '0 12px 28px rgba(22, 27, 38, 0.06)',
                opacity: cardXOp,
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 800, color: THEME.angDark, marginBottom: 12 }}>
                From ∠x (at P): Opp = QR · Adj = PQ · Hyp = PR
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, fontFamily: THEME.fontMono, fontSize: 20, fontWeight: 800 }}>
                <div style={{ background: THEME.oppSoft, padding: '10px 12px', borderRadius: 12, textAlign: 'center' }}>
                  <span style={{ color: THEME.opp }}>sin x</span> = QR/PR
                </div>
                <div style={{ background: THEME.adjSoft, padding: '10px 12px', borderRadius: 12, textAlign: 'center' }}>
                  <span style={{ color: THEME.adj }}>cos x</span> = PQ/PR
                </div>
                <div style={{ background: THEME.violetSoft, padding: '10px 12px', borderRadius: 12, textAlign: 'center' }}>
                  <span style={{ color: THEME.violet }}>tan x</span> = QR/PQ
                </div>
              </div>
            </div>

            {/* Card 2: Angle y (swapped) */}
            <div
              style={{
                backgroundColor: THEME.surface,
                border: `2.5px solid ${focusY ? THEME.violet : THEME.border}`,
                borderRadius: 20,
                padding: '18px 24px',
                boxShadow: '0 12px 28px rgba(22, 27, 38, 0.06)',
                opacity: cardYOp,
                scale: `${0.94 + 0.06 * cardYOp}`,
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 800, color: THEME.violet, marginBottom: 12 }}>
                Swap to ∠y (at R): Opp = PQ · Adj = QR · Hyp = PR
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, fontFamily: THEME.fontMono, fontSize: 20, fontWeight: 800 }}>
                <div style={{ background: THEME.oppSoft, padding: '10px 12px', borderRadius: 12, textAlign: 'center' }}>
                  <span style={{ color: THEME.opp }}>sin y</span> = PQ/PR
                </div>
                <div style={{ background: THEME.adjSoft, padding: '10px 12px', borderRadius: 12, textAlign: 'center' }}>
                  <span style={{ color: THEME.adj }}>cos y</span> = QR/PR
                </div>
                <div style={{ background: THEME.violetSoft, padding: '10px 12px', borderRadius: 12, textAlign: 'center' }}>
                  <span style={{ color: THEME.violet }}>tan y</span> = PQ/QR
                </div>
              </div>
            </div>

            {/* Complementarity Callout */}
            <div
              style={{
                backgroundColor: THEME.violetSoft,
                border: `2px solid ${THEME.violet}`,
                borderRadius: 18,
                padding: '15px 18px',
                fontSize: 18,
                fontWeight: 800,
                color: THEME.violet,
                textAlign: 'center',
                whiteSpace: 'nowrap',
                opacity: compOp,
              }}
            >
              Notice: <span style={{ fontFamily: THEME.fontMono }}>sin x = cos y</span> ·{' '}
              <span style={{ fontFamily: THEME.fontMono }}>cos x = sin y</span> ·{' '}
              <span style={{ fontFamily: THEME.fontMono }}>tan x = 1/tan y</span>
            </div>
          </div>
        </>
      )}

      {/* BEAT 4B: Mind Test 5.1b Diagram 3 (Altitude QS) */}
      {isBeatB && (
        <div style={{ position: 'absolute', inset: 0, opacity: beatBOp }}>
          <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
            <rect
              x={68}
              y={148}
              width={535}
              height={495}
              rx={24}
              fill={THEME.surface}
              stroke={THEME.opp}
              strokeWidth={2}
            />

            {/* Left sub-triangle △PQS */}
            <polygon
              points={`${P2[0]},${P2[1]} ${S2[0]},${S2[1]} ${Q2[0]},${Q2[1]}`}
              fill={!focusTriRqs ? 'rgba(245, 158, 11, 0.20)' : 'rgba(148, 163, 184, 0.08)'}
            />

            {/* Right sub-triangle △RQS */}
            <polygon
              points={`${S2[0]},${S2[1]} ${R2[0]},${R2[1]} ${Q2[0]},${Q2[1]}`}
              fill={focusTriRqs ? 'rgba(124, 58, 237, 0.18)' : 'rgba(148, 163, 184, 0.08)'}
            />

            {/* Outer base PR */}
            <line x1={P2[0]} y1={P2[1]} x2={S2[0]} y2={S2[1]} stroke={!focusTriRqs ? THEME.adj : '#94A3B8'} strokeWidth={!focusTriRqs ? 8 : 4} strokeLinecap="round" />
            <line x1={S2[0]} y1={S2[1]} x2={R2[0]} y2={R2[1]} stroke={focusTriRqs ? THEME.adj : '#94A3B8'} strokeWidth={focusTriRqs ? 8 : 4} strokeLinecap="round" />

            {/* Hypotenuse PQ (for x) & QR (for y) */}
            <line x1={P2[0]} y1={P2[1]} x2={Q2[0]} y2={Q2[1]} stroke={!focusTriRqs ? THEME.hyp : '#94A3B8'} strokeWidth={!focusTriRqs ? 8 : 4} strokeLinecap="round" />
            <line x1={Q2[0]} y1={Q2[1]} x2={R2[0]} y2={R2[1]} stroke={focusTriRqs ? THEME.hyp : '#94A3B8'} strokeWidth={focusTriRqs ? 8 : 4} strokeLinecap="round" />

            {/* Altitude QS (Opposite for both!) */}
            <line x1={Q2[0]} y1={Q2[1]} x2={S2[0]} y2={S2[1]} stroke={THEME.opp} strokeWidth={8} strokeLinecap="round" />

            {/* Right angle marks at S (both sides) */}
            <polyline
              points={`${S2[0]},${S2[1] - 26} ${S2[0] + 26},${S2[1] - 26} ${S2[0] + 26},${S2[1]}`}
              fill="none"
              stroke={THEME.ink}
              strokeWidth={3}
            />
            <polyline
              points={`${S2[0] - 26},${S2[1]} ${S2[0] - 26},${S2[1] - 26} ${S2[0]},${S2[1] - 26}`}
              fill="none"
              stroke={THEME.ink}
              strokeWidth={2.2}
              strokeDasharray="4 3"
            />

            {/* Angle x at P and y at R */}
            <path
              d={`M ${P2[0] + 54},${P2[1]} A 54 54 0 0 0 ${P2[0] + 25.9},${P2[1] - 47.4} L ${P2[0]},${P2[1]} Z`}
              fill="rgba(245, 158, 11, 0.44)"
              stroke={THEME.ang}
              strokeWidth={3}
            />
            <text x={P2[0] + 62} y={P2[1] - 16} fontSize={24} fontWeight={800} fill={THEME.angDark}>
              x
            </text>

            <path
              d={`M ${R2[0] - 58},${R2[1]} A 58 58 0 0 1 ${R2[0] - 42.8},${R2[1] - 39.1} L ${R2[0]},${R2[1]} Z`}
              fill="rgba(245, 158, 11, 0.44)"
              stroke={THEME.ang}
              strokeWidth={3}
            />
            <text x={R2[0] - 84} y={R2[1] - 14} fontSize={24} fontWeight={800} fill={THEME.angDark}>
              y
            </text>

            {/* Vertex labels */}
            <text x={P2[0] - 24} y={P2[1] + 26} fontSize={25} fontWeight={800}>P</text>
            <text x={S2[0] - 8} y={S2[1] + 28} fontSize={25} fontWeight={800}>S</text>
            <text x={R2[0] + 10} y={R2[1] + 26} fontSize={25} fontWeight={800}>R</text>
            <text x={Q2[0] - 26} y={Q2[1] - 8} fontSize={25} fontWeight={800}>Q</text>

            {/* Caution Badge on Q */}
            <g transform={`translate(${Q2[0] + 150}, ${Q2[1] - 18}) scale(${warnPulse})`}>
              <rect x={-142} y={-20} width={284} height={40} rx={20} fill={THEME.oppSoft} stroke={THEME.opp} strokeWidth={2.5} />
              <text x={0} y={7} textAnchor="middle" fontSize={18} fontWeight={800} fill={THEME.opp}>
                ⚠️ ∠Q ≠ 90° (90° is at S!)
              </text>
            </g>

            {/* Highlighted active sub-triangle label */}
            <g transform="translate(335, 600)">
              <rect
                x={-175}
                y={-20}
                width={350}
                height={40}
                rx={20}
                fill={!focusTriRqs ? THEME.angSoft : THEME.violetSoft}
                stroke={!focusTriRqs ? THEME.ang : THEME.violet}
                strokeWidth={2.2}
              />
              <text
                x={0}
                y={6}
                textAnchor="middle"
                fontSize={18}
                fontWeight={800}
                fill={!focusTriRqs ? THEME.angDark : THEME.violet}
              >
                {!focusTriRqs
                  ? 'Active for x: △PQS (Hyp = PQ)'
                  : 'Active for y: △RQS (Hyp = QR)'}
              </text>
            </g>
          </svg>

          {/* Right Column: Two Right-Triangle Solutions */}
          <div
            style={{
              position: 'absolute',
              right: 68,
              top: 148,
              width: 585,
              height: 495,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Caution Tip */}
            <div
              style={{
                backgroundColor: THEME.oppSoft,
                border: `2.5px solid ${THEME.opp}`,
                borderRadius: 18,
                padding: '16px 22px',
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              <strong style={{ color: THEME.opp }}>Caution Check:</strong> Outer{' '}
              <span style={{ fontFamily: THEME.fontMono }}>△PQR</span> is NOT right-angled at Q! Always split at altitude{' '}
              <strong style={{ color: THEME.opp }}>QS</strong> where{' '}
              <span style={{ fontFamily: THEME.fontMono }}>∠S = 90°</span>.
            </div>

            {/* △PQS card for x */}
            <div
              style={{
                backgroundColor: THEME.surface,
                border: `2.5px solid ${!focusTriRqs ? THEME.ang : THEME.border}`,
                borderRadius: 20,
                padding: '18px 22px',
                opacity: cardPqs,
                scale: `${0.94 + 0.06 * cardPqs}`,
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 800, color: THEME.angDark, marginBottom: 10 }}>
                For ∠x → Use △PQS (Hyp = PQ, Opp = QS, Adj = PS)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, fontFamily: THEME.fontMono, fontSize: 19, fontWeight: 800 }}>
                <div style={{ background: THEME.oppSoft, padding: '10px 8px', borderRadius: 12, textAlign: 'center' }}>
                  sin x = QS/PQ
                </div>
                <div style={{ background: THEME.adjSoft, padding: '10px 8px', borderRadius: 12, textAlign: 'center' }}>
                  cos x = PS/PQ
                </div>
                <div style={{ background: THEME.violetSoft, padding: '10px 8px', borderRadius: 12, textAlign: 'center' }}>
                  tan x = QS/PS
                </div>
              </div>
            </div>

            {/* △RQS card for y */}
            <div
              style={{
                backgroundColor: THEME.surface,
                border: `2.5px solid ${focusTriRqs ? THEME.violet : THEME.border}`,
                borderRadius: 20,
                padding: '18px 22px',
                opacity: cardRqs,
                scale: `${0.94 + 0.06 * cardRqs}`,
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 800, color: THEME.violet, marginBottom: 10 }}>
                For ∠y → Use △RQS (Hyp = QR, Opp = QS, Adj = RS)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, fontFamily: THEME.fontMono, fontSize: 19, fontWeight: 800 }}>
                <div style={{ background: THEME.oppSoft, padding: '10px 8px', borderRadius: 12, textAlign: 'center' }}>
                  sin y = QS/QR
                </div>
                <div style={{ background: THEME.adjSoft, padding: '10px 8px', borderRadius: 12, textAlign: 'center' }}>
                  cos y = RS/QR
                </div>
                <div style={{ background: THEME.violetSoft, padding: '10px 8px', borderRadius: 12, textAlign: 'center' }}>
                  tan y = QS/RS
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
