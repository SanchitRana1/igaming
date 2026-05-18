import React from 'react';
import { Box, useTheme } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import AutoScroll from 'embla-carousel-auto-scroll';
import currenciesTextContent from './constant/index';
import CurrenciesWrapper from './style';

const CurrenciesSection = () => {
  const theme = useTheme();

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
      AutoScroll({
        playOnInit: true,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        speed: 1.5,
        startDelay: 0,
      }),
      wheelGesturePlugin,
    ]
  );

  return (
    <CurrenciesWrapper theme={theme} className="currencies-wrapper">
      <Box className="currencies-section">
        <Box className="currencies-wrap">
          <Box className="embla">
            <Box className="embla__viewport" ref={emblaRef}>
              <Box className="embla__container">
                {currenciesTextContent.currenciesImageContent.map((image, index) => (
                  <Box className="embla__slide" key={`${image.imageSrc}=${index}`}>
                    <Box className="logo-img-box">
                      <img src={image.imageSrc} alt="Currency Logo" />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </CurrenciesWrapper>
  );
};

export default CurrenciesSection;
