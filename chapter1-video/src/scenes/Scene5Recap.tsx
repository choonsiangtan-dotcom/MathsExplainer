import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, popSpring, smooth } from '../theme';

export const Scene5Recap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = popSpring(frame, fps, 15);
  const c2 = popSpring(frame, fps, 38);
  const c3 = popSpring(frame, fps, 61);
  const cta = popSpring(frame, fps, 105);

  const cards = [
    {
      title: 'Hypotenuse',
      bm: 'Hipotenus',
      rule: 'Longest side, always directly opposite the 90° angle.',
      color: THEME.hyp,
      bg: THEME.hypSoft,
      prog: c1,
      icon: '📐',
    },
    {
      title: 'Opposite Side',
      bm: 'Sisi Bertentangan',
      rule: 'Directly across from your chosen acute angle θ.',
      color: THEME.opp,
      bg: THEME.oppSoft,
      prog: c2,
      icon: '🎯',
    },
    {
      title: 'Adjacent Side',
      bm: 'Sisi Bersebelahan',
      rule: 'Right next to your chosen acute angle θ (and 90°).',
      color: THEME.adj,
      bg: THEME.adjSoft,
      prog: c3,
      icon: '🧩',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #FAFAF7 0%, #F5F3FF 100%)',
        fontFamily: THEME.fontSans,
        color: THEME.ink,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 56,
          textAlign: 'center',
          opacity: smooth(frame, 0, 22),
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 800, color: THEME.violet, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Quick Chapter 1 Recap
        </div>
        <h2 style={{ fontSize: 50, fontWeight: 800, margin: '6px 0 0' }}>
          Three Sides. One Golden Rule.
        </h2>
      </div>

      {/* 3 Summary Cards */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          top: 195,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
        }}
      >
        {cards.map((c) => (
          <div
            key={c.title}
            style={{
              backgroundColor: THEME.surface,
              border: `3px solid ${c.color}`,
              borderRadius: 24,
              padding: 28,
              boxShadow: '0 16px 36px rgba(22,27,38,0.08)',
              scale: `${c.prog}`,
              opacity: c.prog,
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 10 }}>{c.icon}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: c.color }}>{c.title}</div>
            <div
              style={{
                display: 'inline-block',
                backgroundColor: c.bg,
                color: c.color,
                padding: '4px 12px',
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 700,
                fontStyle: 'italic',
                margin: '6px 0 16px',
              }}
            >
              BM: {c.bm}
            </div>
            <p style={{ fontSize: 23, lineHeight: 1.45, color: THEME.ink, fontWeight: 600, margin: 0 }}>
              {c.rule}
            </p>
          </div>
        ))}
      </div>

      {/* Closing CTA Banner */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 66,
          backgroundColor: THEME.ink,
          color: '#FFFFFF',
          borderRadius: 999,
          padding: '18px 34px',
          textAlign: 'center',
          fontSize: 23,
          fontWeight: 800,
          boxShadow: '0 14px 30px rgba(22,27,38,0.2)',
          scale: `${cta}`,
          opacity: cta,
        }}
      >
        🚀 Next: Try the Angle-Swap Motion Lab &amp; Chapter 2 Ratios below!
      </div>
    </AbsoluteFill>
  );
};
