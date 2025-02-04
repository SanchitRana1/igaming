import React from 'react';
import { Box, Skeleton, Typography } from '@mui/material';
import { HeadingSportsbookSliderWrapper, SportsbookSliderWrapper } from '../../SportsbookSlider/style';
import { NextButton, PrevButton, SliderButtonBox } from '../../../../components/common-ui/CarouselButtons';
import MatchLoaderCard from '../Matches/MatchLoaderCard';

const TopSportMatchLoader = () =>
  [ ...Array(4).keys() ].map((key) => (
    <SportsbookSliderWrapper key={key}>
      <Box className="sportsbook-slider-wrap">
        <Box className="sportsbook-slider-box">
          <Box className="slider-header-wrap">
            <HeadingSportsbookSliderWrapper>
              <Box className="heading-box">
                <Skeleton width="20px" height="20px" variant="circular" />
                <Typography variant="h2">
                  <Skeleton width="70px" />
                </Typography>
              </Box>
            </HeadingSportsbookSliderWrapper>
            <SliderButtonBox>
              <PrevButton disabled />
              <NextButton disabled />
            </SliderButtonBox>
          </Box>
          <Box className="embla">
            <Box className="embla__container">
              {[ ...Array(5).keys() ].map((item) => (
                <Box className="embla__slide" key={item}>
                  <MatchLoaderCard />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </SportsbookSliderWrapper>
  ));

export default TopSportMatchLoader;
