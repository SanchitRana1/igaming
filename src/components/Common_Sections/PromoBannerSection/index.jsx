import React from 'react';
import { Box, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import Autoplay from 'embla-carousel-autoplay';
import PromoBannerWrapper from './style';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const PromoBannerSection = ({ cardContent = [] }) => {
  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const [emblaRef] = useEmblaCarousel(
    {
      align: 'start',
      loop: true,
    },
    [
      Autoplay({
        playOnInit: true,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        delay: 3000,
      }),
      wheelGesturePlugin,
    ]
  );

  return (
    <PromoBannerWrapper className="promo-banner-wrapper">
      <Box className="promo-banner-section">
        <Box className="promo-banner-wrap">
          <Box className="promo-banner-box">
            {cardContent.length > 0 && (
              <Box className="embla">
                <Box className="embla__viewport" ref={emblaRef}>
                  <Box className="embla__container">
                    {cardContent.map((card, index) => (
                      <Box className="embla__slide" key={card.id || index}>
                        <Box className="promo-card">
                          {(card.labelText || card.titleText || card.paraText || card.textBtnText || card.btnText) && (
                            <Box className="text-box">
                              {card.labelText && (
                                <Typography component="span" className="label-text">
                                  {card.labelText}
                                </Typography>
                              )}
                              {card.titleText && (
                                <Typography variant="h6" className="title-text">
                                  {card.titleText}
                                </Typography>
                              )}
                              {card.paraText && (
                                <Typography component="h6" className="para-text">
                                  {card.paraText}
                                </Typography>
                              )}
                              {card.textBtnText && (
                                <CustomButton buttonType="textButton">{card.textBtnText}</CustomButton>
                              )}
                              {card.btnText && <CustomButton buttonType="outlineButton">{card.btnText}</CustomButton>}
                            </Box>
                          )}

                          {card.cardContentImg && (
                            <Box className="img-box">
                              <img src={card.cardContentImg} alt={card.titleText || 'Promo Banner'} />
                            </Box>
                          )}

                          {card.bannerImg && (
                            <Box className="banner-img-box">
                              <img src={card.bannerImg} alt={card.titleText || 'Promo Banner'} />
                            </Box>
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PromoBannerWrapper>
  );
};

export default PromoBannerSection;
