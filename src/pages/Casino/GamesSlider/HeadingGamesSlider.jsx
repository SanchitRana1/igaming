import React from 'react';
import { Typography } from '@mui/material';
import { HeadingGamesSliderWrapper } from './style';

const HeadingGamesSlider = ({ headingName = '', navigateToAllGames }) => (
  <HeadingGamesSliderWrapper>
    <Typography variant="h2">{headingName}</Typography>
    <Typography onClick={() => navigateToAllGames()} variant="button" className="text-btn">
      See All
    </Typography>
  </HeadingGamesSliderWrapper>
);
export default HeadingGamesSlider;
