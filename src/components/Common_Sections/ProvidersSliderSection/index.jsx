import React from 'react';
import { Box, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { useTranslation } from 'react-i18next';
import ProvidersSliderWrapper from './style';
// import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import { NextButton, PrevButton, usePrevNextButtons } from './components/EmblaArrowButtons';
// import providersSliderTextContent from './constant';
import ProviderIcon from '../../../assets/icons/Provider';
import useFetchProviders from './hooks/useFetchProviders';

const ProvidersSliderSection = ({
  headingIcon = <ProviderIcon />,
  heading = 'provider',
  // viewAllBtnText = providersSliderTextContent.viewAllBtnText,
  // providersSlider = providersSliderTextContent.providersSlider,
}) => {
  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });
  const { t } = useTranslation();

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      // slidesToScroll: 'auto',
      align: 'start',
      loop: false,
      dragFree: true,
    },
    [wheelGesturePlugin]
  );
  const headingText = t(heading) || '';
  const { providersSlider } = useFetchProviders();
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);

  return (
    <ProvidersSliderWrapper className="providers-slider-wrapper">
      <Box className="providers-slider-section">
        <Box className="providers-slider-wrap">
          <Box className="providers-slider-box">
            {providersSlider.length > 0 && (
              <>
                <Box className="heading-wrap">
                  {headingText && (
                    <Box className="heading-text-box">
                      <Box className="icon-box">{headingIcon}</Box>
                      <Typography variant="h2" className="heading-text">
                        {headingText}
                      </Typography>
                    </Box>
                  )}

                  <Box className="heading-btn-box">
                    {/* {viewAllBtnText && <CustomButton buttonType="textButton">{viewAllBtnText}</CustomButton>} */}

                    <Box className="slider-btn-box">
                      <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
                      <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
                    </Box>
                  </Box>
                </Box>

                <Box className="embla">
                  <Box className="embla__viewport" ref={emblaRef}>
                    <Box className="embla__container">
                      {providersSlider.map((providerCard, index) => (
                        <Box className="embla__slide" key={providerCard.id || index}>
                          {providerCard.providerCardContent}
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Box>
    </ProvidersSliderWrapper>
  );
};

export default ProvidersSliderSection;
