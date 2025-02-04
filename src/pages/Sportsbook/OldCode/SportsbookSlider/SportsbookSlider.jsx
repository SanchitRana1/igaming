import React from 'react';
import { Box } from '@mui/material';
import { SportsbookSliderWrapper } from './style';
import HeadingSportsbookSlider from './HeadingSportsbookSlider';
import { NextButton, PrevButton, SliderButtonBox } from '../../../components/common-ui/CarouselButtons';
import useCustomCarousel from '../../../hooks/useCustomCarousel';
import useCaraouselButtonsActions from '../../../hooks/useCaraouselButtonsActions';
import SportsbookCard from '../../../components/UI-kit/SportsbookCard/SportsbookCard';

const SportsbookSlider = ({ headingIcon, headingName, labelName }) => {
  const [ emblaRef, emblaApi ] = useCustomCarousel({ loop: true, allowAutoplay: true });
  const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi);

  return (
    <SportsbookSliderWrapper>
      <Box className="sportsbook-slider-wrap">
        <Box className="sportsbook-slider-box">
          <Box className="slider-header-wrap">
            <HeadingSportsbookSlider headingIcon={headingIcon} headingName={headingName} labelName={labelName} />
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
                    <SportsbookCard />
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
    </SportsbookSliderWrapper>
  );
};

export default SportsbookSlider;
