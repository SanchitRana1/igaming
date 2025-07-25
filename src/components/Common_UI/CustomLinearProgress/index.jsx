import React from 'react';
import { LinearProgress } from '@mui/material';
import LinearProgressWrapper from './style';

const CustomLinearProgress = ({ value = 0, valueBuffer = 0 }) => {
  console.log();

  return (
    <LinearProgressWrapper className="linear-progress-wrapper">
      <LinearProgress variant="determinate" value={value} valueBuffer={valueBuffer} />
    </LinearProgressWrapper>
  );
};

export default CustomLinearProgress;
