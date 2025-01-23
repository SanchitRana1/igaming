import { Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { StepsLoaderWrapper } from '../style';

const Steps = () => {
  const {
    levels: { LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5 },
    fetchStatusLoading,
  } = useSelector((state) => state.kyc);
  let count = 0;

  if (LEVEL1) count += 1;
  if (LEVEL2) count += 1;
  if (LEVEL3) count += 1;
  if (LEVEL4) count += 1;
  if (LEVEL5) count += 1;

  return (
    <Typography variant="h6" className="step-counter-text">
      {fetchStatusLoading ? <StepsLoaderWrapper /> : count} of 5 Steps Completed
    </Typography>
  );
};

export default Steps;
