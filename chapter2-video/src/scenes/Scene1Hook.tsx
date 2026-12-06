import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, clamp, popSpring, smooth } from '../theme';

const SCALES = [
  { k: 1, opp: 3, adj: 4, hyp: 5 },
  { k: 2, opp: 6, adj: 8, hyp: 10 },
  { k: 3, opp: 9, adj: 12, hyp: 15 },
  { k: 4, opp: 12, adj: 16, hyp: 20 },
] as const;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillOp = smooth(frame, 4, 20);
  const pillY = smooth(frame, 4, 20, -16, 0);
  const titleOp = smooth(frame, 12, 32);
  const titleY = smooth(frame, 12, 32, 24, 0);

  // Smoothly expand scale k: 1 -> 2 -> 3 -> 4 across the scene
  // Hold briefly at each step so viewer can read 3-4-5, 6-8-10, 9-12-15, 12-16-20
  const k = interpolate(
    frame,
    [0, 65, 110, 175, 220, 285, 330, 420],
    [1, 1, 2, 2, 3, 3, 4, 4],
    clamp,
  );

  const oppVal = Math.round(3 * k * 10) / 10;
  const adjVal = Math.round(4 * k * 10) / 10;
  const hypVal = Math.round(5 * k * 10) / 10;
  const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

  // Triangle anchor P and unit scale (16 units wide x 12 units tall max)
  const Px = 595;
  const Py = 555;
  const unit = 31; // 16*31 = 496px wide -> Qx_max=1091; 12*31 = 372px tall -> Ry_min=183

  const Qx = Px + 4 * k * unit;
  const Ry = Py - 3 * k * unit;

  const badgePop = popSpring(frame, fps, 36);
  const ratioReveal = smooth(frame, 45, 75);
  const lockPop = popSpring(frame, fps, 140);

  // Active step index (1..4) for highlighting scale chips
  const activeStep = k < 1.5 ? 1 : k < 2.5 ? 2 : k < 3.5 ? 3 : 4;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(155deg, #EFF6FF 0%, #FAFAF7 54%, #FFFBEB 100%)',
        fontFamily: THEME.fontSans,
        color: THEME.ink,
        overflow: 'hidden',
      }}
    >
      {/* Blueprint Grid Background */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
        {Array.from({ length: 33 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * 40}
            y1={0}
            x2={i * 40}
            y2={720}
            stroke={i % 4 === 0 ? '#CBD5E1' : '#E2E8F0'}
            strokeWidth={i % 4 === 0 ? 1.4 : 0.8}
          />
        ))}
        {Array.from({ length: 19 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            y1={i * 40}
            x2={1280}
            y2={i * 40}
            stroke={i % 4 === 0 ? '#CBD5E1' : '#E2E8F0'}
            strokeWidth={i % 4 === 0 ? 1.4 : 0.8}
          />
        ))}
      </svg>

      {/* Top Title Pill */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          top: 40,
          opacity: pillOp,
          translate: `0px ${pillY}px`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: THEME.violetSoft,
            color: THEME.violet,
            border: `2px solid ${THEME.violet}`,
            borderRadius: 999,
            padding: '8px 22px',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.01em',
            whiteSpace: 'nowrap',
            boxShadow: '0 8px 20px rgba(124, 58, 237, 0.12)',
          }}
        >
          <span>Chapter 2: Sine, Cosine &amp; Tangent — Why Size Doesn&apos;t Matter</span>
        </div>
      </div>

      {/* Left Column: Kinetic Hook & Live Constant Ratio Readout */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          top: 112,
          width: 490,
          opacity: titleOp,
          translate: `0px ${titleY}px`,
        }}
      >
        <h1
          style={{
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.14,
            margin: '0 0 16px',
            letterSpacing: '-0.02em',
          }}
        >
          Bigger Triangle,{' '}
          <span style={{ color: THEME.hyp }}>Same Ratios?</span>
        </h1>

        <p
          style={{
            fontSize: 23,
            lineHeight: 1.42,
            color: THEME.muted,
            margin: '0 0 22px',
            fontWeight: 600,
          }}
        >
          Stretch a <strong style={{ color: THEME.ink }}>3-4-5</strong> triangle 2×, 3×, even 4× larger while keeping{' '}
          <strong style={{ color: THEME.angDark }}>angle P</strong> locked.
        </p>

        {/* Scale Factor Pills */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 22, opacity: badgePop }}>
          {SCALES.map((s) => {
            const isActive = activeStep === s.k;
            return (
              <div
                key={s.k}
                style={{
                  backgroundColor: isActive ? THEME.ink : THEME.surface,
                  color: isActive ? '#FFFFFF' : THEME.muted,
                  border: `2px solid ${isActive ? THEME.ink : THEME.border}`,
                  borderRadius: 14,
                  padding: '8px 14px',
                  fontSize: 17,
                  fontWeight: 800,
                  fontFamily: THEME.fontMono,
                  whiteSpace: 'nowrap',
                  boxShadow: isActive ? '0 8px 18px rgba(22, 27, 38, 0.16)' : 'none',
                }}
              >
                {s.k}× ({s.opp}-{s.adj}-{s.hyp})
              </div>
            );
          })}
        </div>

        {/* Locked Ratios Card */}
        <div
          style={{
            backgroundColor: THEME.surface,
            border: `2.5px solid ${THEME.border}`,
            borderRadius: 22,
            padding: '20px 24px',
            boxShadow: '0 16px 36px rgba(22, 27, 38, 0.08)',
            opacity: ratioReveal,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 800, color: THEME.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Live Side Ratios (∠P Fixed)
            </span>
            <span
              style={{
                backgroundColor: THEME.angSoft,
                color: THEME.angDark,
                border: `1.5px solid ${THEME.ang}`,
                borderRadius: 999,
                padding: '4px 12px',
                fontSize: 16,
                fontWeight: 800,
                scale: `${0.85 + 0.15 * lockPop}`,
              }}
            >
              🔒 CONSTANT!
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontFamily: THEME.fontMono, fontSize: 20, fontWeight: 700 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: THEME.oppSoft, padding: '9px 14px', borderRadius: 12 }}>
              <span>
                <span style={{ color: THEME.opp }}>Opp</span> / <span style={{ color: THEME.hyp }}>Hyp</span>
              </span>
              <span>
                {fmt(oppVal)} / {fmt(hypVal)} = <strong style={{ color: THEME.ink }}>0.60</strong>
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: THEME.adjSoft, padding: '9px 14px', borderRadius: 12 }}>
              <span>
                <span style={{ color: THEME.adj }}>Adj</span> / <span style={{ color: THEME.hyp }}>Hyp</span>
              </span>
              <span>
                {fmt(adjVal)} / {fmt(hypVal)} = <strong style={{ color: THEME.ink }}>0.80</strong>
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: THEME.violetSoft, padding: '9px 14px', borderRadius: 12 }}>
              <span>
                <span style={{ color: THEME.opp }}>Opp</span> / <span style={{ color: THEME.adj }}>Adj</span>
              </span>
              <span>
                {fmt(oppVal)} / {fmt(adjVal)} = <strong style={{ color: THEME.ink }}>0.75</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Canvas: Expanding Nested 3-4-5 -> 12-16-20 Right Triangle */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
        {/* Faint ghost outlines for all 4 scales */}
        {SCALES.map((s) => {
          const gQx = Px + 4 * s.k * unit;
          const gRy = Py - 3 * s.k * unit;
          return (
            <g key={s.k} opacity={k >= s.k - 0.1 ? 0.38 : 0.14}>
              <polygon
                points={`${Px},${Py} ${gQx},${Py} ${gQx},${gRy}`}
                fill="none"
                stroke="#64748B"
                strokeWidth={2}
                strokeDasharray="6 6"
              />
              <circle cx={gQx} cy={gRy} r={4.5} fill="#64748B" />
            </g>
          );
        })}

        {/* Active expanding triangle */}
        <polygon
          points={`${Px},${Py} ${Qx},${Py} ${Qx},${Ry}`}
          fill="rgba(37, 99, 235, 0.10)"
        />

        {/* Adjacent base */}
        <line
          x1={Px}
          y1={Py}
          x2={Qx}
          y2={Py}
          stroke={THEME.adj}
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* Opposite vertical */}
        <line
          x1={Qx}
          y1={Py}
          x2={Qx}
          y2={Ry}
          stroke={THEME.opp}
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* Hypotenuse */}
        <line
          x1={Px}
          y1={Py}
          x2={Qx}
          y2={Ry}
          stroke={THEME.hyp}
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* Right angle box at Q */}
        <polyline
          points={`${Qx - 22},${Py} ${Qx - 22},${Py - 22} ${Qx},${Py - 22}`}
          fill="none"
          stroke={THEME.ink}
          strokeWidth={3}
        />

        {/* Locked acute angle P arc */}
        <path
          d={`M ${Px + 74},${Py} A 74 74 0 0 0 ${Px + 59.2},${Py - 44.4} L ${Px},${Py} Z`}
          fill="rgba(245, 158, 11, 0.42)"
          stroke={THEME.ang}
          strokeWidth={3.5}
        />

        {/* Vertex P */}
        <circle cx={Px} cy={Py} r={7} fill={THEME.angDark} />
        <text x={Px - 24} y={Py + 28} fontSize={28} fontWeight={800} fill={THEME.ink}>
          P
        </text>

        {/* Locked angle P pill */}
        <g transform={`translate(${Px + 108}, ${Py - 24})`}>
          <rect x={-52} y={-17} width={128} height={32} rx={16} fill={THEME.angSoft} stroke={THEME.ang} strokeWidth={2} />
          <text x={12} y={5} textAnchor="middle" fontSize={17} fontWeight={800} fill={THEME.angDark}>
            ∠P = 36.9°
          </text>
        </g>

        {/* Dynamic Side Pills */}
        {/* Adjacent label below base */}
        <g transform={`translate(${(Px + Qx) / 2}, ${Py + 42})`}>
          <rect x={-72} y={-20} width={144} height={40} rx={20} fill={THEME.adjSoft} stroke={THEME.adj} strokeWidth={2.5} />
          <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.adj}>
            Adj = {fmt(adjVal)}
          </text>
        </g>

        {/* Opposite label right of vertical */}
        <g transform={`translate(${Qx + 68}, ${(Py + Ry) / 2})`}>
          <rect x={-62} y={-20} width={124} height={40} rx={20} fill={THEME.oppSoft} stroke={THEME.opp} strokeWidth={2.5} />
          <text x={0} y={7} textAnchor="middle" fontSize={19} fontWeight={800} fill={THEME.opp}>
            Opp = {fmt(oppVal)}
          </text>
        </g>

        {/* Hypotenuse label above slant */}
        <g transform={`translate(${(Px + Qx) / 2 - 44}, ${(Py + Ry) / 2 - 34})`}>
          <rect x={-74} y={-20} width={148} height={40} rx={20} fill={THEME.hypSoft} stroke={THEME.hyp} strokeWidth={2.5} />
          <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.hyp}>
            Hyp = {fmt(hypVal)}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
