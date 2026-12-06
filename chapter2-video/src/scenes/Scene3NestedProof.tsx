import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, popSpring, smooth } from '../theme';

type Scene3NestedProofProps = {
  readonly cueFrame?: number;
};

const CUTS = [
  { k: 1, qLbl: 'Q₁', rLbl: 'R₁', opp: 3, adj: 4, hyp: 5 },
  { k: 2, qLbl: 'Q₂', rLbl: 'R₂', opp: 6, adj: 8, hyp: 10 },
  { k: 3, qLbl: 'Q₃', rLbl: 'R₃', opp: 9, adj: 12, hyp: 15 },
  { k: 4, qLbl: 'Q', rLbl: 'R', opp: 12, adj: 16, hyp: 20 },
] as const;

export const Scene3NestedProof: React.FC<Scene3NestedProofProps> = ({ cueFrame = 360 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOp = smooth(frame, 0, 20);
  const gridOp = smooth(frame, 8, 32);
  const isBeatB = frame >= cueFrame;
  const beatBFade = smooth(frame, cueFrame, cueFrame + 24);
  const beatAFade = smooth(frame, cueFrame - 12, cueFrame + 8, 1, 0);

  // Nested triangle P=(102, 560), 16 units wide x 12 units tall, unit = 28px
  // Qx_max = 102 + 16*28 = 550, Ry_min = 560 - 12*28 = 224
  const Px = 102;
  const Py = 560;
  const u = 28;
  const Qx = Px + 16 * u;
  const Ry = Py - 12 * u;

  // Reveal cuts sequentially in Beat 3a
  const cutReveals = [
    smooth(frame, 42, 72),
    smooth(frame, 86, 116),
    smooth(frame, 130, 160),
    smooth(frame, 174, 204),
  ];
  const pythPop = popSpring(frame, fps, 225);

  // Beat 3b row reveals (sin row, cos row, tan row, conclusion badge)
  const rowSin = popSpring(frame, fps, cueFrame + 18);
  const rowCos = popSpring(frame, fps, cueFrame + 95);
  const rowTan = popSpring(frame, fps, cueFrame + 175);
  const conclPop = popSpring(frame, fps, cueFrame + 255);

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
            color: THEME.violet,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Brainstorming 1 (p. 110) · Nested Triangles Proof
        </div>
        <h2 style={{ fontSize: 42, fontWeight: 800, margin: '4px 0 0', letterSpacing: '-0.02em' }}>
          {isBeatB ? (
            <>
              Compare the Ratios:{' '}
              <span style={{ color: THEME.adj }}>Every Row Simplifies!</span>
            </>
          ) : (
            <>
              Four Parallel Cuts Inside{' '}
              <span style={{ color: THEME.hyp }}>△PQR (16 × 12)</span>
            </>
          )}
        </h2>
      </div>

      {/* Left Card: 16x12 Square Grid & Nested Cuts */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
        <rect
          x={68}
          y={148}
          width={530}
          height={495}
          rx={24}
          fill={THEME.surface}
          stroke={THEME.border}
          strokeWidth={2}
        />

        {/* 16 x 12 Unit Square Grid */}
        <g opacity={gridOp}>
          {Array.from({ length: 17 }).map((_, i) => (
            <line
              key={`gx${i}`}
              x1={Px + i * u}
              y1={Ry}
              x2={Px + i * u}
              y2={Py}
              stroke={i % 4 === 0 ? '#CBD5E1' : '#EDF2F7'}
              strokeWidth={i % 4 === 0 ? 1.4 : 1}
            />
          ))}
          {Array.from({ length: 13 }).map((_, j) => (
            <line
              key={`gy${j}`}
              x1={Px}
              y1={Py - j * u}
              x2={Qx}
              y2={Py - j * u}
              stroke={j % 3 === 0 ? '#CBD5E1' : '#EDF2F7'}
              strokeWidth={j % 3 === 0 ? 1.4 : 1}
            />
          ))}
        </g>

        {/* Outer △PQR fill */}
        <polygon
          points={`${Px},${Py} ${Qx},${Py} ${Qx},${Ry}`}
          fill="rgba(37, 99, 235, 0.06)"
          opacity={gridOp}
        />

        {/* Adjacent base PQ & Hypotenuse PR */}
        <line x1={Px} y1={Py} x2={Qx} y2={Py} stroke={THEME.adj} strokeWidth={6} strokeLinecap="round" opacity={gridOp} />
        <line x1={Px} y1={Py} x2={Qx} y2={Ry} stroke={THEME.hyp} strokeWidth={6} strokeLinecap="round" opacity={gridOp} />

        {/* Fixed angle P arc */}
        <path
          d={`M ${Px + 58},${Py} A 58 58 0 0 0 ${Px + 46.4},${Py - 34.8} L ${Px},${Py} Z`}
          fill="rgba(245, 158, 11, 0.42)"
          stroke={THEME.ang}
          strokeWidth={2.5}
          opacity={gridOp}
        />
        <text x={Px - 20} y={Py + 24} fontSize={22} fontWeight={800} fill={THEME.ink}>
          P
        </text>

        {/* Four Parallel Vertical Cuts */}
        {CUTS.map((c, idx) => {
          const op = cutReveals[idx];
          const cx = Px + c.adj * u;
          const cy = Py - c.opp * u;
          return (
            <g key={c.k} opacity={op}>
              <line
                x1={cx}
                y1={Py}
                x2={cx}
                y2={cy}
                stroke={THEME.opp}
                strokeWidth={c.k === 4 ? 6 : 4.5}
                strokeDasharray={c.k === 4 ? undefined : '7 5'}
                strokeLinecap="round"
              />
              {/* 90 deg mark at Q_k */}
              <polyline
                points={`${cx - 12},${Py} ${cx - 12},${Py - 12} ${cx},${Py - 12}`}
                fill="none"
                stroke={THEME.ink}
                strokeWidth={2}
              />
              <circle cx={cx} cy={cy} r={5} fill={THEME.opp} />
              <text x={cx} y={Py + 26} textAnchor="middle" fontSize={19} fontWeight={800} fill={THEME.ink}>
                {c.qLbl}
              </text>
              <text
                x={c.k === 4 ? cx + 10 : cx - 14}
                y={c.k === 4 ? cy - 6 : cy - 12}
                textAnchor={c.k === 4 ? 'start' : 'end'}
                fontSize={19}
                fontWeight={800}
                fill={THEME.opp}
              >
                {c.rLbl}
              </text>
              {/* Hypotenuse label placed at interval midpoint above PR so it never collides with R1..R3 */}
              <g
                transform={`translate(${Px + (c.adj - 2) * u - 32}, ${Py - (c.opp - 1.5) * u - 20})`}
              >
                <rect
                  x={-34}
                  y={-12}
                  width={68}
                  height={24}
                  rx={12}
                  fill={THEME.hypSoft}
                  stroke={THEME.hyp}
                  strokeWidth={1.5}
                />
                <text
                  x={0}
                  y={5}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={800}
                  fill={THEME.hyp}
                >
                  PR{c.k < 4 ? ['₁', '₂', '₃'][idx] : ''}={c.hyp}
                </text>
              </g>
            </g>
          );
        })}

        {/* Legend bottom inside left card */}
        <g transform="translate(88, 616)">
          <rect x={0} y={-14} width={140} height={28} rx={14} fill={THEME.oppSoft} stroke={THEME.opp} strokeWidth={1.5} />
          <text x={70} y={5} textAnchor="middle" fontSize={14} fontWeight={800} fill={THEME.opp}>
            Cuts: 3, 6, 9, 12
          </text>
          <rect x={152} y={-14} width={160} height={28} rx={14} fill={THEME.adjSoft} stroke={THEME.adj} strokeWidth={1.5} />
          <text x={232} y={5} textAnchor="middle" fontSize={14} fontWeight={800} fill={THEME.adj}>
            Base: 4, 8, 12, 16
          </text>
          <rect x={324} y={-14} width={166} height={28} rx={14} fill={THEME.hypSoft} stroke={THEME.hyp} strokeWidth={1.5} />
          <text x={407} y={5} textAnchor="middle" fontSize={14} fontWeight={800} fill={THEME.hyp}>
            Hyp: 5, 10, 15, 20
          </text>
        </g>
      </svg>

      {/* Right Panel Beat 3a: Pythagoras Lengths Breakdown */}
      {!isBeatB && (
        <div
          style={{
            position: 'absolute',
            right: 68,
            top: 148,
            width: 590,
            height: 495,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: beatAFade,
          }}
        >
          <div
            style={{
              backgroundColor: THEME.surface,
              border: `2px solid ${THEME.border}`,
              borderRadius: 22,
              padding: '22px 26px',
              boxShadow: '0 14px 32px rgba(22, 27, 38, 0.06)',
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: THEME.hyp, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 }}>
              By Pythagoras&apos; Theorem: Hyp = √(Adj² + Opp²)
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {CUTS.map((c, idx) => (
                <div
                  key={c.k}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#FAFAF7',
                    border: `2px solid ${THEME.border}`,
                    borderRadius: 14,
                    padding: '12px 18px',
                    opacity: cutReveals[idx],
                    fontFamily: THEME.fontMono,
                    fontSize: 19,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: THEME.ink }}>△P{c.qLbl}{c.rLbl}</span>
                  <span>
                    <span style={{ color: THEME.adj }}>Adj={c.adj}</span> ·{' '}
                    <span style={{ color: THEME.opp }}>Opp={c.opp}</span>
                  </span>
                  <span
                    style={{
                      backgroundColor: THEME.hypSoft,
                      color: THEME.hyp,
                      padding: '4px 12px',
                      borderRadius: 10,
                      fontWeight: 800,
                    }}
                  >
                    PR{c.k < 4 ? ['₁', '₂', '₃'][idx] : ''} = {c.hyp}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              backgroundColor: THEME.angSoft,
              border: `2px solid ${THEME.ang}`,
              borderRadius: 18,
              padding: '18px 24px',
              fontSize: 21,
              fontWeight: 700,
              opacity: pythPop,
              scale: `${0.92 + 0.08 * pythPop}`,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 800, color: THEME.angDark, textTransform: 'uppercase', marginBottom: 4 }}>
              ⚡ What happens when we divide the sides?
            </div>
            All 4 triangles share the exact same acute angle <strong style={{ color: THEME.angDark }}>∠P</strong>!
          </div>
        </div>
      )}

      {/* Right Panel Beat 3b: Constant Ratio Table */}
      {isBeatB && (
        <div
          style={{
            position: 'absolute',
            right: 68,
            top: 148,
            width: 590,
            height: 495,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: beatBFade,
          }}
        >
          <div
            style={{
              backgroundColor: THEME.surface,
              border: `2.5px solid ${THEME.border}`,
              borderRadius: 22,
              padding: '20px 22px',
              boxShadow: '0 14px 32px rgba(22, 27, 38, 0.07)',
            }}
          >
            {/* Table Header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '105px repeat(4, 1fr) 128px',
                gap: 6,
                paddingBottom: 12,
                borderBottom: `2px solid ${THEME.border}`,
                fontSize: 15,
                fontWeight: 800,
                color: THEME.muted,
                textAlign: 'center',
              }}
            >
              <div style={{ textAlign: 'left' }}>Ratio</div>
              <div>△PQ₁R₁</div>
              <div>△PQ₂R₂</div>
              <div>△PQ₃R₃</div>
              <div>△PQR</div>
              <div style={{ color: THEME.violet }}>Value</div>
            </div>

            {/* Row 1: sin */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '105px repeat(4, 1fr) 128px',
                gap: 6,
                alignItems: 'center',
                marginTop: 14,
                padding: '14px 10px',
                borderRadius: 14,
                backgroundColor: THEME.oppSoft,
                border: `2px solid ${THEME.opp}`,
                fontFamily: THEME.fontMono,
                fontSize: 17,
                fontWeight: 800,
                textAlign: 'center',
                opacity: rowSin,
                scale: `${0.95 + 0.05 * rowSin}`,
              }}
            >
              <div style={{ textAlign: 'left', fontFamily: THEME.fontSans, color: THEME.opp }}>
                sin ∠P<br />
                <span style={{ fontSize: 13, color: THEME.muted }}>Opp/Hyp</span>
              </div>
              <div>3/5</div>
              <div>6/10</div>
              <div>9/15</div>
              <div>12/20</div>
              <div style={{ color: THEME.opp, fontSize: 18, whiteSpace: 'nowrap' }}>3/5 = 0.6</div>
            </div>

            {/* Row 2: cos */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '105px repeat(4, 1fr) 128px',
                gap: 6,
                alignItems: 'center',
                marginTop: 14,
                padding: '14px 10px',
                borderRadius: 14,
                backgroundColor: THEME.adjSoft,
                border: `2px solid ${THEME.adj}`,
                fontFamily: THEME.fontMono,
                fontSize: 17,
                fontWeight: 800,
                textAlign: 'center',
                opacity: rowCos,
                scale: `${0.95 + 0.05 * rowCos}`,
              }}
            >
              <div style={{ textAlign: 'left', fontFamily: THEME.fontSans, color: THEME.adj }}>
                cos ∠P<br />
                <span style={{ fontSize: 13, color: THEME.muted }}>Adj/Hyp</span>
              </div>
              <div>4/5</div>
              <div>8/10</div>
              <div>12/15</div>
              <div>16/20</div>
              <div style={{ color: THEME.adj, fontSize: 18, whiteSpace: 'nowrap' }}>4/5 = 0.8</div>
            </div>

            {/* Row 3: tan */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '105px repeat(4, 1fr) 128px',
                gap: 6,
                alignItems: 'center',
                marginTop: 14,
                padding: '14px 10px',
                borderRadius: 14,
                backgroundColor: THEME.violetSoft,
                border: `2px solid ${THEME.violet}`,
                fontFamily: THEME.fontMono,
                fontSize: 17,
                fontWeight: 800,
                textAlign: 'center',
                opacity: rowTan,
                scale: `${0.95 + 0.05 * rowTan}`,
              }}
            >
              <div style={{ textAlign: 'left', fontFamily: THEME.fontSans, color: THEME.violet }}>
                tan ∠P<br />
                <span style={{ fontSize: 13, color: THEME.muted }}>Opp/Adj</span>
              </div>
              <div>3/4</div>
              <div>6/8</div>
              <div>9/12</div>
              <div>12/16</div>
              <div style={{ color: THEME.violet, fontSize: 18, whiteSpace: 'nowrap' }}>3/4 = 0.75</div>
            </div>
          </div>

          {/* Conclusion Banner */}
          <div
            style={{
              backgroundColor: THEME.ink,
              color: '#FFFFFF',
              borderRadius: 18,
              padding: '16px 20px',
              fontSize: 20,
              fontWeight: 800,
              textAlign: 'center',
              whiteSpace: 'nowrap',
              boxShadow: '0 14px 30px rgba(22, 27, 38, 0.2)',
              opacity: conclPop,
              scale: `${0.92 + 0.08 * conclPop}`,
            }}
          >
            🔒 Fixed Acute Angle ⇒ <span style={{ color: THEME.ang }}>Constant Trigonometric Ratios!</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
