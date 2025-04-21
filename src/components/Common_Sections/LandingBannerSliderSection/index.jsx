import React from 'react';
import { Box } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import LandingBannerSliderWrapper from './style';

const LandingBannerSliderSection = (props) => {
  const { bannerSlider = [], sx } = props;

  const [emblaRef] = useEmblaCarousel(
    {
      slidesToScroll: 'auto',
      align: 'start',
      loop: false,
    },
    [Autoplay({ playOnInit: true, delay: 3000, stopOnInteraction: false })]
  );

  return (
    <LandingBannerSliderWrapper className="landing-banner-slider-wrapper" sx={sx}>
      <Box className="landing-banner-slider-section">
        <Box className="landing-banner-slider-wrap">
          <Box className="landing-banner-slider-box">
            {bannerSlider.length > 0 && (
              <Box className="embla">
                <Box className="embla__viewport" ref={emblaRef}>
                  <Box className="embla__container">
                    {bannerSlider.map((bannerCard, index) => (
                      <Box className="embla__slide" key={bannerCard.id || index}>
                        {bannerCard.bannerCardContent}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </LandingBannerSliderWrapper>
  );
};

export default LandingBannerSliderSection;
