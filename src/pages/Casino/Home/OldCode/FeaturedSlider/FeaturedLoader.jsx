import React from 'react';
import { Box } from '@mui/material';
import { FeaturedSliderWrapper } from './style';
import HeadingFeaturedSlider from './HeadingGamesSlider';
import FeaturedCard from '../../../../components/UI-kit/FeaturedCard/FeaturedCard';
import { FEATURED_GAME_SLIDER_SLIDES_LIMIT } from '../../../../constants';
import { NextButton, PrevButton, SliderButtonBox } from '../../../../components/common-ui/CarouselButtons';

const FeaturedLoader = () => (
  <FeaturedSliderWrapper>
    <Box className="games-slider-wrap">
      <Box className="game-slider-box">
        <Box className="slider-header-wrap">
          <HeadingFeaturedSlider headingNameKey="HOME.FEATURED" />
          <SliderButtonBox>
            <PrevButton />
            <NextButton />
          </SliderButtonBox>
        </Box>
        <Box className="embla">
          <Box className="embla__container">
            {[ ...Array(FEATURED_GAME_SLIDER_SLIDES_LIMIT).keys() ].map((item) => (
              <Box className="embla__slide" key={item}>
                <FeaturedCard loading />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  </FeaturedSliderWrapper>
);

export default FeaturedLoader;
