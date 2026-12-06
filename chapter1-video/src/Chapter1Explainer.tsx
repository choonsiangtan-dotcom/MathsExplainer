import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Series, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Hypotenuse } from './scenes/Scene2Hypotenuse';
import { Scene3Swap } from './scenes/Scene3Swap';
import { Scene4Rotated } from './scenes/Scene4Rotated';
import { Scene5Recap } from './scenes/Scene5Recap';
import { THEME } from './theme';

// Synced directly to measured edge-tts MP3 lengths @ 30fps
export const SWAP_FRAME = 432;
export const SCENE_DURATIONS = {
  s1: 454, // scene1.mp3 (14.33s) + padding
  s2: 408, // scene2.mp3 (12.77s) + padding
  s3: 972, // scene3a.mp3 (13.92s) + scene3b.mp3 (17.09s) + padding
  s4: 522, // scene4.mp3 (16.49s) + padding
  s5: 451, // scene5.mp3 (14.02s) + padding
} as const;

export const TOTAL_FRAMES =
  SCENE_DURATIONS.s1 +
  SCENE_DURATIONS.s2 +
  SCENE_DURATIONS.s3 +
  SCENE_DURATIONS.s4 +
  SCENE_DURATIONS.s5; // 2807 frames (93.57s)

export const Chapter1Explainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.s1}>
          <Scene1Hook />
          <Audio src={staticFile('audio/scene1.mp3')} volume={1} />
          <Audio from={18} src="https://remotion.media/whoosh.wav" volume={0.22} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.s2}>
          <Scene2Hypotenuse />
          <Audio src={staticFile('audio/scene2.mp3')} volume={1} />
          <Audio from={125} src="https://remotion.media/ding.wav" volume={0.3} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.s3}>
          <Scene3Swap swapFrame={SWAP_FRAME} />
          <Audio src={staticFile('audio/scene3a.mp3')} volume={1} />
          <Audio from={SWAP_FRAME} src={staticFile('audio/scene3b.mp3')} volume={1} />
          <Audio from={SWAP_FRAME} src="https://remotion.media/switch.wav" volume={0.35} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.s4}>
          <Scene4Rotated />
          <Audio src={staticFile('audio/scene4.mp3')} volume={1} />
          <Audio from={15} src="https://remotion.media/page-turn.wav" volume={0.25} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.s5}>
          <Scene5Recap />
          <Audio src={staticFile('audio/scene5.mp3')} volume={1} />
          <Audio from={15} src="https://remotion.media/ding.wav" volume={0.25} />
        </Series.Sequence>
      </Series>

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 8,
          backgroundColor: 'rgba(22, 27, 38, 0.08)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${THEME.opp}, ${THEME.ang}, ${THEME.adj}, ${THEME.hyp}, ${THEME.violet})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
