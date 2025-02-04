import React from 'react';
import { Typography } from '@mui/material';
import { HeadingFeaturedParlaysSliderWrapper } from './style';

const HeadingFeaturedParlaysSlider = ({ headingName }) => (
  <HeadingFeaturedParlaysSliderWrapper>
    <Typography variant="h2">{headingName}</Typography>
  </HeadingFeaturedParlaysSliderWrapper>
);
export default HeadingFeaturedParlaysSlider;
