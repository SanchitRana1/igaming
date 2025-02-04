import React from 'react';
import { Box } from '@mui/material';
import { GamesSliderWrapper } from '../../../GamesSlider/style';
import GameCard from '../../../../../components/UI-kit/GameCard/GameCard';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../../../constants';
import HeadingGamesSlider from '../../../GamesSlider/HeadingGamesSlider';
import { NextButton, PrevButton } from '../../../../components/common-ui/CarouselButtons';

const CategoryGamesLoader = () => (
  <GamesSliderWrapper>
    {[ ...Array(3).keys() ].map((key) => (
      <Box key={key} className="games-slider-wrap">
        <Box className="game-slider-box">
          <Box className="slider-header-wrap">
            <HeadingGamesSlider headingName="Category" />
            <Box className="embla__buttons">
              <PrevButton />
              <NextButton />
            </Box>
          </Box>
          <Box className="embla">
            <Box className="embla__container">
              {[ ...Array(VIEW_ALL_DISPLAY_GAME_LIMIT).keys() ].map((item) => (
                <Box key={item} className="embla__slide">
                  <GameCard loading />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    ))}
  </GamesSliderWrapper>
);

export default CategoryGamesLoader;
