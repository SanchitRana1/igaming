/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useMemo } from 'react';
import i18next from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Skeleton, useMediaQuery } from '@mui/material';
import { getCmsData } from '../../../helpers/helper';
import { updateCountStart } from '../../../redux-saga/banner/banner.redux';

const SportsMainBanner = () => {
  const dispatch = useDispatch();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isIpadVertical = useMediaQuery('(min-width: 768px) and (max-width: 1024px) and (orientation: portrait)');
  const { loading, banners } = useSelector((state) => state.banner);

  const sportsBanner = useMemo(
    () => banners.find((obj) => obj?.category === 'sports_main_banner')?.banners[0],
    [banners]
  );
  const handleClick = (banner) => {
    if (sportsBanner?.redirectLink) {
      dispatch(updateCountStart({ data: { bannerId: banner?.bannerId }, redirectLink: banner?.redirectLink }));
      // window.open(sportsBanner?.redirectLink, '_blank', 'noopener,noreferrer');
    }
  };
  return (
    <Box className="home-banner-wrap">
      {!loading ? (
        <Box className="home-banner-box" onClick={() => handleClick(sportsBanner)}>
          {isMobile || isIpadVertical ? (
            sportsBanner?.mobileContent?.[i18next?.language] ? (
              getCmsData(sportsBanner?.mobileContent?.[i18next?.language])
            ) : (
              <picture>
                {/* FOR MOBILE VIEWPORT */}
                <source
                  srcSet={
                    sportsBanner?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-sportsbook-mobile.png'
                  }
                  media="(max-width: 899.98px)"
                />
                {/* FOR IPAD VERTICAL VIEWPORT */}
                <source
                  srcSet={
                    sportsBanner?.bannerMobUrl ||
                    '/assets/images/stock-images/home-banner-img-sportsbook-ipad-vertical.png'
                  }
                  media="(max-width: 1024.98px)"
                />
              </picture>
            )
          ) : sportsBanner?.desktopContent?.[i18next?.language] ? (
            getCmsData(sportsBanner?.desktopContent?.[i18next?.language])
          ) : (
            <picture>
              {/* FOR IPAD HORIZONTAL VIEWPORT */}
              <source
                srcSet={
                  sportsBanner?.bannerDeskUrl ||
                  '/assets/images/stock-images/home-banner-img-sportsbook-ipad-horizontal.png'
                }
                media="(max-width: 1366.98px)"
              />
              {/* FOR DESKTOP VIEWPORT */}
              <source
                srcSet={sportsBanner?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img-sportsbook.png'}
              />
              <img
                src={sportsBanner?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img-sportsbook.png'}
                alt="Banner"
              />
            </picture>
          )}
        </Box>
      ) : (
        <Box className="embla__container">
          <Box className="embla__slide">
            <Skeleton variant="rectangular" animation="wave" />
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default SportsMainBanner;
