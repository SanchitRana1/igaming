import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import Autoplay from 'embla-carousel-autoplay';
import LandingSimpleBannerSection from '@component/Common_Sections/LandingSimpleBannerSection';
import { useSelector } from 'react-redux';
import { getLocalizedValue } from '@helpers/helper';
import LandingBannerSliderWrapper from './style';

const LandingBannerSliderSection = (props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { bannerSlider = [], handleRedirectUrl, isLoggedIn, sx, newUser } = props;
  const { loading } = useSelector((state) => state.banner);
  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const [emblaRef] = useEmblaCarousel(
    {
      slidesToScroll: 'auto',
      align: 'start',
      loop: true,
    },
    [
      Autoplay({
        playOnInit: true,
        stopOnInteraction: false,
        delay: 3000,
      }),
      wheelGesturePlugin,
    ]
  );
  return (
    <LandingBannerSliderWrapper className="landing-banner-slider-wrapper" sx={sx}>
      <Box className="landing-banner-slider-section">
        <Box className="landing-banner-slider-wrap">
          <Box className="landing-banner-slider-box">
            <Box className="embla">
              <Box className="embla__viewport" ref={emblaRef}>
                <Box className="embla__container">
                  {loading ? (
                    <Box className="embla__slide">
                      <LandingSimpleBannerSection loading={loading} />
                    </Box>
                  ) : (
                    bannerSlider
                      // ?.filter((banner) => (isLoggedIn ? banner?.redirect_url !== 'signup' : banner))
                      // ?.filter((banner) => (isLoggedIn && newUser ? banner?.name === 'welcome bonus' : banner))
                      ?.filter((banner) => {
                        const isWelcome = banner?.name?.toLowerCase() === 'welcome bonus';
                        return isWelcome ? isLoggedIn && newUser : true;
                      })
                      ?.map((bannerCard, index) => (
                        <Box className="embla__slide" key={bannerCard?.order || index}>
                          <LandingSimpleBannerSection
                            bgImgSrc={isMobile ? null : getLocalizedValue(bannerCard?.image_url)}
                            bgMobileImgSrc={isMobile ? getLocalizedValue(bannerCard?.banner_image_mobile) : null}
                            // titleText={
                            //   bannerCard?.bannerText || 'Watch and bet on the biggest events across sports and beyond'
                            // }
                            homepage
                            // btnText={bannerCard?.btn_text}
                            bgCircle="var(--secondaryMain-1000)"
                            onClick={() => handleRedirectUrl(bannerCard?.redirect_url)}
                            // isButtonVisible={true}
                            buttonType="secondary"
                            bgImgMobileSrc={getLocalizedValue(bannerCard?.mobile_image_url)}
                          />
                          {/* {bannerCard?.image_url} */}
                        </Box>
                      ))
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </LandingBannerSliderWrapper>
  );
};

export default LandingBannerSliderSection;
