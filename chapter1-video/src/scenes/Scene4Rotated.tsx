import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, popSpring, smooth } from '../theme';

export const Scene4Rotated: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = popSpring(frame, fps, 15);
  const card2 = popSpring(frame, fps, 55);
  const step1 = smooth(frame, 85, 115);
  const step2 = smooth(frame, 145, 175);
  const step3 = smooth(frame, 205, 235);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: THEME.fontSans,
        color: THEME.ink,
      }}
    >
      {/* Header */}
      <div style={{ position: 'absolute', left: 72, top: 42 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: THEME.violet, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Textbook Example 1 (p. 109)
        </div>
        <h2 style={{ fontSize: 46, fontWeight: 800, margin: '4px 0 0' }}>
          Tricky Rotated Triangles? Use the 3-Step Finder!
        </h2>
      </div>

      {/* Left Card: Upside-down △ABC */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 175,
          width: 540,
          height: 365,
          backgroundColor: THEME.surface,
          border: `2px solid ${THEME.border}`,
          borderRadius: 24,
          padding: 24,
          boxShadow: '0 14px 32px rgba(22,27,38,0.07)',
          scale: `${card1}`,
          opacity: card1,
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, marginBottom: 4 }}>
          (a) △ABC · Target: <span style={{ color: THEME.angDark }}>∠BAC</span>
        </div>
        <svg width={490} height={290} viewBox="0 0 490 290">
          <polygon points="145,40 405,40 145,235" fill="rgba(37,99,235,0.07)" />
          <polyline points="145,70 175,70 175,40" fill="none" stroke={THEME.ink} strokeWidth={3} />
          {/* Target angle at A */}
          <path d="M145,180 A55,55 0 0,1 190,202 L145,235 Z" fill="rgba(245,158,11,0.4)" stroke={THEME.ang} strokeWidth={3} />

          {/* Hypotenuse AC */}
          <line x1={405} y1={40} x2={145} y2={235} stroke={step1 > 0.3 ? THEME.hyp : THEME.ink} strokeWidth={8} strokeLinecap="round" />
          {/* Opposite BC */}
          <line x1={145} y1={40} x2={405} y2={40} stroke={step2 > 0.3 ? THEME.opp : THEME.ink} strokeWidth={8} strokeLinecap="round" />
          {/* Adjacent AB */}
          <line x1={145} y1={40} x2={145} y2={235} stroke={step3 > 0.3 ? THEME.adj : THEME.ink} strokeWidth={8} strokeLinecap="round" />

          <text x={118} y={42} fontSize={24} fontWeight={800}>B</text>
          <text x={416} y={42} fontSize={24} fontWeight={800}>C</text>
          <text x={122} y={258} fontSize={24} fontWeight={800}>A</text>

          <text x={275} y={28} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.opp} opacity={step2}>
            Opp = BC
          </text>
          <text x={315} y={168} fontSize={20} fontWeight={800} fill={THEME.hyp} opacity={step1}>
            Hyp = AC
          </text>
          <text x={22} y={145} fontSize={20} fontWeight={800} fill={THEME.adj} opacity={step3}>
            Adj = AB
          </text>
        </svg>
      </div>

      {/* Right Card: Tilted △KLM */}
      <div
        style={{
          position: 'absolute',
          right: 72,
          top: 175,
          width: 540,
          height: 365,
          backgroundColor: THEME.surface,
          border: `2px solid ${THEME.border}`,
          borderRadius: 24,
          padding: 24,
          boxShadow: '0 14px 32px rgba(22,27,38,0.07)',
          scale: `${card2}`,
          opacity: card2,
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, marginBottom: 4 }}>
          (b) △KLM · Target: <span style={{ color: THEME.angDark }}>∠LMK</span>
        </div>
        <svg width={490} height={290} viewBox="0 0 490 290">
          <polygon points="85,78 405,46 225,232" fill="rgba(240,78,69,0.07)" />
          <polyline points="205,212 226,191 246,210" fill="none" stroke={THEME.ink} strokeWidth={3} />
          {/* Target angle at M */}
          <path d="M352,51 A54,54 0 0,0 368,85 L405,46 Z" fill="rgba(245,158,11,0.4)" stroke={THEME.ang} strokeWidth={3} />

          {/* Hypotenuse KM */}
          <line x1={85} y1={78} x2={405} y2={46} stroke={step1 > 0.3 ? THEME.hyp : THEME.ink} strokeWidth={8} strokeLinecap="round" />
          {/* Opposite KL */}
          <line x1={85} y1={78} x2={225} y2={232} stroke={step2 > 0.3 ? THEME.opp : THEME.ink} strokeWidth={8} strokeLinecap="round" />
          {/* Adjacent LM */}
          <line x1={225} y1={232} x2={405} y2={46} stroke={step3 > 0.3 ? THEME.adj : THEME.ink} strokeWidth={8} strokeLinecap="round" />

          <text x={58} y={84} fontSize={24} fontWeight={800}>K</text>
          <text x={222} y={262} fontSize={24} fontWeight={800}>L</text>
          <text x={416} y={50} fontSize={24} fontWeight={800}>M</text>

          <text x={245} y={32} textAnchor="middle" fontSize={20} fontWeight={800} fill={THEME.hyp} opacity={step1}>
            Hyp = KM
          </text>
          <text x={68} y={184} fontSize={20} fontWeight={800} fill={THEME.opp} opacity={step2}>
            Opp = KL
          </text>
          <text x={335} y={168} fontSize={20} fontWeight={800} fill={THEME.adj} opacity={step3}>
            Adj = LM
          </text>
        </svg>
      </div>

      {/* Bottom 3-Step Checklist */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 52,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
        }}
      >
        <div style={{ background: THEME.hypSoft, border: `2px solid ${THEME.hyp}`, borderRadius: 16, padding: '14px 18px', opacity: step1, fontSize: 21, fontWeight: 800, color: THEME.hyp }}>
          ✓ 1. Opposite 90° → Hypotenuse
        </div>
        <div style={{ background: THEME.oppSoft, border: `2px solid ${THEME.opp}`, borderRadius: 16, padding: '14px 18px', opacity: step2, fontSize: 21, fontWeight: 800, color: THEME.opp }}>
          ✓ 2. Across from Angle → Opposite
        </div>
        <div style={{ background: THEME.adjSoft, border: `2px solid ${THEME.adj}`, borderRadius: 16, padding: '14px 18px', opacity: step3, fontSize: 21, fontWeight: 800, color: THEME.adj }}>
          ✓ 3. Next to Angle → Adjacent
        </div>
      </div>
    </AbsoluteFill>
  );
};
