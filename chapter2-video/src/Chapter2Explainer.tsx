import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Series, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Definitions } from './scenes/Scene2Definitions';
import { Scene3NestedProof } from './scenes/Scene3NestedProof';
import { Scene4Examples } from './scenes/Scene4Examples';
import { Scene5Recap } from './scenes/Scene5Recap';
import { THEME } from './theme';

// Synced directly to measured edge-tts MP3 lengths @ 30fps
export const SCENE3_CUE_FRAME = 440; // scene3a.mp3 (14.16s = 425f) + 0.5s pause
export const SCENE4_CUE_FRAME = 518; // scene4a.mp3 (16.75s = 503f) + 0.5s pause

export const SCENE_DURATIONS = {
  s1: 496, // scene1.mp3 (15.65s = 470f) + 0.88s padding
  s2: 545, // scene2.mp3 (17.26s = 518f) + 0.91s padding
  s3: 950, // scene3a.mp3 (425f) + 15f gap + scene3b.mp3 (16.08s = 483f) + 0.92s padding
  s4: 997, // scene4a.mp3 (503f) + 15f gap + scene4b.mp3 (15.05s = 452f) + 0.92s padding
  s5: 631, // scene5.mp3 (20.11s = 604f) + 0.92s padding
} as const;

export const TOTAL_FRAMES =
  SCENE_DURATIONS.s1 +
  SCENE_DURATIONS.s2 +
  SCENE_DURATIONS.s3 +
  SCENE_DURATIONS.s4 +
  SCENE_DURATIONS.s5; // 3619 frames (120.63s @ 30fps)

export const Chapter2Explainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.s1}>
          <Scene1Hook />
          <Audio src={staticFile('audio/scene1.mp3')} volume={1} />
          <Audio from={65} src="https://remotion.media/whoosh.wav" volume={0.22} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.s2}>
          <Scene2Definitions />
          <Audio src={staticFile('audio/scene2.mp3')} volume={1} />
          <Audio from={145} src="https://remotion.media/ding.wav" volume={0.28} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.s3}>
          <Scene3NestedProof cueFrame={SCENE3_CUE_FRAME} />
          <Audio src={staticFile('audio/scene3a.mp3')} volume={1} />
          <Audio from={SCENE3_CUE_FRAME} src={staticFile('audio/scene3b.mp3')} volume={1} />
          <Audio from={SCENE3_CUE_FRAME} src="https://remotion.media/switch.wav" volume={0.32} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.s4}>
          <Scene4Examples cueFrame={SCENE4_CUE_FRAME} />
          <Audio src={staticFile('audio/scene4a.mp3')} volume={1} />
          <Audio from={15} src="https://remotion.media/page-turn.wav" volume={0.25} />
          <Audio from={345} src="https://remotion.media/switch.wav" volume={0.28} />
          <Audio from={SCENE4_CUE_FRAME} src={staticFile('audio/scene4b.mp3')} volume={1} />
          <Audio from={SCENE4_CUE_FRAME} src="https://remotion.media/page-turn.wav" volume={0.25} />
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
