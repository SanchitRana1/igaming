import React from 'react';
import { Box } from '@mui/material';
import { GamesSliderWrapper } from './style';
import GameCard from '../../../components/UI-kit/GameCard/GameCard';
import HeadingGamesSlider from './HeadingGamesSlider';
import { NextButton, PrevButton, SliderButtonBox } from '../../../components/common-ui/CarouselButtons';
import useCustomCarousel from '../../../hooks/useCustomCarousel';
import useCaraouselButtonsActions from '../../../hooks/useCaraouselButtonsActions';

const GamesSlider = ({ gameSliderArr, headingName }) => {
  const [ emblaRef, emblaApi ] = useCustomCarousel();
  const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi, 4);

  return (
    <GamesSliderWrapper>
      <Box className="games-slider-wrap">
        <Box className="game-slider-box">
          <Box className="slider-header-wrap">
            <HeadingGamesSlider headingName={headingName} />
            <SliderButtonBox>
              <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
              <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
            </SliderButtonBox>
          </Box>
          <Box className="embla" ref={emblaRef}>
            <Box className="embla__container">
              {gameSliderArr.map(({ gameImg }, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <Box className="embla__slide" key={index}>
                  <GameCard gameImg={gameImg} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </GamesSliderWrapper>
  );
};

export default GamesSlider;
