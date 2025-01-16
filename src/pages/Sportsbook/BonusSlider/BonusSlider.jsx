/* eslint-disable array-bracket-spacing */
import React, { useMemo } from 'react';
import { Box, Skeleton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { BonusSliderWrapper } from './style';
import HeadingBonusSlider from './HeadingBonusSlider';
import { NextButton, PrevButton, SliderButtonBox } from '../../../components/common-ui/CarouselButtons';
import useCustomCarousel from '../../../hooks/useCustomCarousel';
import useCaraouselButtonsActions from '../../../hooks/useCaraouselButtonsActions';
import BonusCard from '../../../components/UI-kit/BonusCard/BonusCard';
import { updateCountStart } from '../../../redux-saga/banner/banner.redux';

const BonusSlider = ({ headingIcon, headingName, labelName }) => {
  const dispatch = useDispatch();
  const [emblaRef, emblaApi] = useCustomCarousel({ allowAutoplay: true });
  const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi);
  const { banners, loading } = useSelector((state) => state.banner);

  const sportsSliderImges = useMemo(() => banners.find((obj) => obj?.category === 'sports_banner')?.banners, [banners]);

  const handleClick = (banner) => {
    if (banner?.redirectLink) {
      dispatch(updateCountStart({ data: { bannerId: banner?.bannerId }, redirectLink: banner?.redirectLink }));
      // window.location.href = banner?.redirectLink;
    }
  };

  return sportsSliderImges?.length ? (
    <BonusSliderWrapper>
      <Box className="bonus-slider-wrap">
        <Box className="bonus-slider-box">
          <Box className="slider-header-wrap">
            <HeadingBonusSlider headingIcon={headingIcon} headingName={headingName} labelName={labelName} />
            <SliderButtonBox>
              <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
              <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
            </SliderButtonBox>
          </Box>
          {!loading ? (
            <Box className="embla" ref={emblaRef}>
              <Box className="embla__container">
                {sportsSliderImges?.map((banner) => (
                  <Box
                    className="embla__slide"
                    key={banner?.bannerId}
                    onClick={() => handleClick(banner)}
                    style={{ cursor: 'pointer' }}
                  >
                    <BonusCard bannerDetails={banner} loading={loading} />
                  </Box>
                ))}
              </Box>
            </Box>
          ) : (
            <Box className="embla">
              <Box className="embla__viewport" ref={emblaRef}>
                <Box className="embla__container">
                  {Array(10)
                    .fill('')
                    .map(() => (
                      <Box className="embla__slide">
                        <Box className="embla__slide__number">
                          <Skeleton variant="rectangular" animation="wave" height="177px" width="320px" />
                        </Box>
                      </Box>
                    ))}
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </BonusSliderWrapper>
  ) : null;
};

export default BonusSlider;
