import React from 'react';
import { Box } from '@mui/material';
import { FeaturedParlaysSliderWrapper } from './style';
import HeadingFeaturedParlaysSlider from './HeadingFeaturedParlaysSlider';
import { NextButton, PrevButton, SliderButtonBox } from '../../../components/common-ui/CarouselButtons';
import useCustomCarousel from '../../../hooks/useCustomCarousel';
import useCaraouselButtonsActions from '../../../hooks/useCaraouselButtonsActions';
import FeaturedParlaysCard from '../../../components/UI-kit/FeaturedParlaysCard/FeaturedParlaysCard';

const FeaturedParlaysSlider = ({ headingIcon, headingName, labelName }) => {
  const [ emblaRef, emblaApi ] = useCustomCarousel();
  const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi);

  return (
    <FeaturedParlaysSliderWrapper>
      <Box className="featured-parlays-slider-wrap">
        <Box className="featured-parlays-slider-box">
          <Box className="slider-header-wrap">
            <HeadingFeaturedParlaysSlider headingIcon={headingIcon} headingName={headingName} labelName={labelName} />
            <SliderButtonBox>
              <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
              <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
            </SliderButtonBox>
          </Box>
          <Box className="embla" ref={emblaRef}>
            <Box className="embla__container">
              {Array(10)
                .fill('')
                .map(() => (
                  <Box className="embla__slide">
                    <FeaturedParlaysCard />
                  </Box>
                ))}

              {/* {gameSliderArr.map(({ gameImg }, index) => (
                <Box className="embla__slide" key={index}>
                  <GameCard gameImg={gameImg} />
                </Box>
              ))} */}
            </Box>
          </Box>
        </Box>
      </Box>
    </FeaturedParlaysSliderWrapper>
  );
};

export default FeaturedParlaysSlider;
