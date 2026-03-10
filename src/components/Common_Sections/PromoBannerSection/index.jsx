import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import Autoplay from 'embla-carousel-autoplay';
import PromoBannerWrapper from './style';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const PromoBannerSection = ({ cardContent = [] }) => {
  const navigate = useNavigate();

  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const handleBannerClick = (redirectUrl) => {
    if (redirectUrl) {
      navigate(redirectUrl);
    }
  };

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
                            <Box
                              className="img-box"
                              onClick={() => handleBannerClick(card.redirectUrl)}
                              style={{ cursor: card.redirectUrl ? 'pointer' : 'default' }}
                            >
                              <img src={card.cardContentImg} alt={card.titleText || 'Promo Banner'} />
                            </Box>
                          )}

                          {card.bannerImg && (
                            <Box
                              className="banner-img-box"
                              onClick={() => handleBannerClick(card.redirectUrl)}
                              style={{ cursor: card.redirectUrl ? 'pointer' : 'default' }}
                            >
                              <img
                                src={card.bannerImg}
                                alt={card.titleText || 'Promo Banner'}
                                onError={(e) => {
                                  const fallback = card.bannerImg.replace(/-[a-z]{2}(\.[\w]+)$/, '-en$1');
                                  if (fallback !== e.target.src) e.target.src = fallback;
                                }}
                              />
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
