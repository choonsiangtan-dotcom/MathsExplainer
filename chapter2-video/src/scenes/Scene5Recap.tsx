import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, popSpring, smooth } from '../theme';

const WORD_BANK = [
  { en: 'Sine', bm: 'Sinus', accent: THEME.opp, soft: THEME.oppSoft },
  { en: 'Cosine', bm: 'Kosinus', accent: THEME.adj, soft: THEME.adjSoft },
  { en: 'Tangent', bm: 'Tangen', accent: THEME.violet, soft: THEME.violetSoft },
  { en: 'Opposite', bm: 'Sisi Bertentangan', accent: THEME.opp, soft: THEME.oppSoft },
  { en: 'Adjacent', bm: 'Sisi Bersebelahan', accent: THEME.adj, soft: THEME.adjSoft },
  { en: 'Hypotenuse', bm: 'Hipotenus', accent: THEME.hyp, soft: THEME.hypSoft },
] as const;

export const Scene5Recap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOp = smooth(frame, 0, 22);
  const formulaPop = popSpring(frame, fps, 145);
  const ctaPop = popSpring(frame, fps, 210);

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #FAFAF7 0%, #F5F3FF 100%)',
        fontFamily: THEME.fontSans,
        color: THEME.ink,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          top: 38,
          textAlign: 'center',
          opacity: headerOp,
        }}
      >
        <div
          style={{
            fontSize: 19,
            fontWeight: 800,
            color: THEME.violet,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Chapter 2 Recap · Bilingual Word Bank (EN / BM)
        </div>
        <h2 style={{ fontSize: 44, fontWeight: 800, margin: '4px 0 0', letterSpacing: '-0.02em' }}>
          Fixed Acute Angle = Constant Ratios
        </h2>
      </div>

      {/* 3x2 Bilingual Word Bank Grid */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          top: 148,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
        }}
      >
        {WORD_BANK.map((item, idx) => {
          const p = popSpring(frame, fps, 16 + idx * 18);
          return (
            <div
              key={item.en}
              style={{
                backgroundColor: THEME.surface,
                border: `2.5px solid ${item.accent}`,
                borderRadius: 20,
                padding: '20px 24px',
                boxShadow: '0 12px 28px rgba(22, 27, 38, 0.06)',
                opacity: p,
                scale: `${0.92 + 0.08 * p}`,
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800, color: item.accent, marginBottom: 8 }}>
                {item.en}
              </div>
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: item.soft,
                  color: item.accent,
                  borderRadius: 999,
                  padding: '5px 14px',
                  fontSize: 18,
                  fontWeight: 800,
                  fontStyle: 'italic',
                }}
              >
                BM: {item.bm}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Formula Strip */}
      <div
        style={{
          position: 'absolute',
          left: 68,
          right: 68,
          bottom: 132,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
          opacity: formulaPop,
          scale: `${0.94 + 0.06 * formulaPop}`,
        }}
      >
        <div
          style={{
            backgroundColor: THEME.oppSoft,
            border: `2px solid ${THEME.opp}`,
            borderRadius: 16,
            padding: '14px 18px',
            textAlign: 'center',
            fontFamily: THEME.fontMono,
            fontSize: 22,
            fontWeight: 800,
            color: THEME.opp,
          }}
        >
          sin θ = Opp / Hyp
        </div>
        <div
          style={{
            backgroundColor: THEME.adjSoft,
            border: `2px solid ${THEME.adj}`,
            borderRadius: 16,
            padding: '14px 18px',
            textAlign: 'center',
            fontFamily: THEME.fontMono,
            fontSize: 22,
            fontWeight: 800,
            color: THEME.adj,
          }}
        >
          cos θ = Adj / Hyp
        </div>
        <div
          style={{
            backgroundColor: THEME.violetSoft,
            border: `2px solid ${THEME.violet}`,
            borderRadius: 16,
            padding: '14px 18px',
            textAlign: 'center',
            fontFamily: THEME.fontMono,
            fontSize: 22,
            fontWeight: 800,
            color: THEME.violet,
          }}
        >
          tan θ = Opp / Adj
        </div>
      </div>

      {/* CTA Pill */}
      <div
        style={{
          position: 'absolute',
          left: 140,
          right: 140,
          bottom: 44,
          backgroundColor: THEME.ink,
          color: '#FFFFFF',
          borderRadius: 999,
          padding: '16px 34px',
          textAlign: 'center',
          fontSize: 23,
          fontWeight: 800,
          boxShadow: '0 14px 32px rgba(22, 27, 38, 0.22)',
          opacity: ctaPop,
          scale: `${ctaPop}`,
        }}
      >
        🚀 Explore the Scaling Ratio Lab &amp; Example 2 below!
      </div>
    </AbsoluteFill>
  );
};
