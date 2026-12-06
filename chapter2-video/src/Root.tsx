import React from 'react';
import { Composition } from 'remotion';
import { Chapter2Explainer, TOTAL_FRAMES } from './Chapter2Explainer';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Chapter2Explainer"
        component={Chapter2Explainer}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
