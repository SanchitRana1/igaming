import React from 'react';
import './CurrenciesStyle.scss';
import { Box } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';
import currenciesTextContent from './constant/index';

const CurrenciesSection = () => {
  const [emblaRef] = useEmblaCarousel(
    {
      slidesToScroll: 'auto',
      align: 'start',
      loop: true,
    },
    [AutoScroll({ playOnInit: true, stopOnInteraction: false, speed: 1.5, startDelay: 0 })]
  );

  return (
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
  );
};

export default CurrenciesSection;
