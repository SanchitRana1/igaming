/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useMemo } from 'react';
import i18next from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Skeleton, useMediaQuery } from '@mui/material';
import { getCmsData } from '../../../../helpers/helper';
import useCustomCarousel from '../../../../hooks/useCustomCarousel';
import { updateCountStart } from '../../../../redux-saga/banner/banner.redux';

const HomeBannerSlider = () => {
  const dispatch = useDispatch();
  const [emblaRef] = useCustomCarousel({ allowAutoplay: true, loop: true });
  const { banners, loading } = useSelector((state) => state.banner);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isIpadVertical = useMediaQuery('(min-width: 768px) and (max-width: 1024px) and (orientation: portrait)');
  const casinoBanners = useMemo(
    () => banners.find((obj) => obj?.category === 'casino_main_banner')?.banners,
    [banners]
  );

  const getDesktopBanner = (bannerDetails) =>
    bannerDetails?.desktopContent?.[i18next?.language] ? (
      getCmsData(bannerDetails?.desktopContent?.[i18next?.language])
    ) : (
      <picture>
        {/* FOR IPAD HORIZONTAL VIEWPORT */}
        <source
          srcSet={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img-ipad-horizontal.png'}
          media="(max-width: 1366.98px)"
        />
        {/* FOR DESKTOP VIEWPORT */}
        <source srcSet={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img.png'} />
        <img src={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/home-banner-img.png'} alt="Banner" />
      </picture>
    );

  const getMobileBanner = (bannerDetails) =>
    bannerDetails?.mobileContent?.[i18next?.language] ? (
      getCmsData(bannerDetails?.mobileContent?.[i18next?.language])
    ) : (
      <picture>
        {/* FOR MOBILE VIEWPORT */}
        <source
          srcSet={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-mobile.png'}
          media="(max-width: 899.98px)"
        />
        {/* FOR IPAD VERTICAL VIEWPORT */}
        <source
          srcSet={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-ipad-vertical.png'}
          media="(max-width: 1024.98px)"
        />
        <img
          src={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/home-banner-img-mobile.png'}
          alt="Banner"
        />
      </picture>
    );

  const handleClick = (banner) => {
    if (banner?.redirectLink) {
      dispatch(updateCountStart({ data: { bannerId: banner?.bannerId }, redirectLink: banner?.redirectLink }));
    }
  };

  return (
    <Box className="home-banner-wrap">
      {!loading ? (
        <Box className="home-banner-box">
          <Box className="embla">
            <Box className="embla__viewport" ref={emblaRef}>
              <Box className="embla__container">
                {casinoBanners?.map((banner) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <Box
                    className="embla__slide banner_slide"
                    key={banner?.bannerId}
                    onClick={() => handleClick(banner)}
                    style={{ cursor: 'pointer' }}
                  >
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
        // </Box>
        <Box className="home-banner-wrap">
          <Skeleton variant="rectangular" animation="wave" height="177px" />
        </Box>
      )}
    </Box>
  );
};

export default HomeBannerSlider;
