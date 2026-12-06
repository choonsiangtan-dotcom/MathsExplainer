import { Easing, interpolate, spring } from 'remotion';

export const THEME = {
  bg: '#FAFAF7',
  bgGrid: '#E8ECF4',
  surface: '#FFFFFF',
  ink: '#161B26',
  muted: '#556070',
  border: '#DCE1EC',

  opp: '#F04E45',
  oppSoft: '#FFF0EF',
  adj: '#0FA968',
  adjSoft: '#ECFDF4',
  hyp: '#2563EB',
  hypSoft: '#EFF6FF',
  ang: '#F59E0B',
  angSoft: '#FFFBEB',
  angDark: '#B45309',
  violet: '#7C3AED',
  violetSoft: '#F5F3FF',

  fontSans: "'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif",
  fontMono: "'JetBrains Mono', 'Cascadia Code', Consolas, monospace",
} as const;

export const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

export const popSpring = (frame: number, fps: number, delay = 0) =>
  spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.8 },
  });

export const smooth = (
  frame: number,
  start: number,
  end: number,
  from = 0,
  to = 1,
) =>
  interpolate(frame, [start, end], [from, to], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

export const dist = (x1: number, y1: number, x2: number, y2: number) =>
  Math.hypot(x2 - x1, y2 - y1);
