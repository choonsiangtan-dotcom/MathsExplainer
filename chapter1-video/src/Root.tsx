import React from 'react';
import { Composition } from 'remotion';
import { Chapter1Explainer, TOTAL_FRAMES } from './Chapter1Explainer';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Chapter1Explainer"
        component={Chapter1Explainer}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
