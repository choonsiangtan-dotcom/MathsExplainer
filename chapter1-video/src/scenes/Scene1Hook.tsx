import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { THEME, popSpring, smooth } from '../theme';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = smooth(frame, 8, 28);
  const titleY = smooth(frame, 8, 28, 28, 0);

  const towerRise = popSpring(frame, fps, 18);
  const towerHeight = interpolate(towerRise, [0, 1], [0, 390]);

  const triProgress = smooth(frame, Math.round(2.4 * fps), Math.round(4.6 * fps));
  const labelsOp = smooth(frame, Math.round(4.5 * fps), Math.round(5.6 * fps));

  // Sightline coordinates matching the right tower spire
  const obsX = 560;
  const obsY = 605;
  const baseX = 955;
  const spireY = 200;

  const hypLen = Math.hypot(baseX - obsX, obsY - spireY);
  const hypDash = hypLen * (1 - triProgress);

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #EFF6FF 0%, #FAFAF7 55%, #FFFBEB 100%)',
        fontFamily: THEME.fontSans,
        color: THEME.ink,
        overflow: 'hidden',
      }}
    >
      {/* Subtle geometric background grid */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0, opacity: 0.45 }}>
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={720} stroke="#CBD5E1" strokeWidth={1} />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 80} x2={1280} y2={i * 80} stroke="#CBD5E1" strokeWidth={1} />
        ))}
      </svg>

      {/* Left Column: Kinetic Title & Story Hook */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 72,
          width: 475,
          opacity: titleOp,
          translate: `0px ${titleY}px`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: THEME.violetSoft,
            color: THEME.violet,
            border: `2px solid ${THEME.violet}`,
            borderRadius: 999,
            padding: '7px 18px',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.04em',
            marginBottom: 18,
          }}
        >
          FORM 3 · CHAPTER 5.1
        </div>

        <h1
          style={{
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.12,
            margin: '0 0 18px',
            letterSpacing: '-0.02em',
          }}
        >
          How Do You Measure a{' '}
          <span style={{ color: THEME.opp }}>Skyscraper</span> Without Climbing It?
        </h1>

        <p
          style={{
            fontSize: 25,
            lineHeight: 1.4,
            color: THEME.muted,
            margin: '0 0 22px',
            fontWeight: 600,
          }}
        >
          You connect your distance and line of sight into a{' '}
          <strong style={{ color: THEME.ink }}>right-angled triangle</strong>.
        </p>

        {/* Color Code Legend Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, opacity: labelsOp }}>
          <span style={{ background: THEME.oppSoft, color: THEME.opp, border: `2px solid ${THEME.opp}`, borderRadius: 999, padding: '6px 14px', fontSize: 18, fontWeight: 800 }}>
            ● Opposite
          </span>
          <span style={{ background: THEME.adjSoft, color: THEME.adj, border: `2px solid ${THEME.adj}`, borderRadius: 999, padding: '6px 14px', fontSize: 18, fontWeight: 800 }}>
            ● Adjacent
          </span>
          <span style={{ background: THEME.hypSoft, color: THEME.hyp, border: `2px solid ${THEME.hyp}`, borderRadius: 999, padding: '6px 14px', fontSize: 18, fontWeight: 800 }}>
            ● Hypotenuse
          </span>
        </div>
      </div>

      {/* Right Scene: Stylized Petronas Twin Towers + Live Overlay Triangle */}
      <svg width={1280} height={720} style={{ position: 'absolute', inset: 0 }}>
        {/* Ground */}
        <rect x={510} y={605} width={710} height={14} rx={7} fill="#94A3B8" />

        {/* Twin Towers rising */}
        <g transform={`translate(0, ${Math.max(0, 390 - towerHeight)})`} opacity={towerRise}>
          {/* Left Tower */}
          <rect x={855} y={285} width={64} height={320} rx={6} fill="#CBD5E1" stroke="#64748B" strokeWidth={2.5} />
          <polygon points="867,285 907,285 887,205" fill="#94A3B8" />
          <line x1={887} y1={205} x2={887} y2={175} stroke="#475569" strokeWidth={4} />

          {/* Right Tower (target) */}
          <rect x={955} y={285} width={64} height={320} rx={6} fill="#CBD5E1" stroke="#64748B" strokeWidth={2.5} />
          <polygon points="967,285 1007,285 987,205" fill="#94A3B8" />
          <line x1={987} y1={205} x2={987} y2={175} stroke="#475569" strokeWidth={4} />

          {/* Skybridge */}
          <rect x={915} y={420} width={44} height={22} rx={4} fill="#64748B" />
        </g>

        {/* Observer icon */}
        <g opacity={towerRise}>
          <circle cx={obsX} cy={obsY - 30} r={12} fill={THEME.ang} stroke={THEME.ink} strokeWidth={2.5} />
          <line x1={obsX} y1={obsY - 18} x2={obsX} y2={obsY} stroke={THEME.ink} strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* Overlay Right Triangle */}
        <polygon
          points={`${obsX},${obsY} ${baseX},${obsY} ${baseX},${spireY}`}
          fill="rgba(245, 158, 11, 0.14)"
          opacity={triProgress}
        />

        {/* Adjacent: Ground distance s */}
        <line
          x1={obsX}
          y1={obsY}
          x2={obsX + (baseX - obsX) * triProgress}
          y2={obsY}
          stroke={THEME.adj}
          strokeWidth={7}
          strokeLinecap="round"
        />

        {/* Opposite: Height t */}
        <line
          x1={baseX}
          y1={obsY}
          x2={baseX}
          y2={obsY - (obsY - spireY) * triProgress}
          stroke={THEME.opp}
          strokeWidth={7}
          strokeLinecap="round"
        />

        {/* Hypotenuse: Sightline */}
        <line
          x1={obsX}
          y1={obsY}
          x2={baseX}
          y2={spireY}
          stroke={THEME.hyp}
          strokeWidth={6}
          strokeDasharray={`${hypLen}`}
          strokeDashoffset={hypDash}
          strokeLinecap="round"
        />

        {/* Right angle box */}
        <polyline
          points={`${baseX - 22},${obsY} ${baseX - 22},${obsY - 22} ${baseX},${obsY - 22}`}
          fill="none"
          stroke={THEME.ink}
          strokeWidth={3}
          opacity={labelsOp}
        />

        {/* Angle of elevation arc */}
        <path
          d={`M ${obsX + 75},${obsY} A 75 75 0 0 0 ${obsX + 52},${obsY - 53} L ${obsX},${obsY} Z`}
          fill="rgba(245,158,11,0.38)"
          stroke={THEME.ang}
          strokeWidth={3}
          opacity={labelsOp}
        />

        {/* Labels */}
        <g opacity={labelsOp}>
          <rect x={685} y={624} width={155} height={38} rx={19} fill={THEME.adjSoft} stroke={THEME.adj} strokeWidth={2.5} />
          <text x={762} y={649} textAnchor="middle" fontSize={21} fontWeight={800} fill={THEME.adj}>
            Distance, s
          </text>

          <rect x={1025} y={385} width={145} height={38} rx={19} fill={THEME.oppSoft} stroke={THEME.opp} strokeWidth={2.5} />
          <text x={1097} y={410} textAnchor="middle" fontSize={21} fontWeight={800} fill={THEME.opp}>
            Height, t
          </text>

          <rect x={575} y={338} width={170} height={38} rx={19} fill={THEME.hypSoft} stroke={THEME.hyp} strokeWidth={2.5} />
          <text x={660} y={363} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.hyp}>
            Line of Sight
          </text>

          <text x={664} y={584} fontSize={22} fontWeight={800} fill={THEME.angDark}>
            Angle θ
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
