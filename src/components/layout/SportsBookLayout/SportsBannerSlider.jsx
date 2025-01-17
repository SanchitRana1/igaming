/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useMemo } from 'react';
import i18next from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Skeleton, useMediaQuery } from '@mui/material';
import { getCmsData } from '../../../helpers/helper';
import useCustomCarousel from '../../../hooks/useCustomCarousel';
// import useCaraouselButtonsActions from '../../../hooks/useCaraouselButtonsActions';
// import { NextButton, PrevButton, SliderButtonBox } from '../../common-ui/CarouselButtons';
import { updateCountStart } from '../../../redux-saga/banner/banner.redux';

const SportsBannerSlider = () => {
  const dispatch = useDispatch();
  const [emblaRef] = useCustomCarousel({ allowAutoplay: true, slidesToScroll: 1, dragFree: true });
  // const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi, 1);
  const { banners, loading } = useSelector((state) => state.banner);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isIpadVertical = useMediaQuery('(min-width: 768px) and (max-width: 1024px) and (orientation: portrait)');
  const sportsBanners = useMemo(
    () => banners.find((obj) => obj?.category === 'sports_main_banner')?.banners,
    [banners]
  );

  const getDesktopBanner = (bannerDetails) =>
    bannerDetails?.desktopContent?.[i18next?.language] ? (
      getCmsData(bannerDetails?.desktopContent?.[i18next?.language])
    ) : (
      <picture>
        {/* FOR IPAD HORIZONTAL VIEWPORT */}
        <source
          srcSet={
            bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img-sportsbook-ipad-horizontal.png'
          }
          media="(max-width: 1366.98px)"
        />
        {/* FOR DESKTOP VIEWPORT */}
        <source srcSet={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img-sportsbook.png'} />
        <img
          src={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img-sportsbook.png'}
          alt="Banner"
        />
      </picture>
    );

  const getMobileBanner = (bannerDetails) =>
    bannerDetails?.mobileContent?.[i18next?.language] ? (
      getCmsData(bannerDetails?.mobileContent?.[i18next?.language])
    ) : (
      <picture>
        {/* FOR MOBILE VIEWPORT */}
        <source
          srcSet={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-sportsbook-mobile.png'}
          media="(max-width: 899.98px)"
        />
        {/* FOR IPAD VERTICAL VIEWPORT */}
        <source
          srcSet={
            bannerDetails?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-sportsbook-ipad-vertical.png'
          }
          media="(max-width: 1024.98px)"
        />
        <img
          src={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-sportsbook-mobile.png'}
          alt="Banner"
        />
      </picture>
    );

  const handleClick = (banner) => {
    if (banner?.redirectLink) {
      dispatch(updateCountStart({ data: { bannerId: banner?.bannerId }, redirectLink: banner?.redirectLink }));
      // window.location.href = banner?.redirectLink;
    }
  };
  return (
    <>
      <style>
        {`
          .home-banner-wrap {
            position: relative;
            overflow: hidden;
          }

          .home-banner-box {
            position: relative;
          }

          .embla {
            overflow: hidden;
            width: 100%;
          }

          .embla__viewport {
            overflow: hidden;
            width: 100%;
          }

          .sports_banner_slide{
            padding: 0.75rem;
          }

          .embla__container {
            display: flex;
            align-items: center;
            transition: transform 0.3s;
          }

          .embla__slide {
            flex: 0 0 100%;
            position: relative;
          }

        `}
      </style>
      <Box className="home-banner-wrap">
        {!loading ? (
          <Box className="home-banner-box" style={{ cursor: 'pointer' }}>
            {/* <Box className="slider-header-wrap">
              <SliderButtonBox>
                <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
                <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
              </SliderButtonBox>
            </Box> */}
            <Box className="embla">
              <Box className="embla__viewport" ref={emblaRef}>
                <Box className="embla__container">
                  {sportsBanners?.map((banner, index) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <Box className="embla__slide sports_banner_slide" key={index} onClick={() => handleClick(banner)}>
                      <Box className="embla__slide__number">
                        {isMobile || isIpadVertical ? getMobileBanner(banner) : getDesktopBanner(banner)}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        ) : (
          <Box className="home-banner-wrap">
            <Box className="home-banner-box">
              <Skeleton variant="rectangular" animation="wave" height="177px" />
            </Box>
          </Box>
        )}
      </Box>
    </>
  );
};

export default SportsBannerSlider;
