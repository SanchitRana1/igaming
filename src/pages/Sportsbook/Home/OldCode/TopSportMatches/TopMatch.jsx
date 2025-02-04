import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@mui/material';
import useCaraouselButtonsActions from '../../../../hooks/useCaraouselButtonsActions';
import useCustomCarousel from '../../../../hooks/useCustomCarousel';
import { SportsbookSliderWrapper } from '../../SportsbookSlider/style';
import HeadingSportsbookSlider from '../../SportsbookSlider/HeadingSportsbookSlider';
import { NextButton, PrevButton, SliderButtonBox } from '../../../../components/common-ui/CarouselButtons';
import { SoccerIcon } from '../../../../assets/icons';
import Match from '../Matches/Match';

const TopMatch = ({ sport }) => {
  const { i18n } = useTranslation();
  const [ emblaRef, emblaApi ] = useCustomCarousel({ dragFree: true });
  const { prevBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi);

  return (
    <SportsbookSliderWrapper>
      <Box className="sportsbook-slider-wrap">
        <Box className="sportsbook-slider-box">
          <Box className="slider-header-wrap">
            <HeadingSportsbookSlider
              headingIcon={sport?.imageUrl ? <img src="sport?.imageUrl" alt="" /> : <SoccerIcon />}
              headingName={sport?.sportName?.[ i18n.language ]}
              labelName="Top Matches"
            />
            <SliderButtonBox>
              <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
              <NextButton onClick={scrollNext} />
            </SliderButtonBox>
          </Box>
          <Box className="embla" ref={emblaRef}>
            <Box className="embla__container">
              {sport?.matches.map((match) => (
                <Box key={match?.matchId} className="embla__slide">
                  <Match match={match} filterType="top" />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </SportsbookSliderWrapper>
  );
};

export default TopMatch;
