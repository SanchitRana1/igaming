/* eslint-disable array-bracket-spacing */
import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import useEmblaCarousel from 'embla-carousel-react';
import { ProvidersSliderWrapper } from './style';
import ProviderCard from '../ProviderCard/ProviderCard';
import HeadingProvidersSlider from './HeadingProvidersSlider';
import useCasinoProvider from '../../../hooks/useCasinoProvider';

const ProvidersSlider = () => {
  const providers = useCasinoProvider();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: false,
      dragFree: true,
      containScroll: 'trimSnaps',
    },
    [WheelGesturesPlugin()]
  );

  useEffect(() => {
    if (emblaApi) {
      // console.log(emblaApi.slideNodes()); // Access API
    }
  }, [emblaApi]);

  return (
    <ProvidersSliderWrapper>
      <Box className="games-slider-wrap">
        <Box className="game-slider-box">
          <HeadingProvidersSlider headingName="Providers" />
          <Box className="embla" ref={emblaRef}>
            <Box className="embla__container">
              {providers.map(({ casinoProviderId, thumbnailUrl, uptProviderImage, name }) => (
                // eslint-disable-next-line react/no-array-index-key
                <Box className="embla__slide" key={casinoProviderId}>
                  <ProviderCard providerImg={uptProviderImage || thumbnailUrl} providerName={name || ''} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </ProvidersSliderWrapper>
  );
};

export default ProvidersSlider;
