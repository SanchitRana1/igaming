/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useMemo } from 'react';
import i18next from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Skeleton, useMediaQuery } from '@mui/material';
import { getCmsData } from '../../../../../helpers/helper';
import { updateCountStart } from '../../../../../redux-saga/banner/banner.redux';

const HomeBanner = () => {
  const dispatch = useDispatch();
  const { banners, loading } = useSelector((state) => state.banner);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isIpadVertical = useMediaQuery('(min-width: 768px) and (max-width: 1024px) and (orientation: portrait)');
  const casinoBanner = useMemo(
    () => banners.find((obj) => obj?.category === 'casino_main_banner')?.banners[0],
    [banners]
  );
  const handleClick = () => {
    if (casinoBanner?.redirectLink) {
      dispatch(
        updateCountStart({ data: { bannerId: casinoBanner?.bannerId }, redirectLink: casinoBanner?.redirectLink })
      );
      // window.location.href = casinoBanner?.redirectLink;
    }
  };
  return (
    <Box className="home-banner-wrap">
      {!loading ? (
        <Box className="home-banner-box" onClick={() => handleClick()}>
          {isMobile || isIpadVertical ? (
            casinoBanner?.mobileContent?.[i18next?.language] ? (
              getCmsData(casinoBanner?.mobileContent?.[i18next?.language])
            ) : (
              <picture>
                {/* FOR MOBILE VIEWPORT */}
                <source
                  srcSet={casinoBanner?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-mobile.png'}
                  media="(max-width: 899.98px)"
                />
                {/* FOR IPAD VERTICAL VIEWPORT */}
                <source
                  srcSet={casinoBanner?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-ipad-vertical.png'}
                  media="(max-width: 1024.98px)"
                />
              </picture>
            )
          ) : casinoBanner?.desktopContent?.[i18next?.language] ? (
            getCmsData(casinoBanner?.desktopContent?.[i18next?.language])
          ) : (
            <picture>
              {/* FOR IPAD HORIZONTAL VIEWPORT */}
              <source
                srcSet={
                  casinoBanner?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img-ipad-horizontal.png'
                }
                media="(max-width: 1366.98px)"
              />
              {/* FOR DESKTOP VIEWPORT */}
              <source srcSet={casinoBanner?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img.png'} />
              <img
                src={casinoBanner?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img.png'}
                alt="Banner"
              />
            </picture>
          )}
        </Box>
      ) : (
        <Box className="home-banner-wrap">
          <Skeleton variant="rectangular" animation="wave" />
        </Box>
      )}
    </Box>
  );
};

export default HomeBanner;
