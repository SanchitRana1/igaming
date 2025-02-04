import React from 'react';
import { Typography } from '@mui/material';
import { HeadingBonusSliderWrapper } from './style';

const HeadingBonusSlider = ({ headingName }) => (
  <HeadingBonusSliderWrapper>
    <Typography variant="h2">{headingName}</Typography>
  </HeadingBonusSliderWrapper>
);
export default HeadingBonusSlider;
