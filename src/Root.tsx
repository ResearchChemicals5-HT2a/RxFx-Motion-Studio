import React from 'react';
import {Composition} from 'remotion';
import {AccountabilityMatrix} from './AccountabilityMatrix';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="AccountabilityMatrix" component={AccountabilityMatrix} width={1920} height={1080} fps={30} durationInFrames={900}/>
    <Composition id="AccountabilityMatrixVertical" component={AccountabilityMatrix} width={1080} height={1920} fps={30} durationInFrames={900}/>
  </>
);
