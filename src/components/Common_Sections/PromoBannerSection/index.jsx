import React from 'react';
import { Box, Typography } from '@mui/material';
import PromoBannerWrapper from './style';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const PromoBannerSection = ({ cardContent = [] }) => {
  console.log();

  return (
    <PromoBannerWrapper>
      <Box className="promo-banner-section">
        <Box className="promo-banner-wrap">
          <Box className="promo-banner-box">
            {cardContent.length > 0 && (
              <Box className="promo-cards-grid">
                {cardContent.map((card, index) => (
                  <Box className="promo-card" key={card.id || index}>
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
                        <CustomButton buttonType="textButton">
                          {card.textBtnText}
                        </CustomButton>
                      )}
                      {card.btnText && (
                        <CustomButton buttonType="outlineButton">
                          {card.btnText}
                        </CustomButton>
                      )}
                    </Box>

                    {card.bannerImg && (
                      <Box className="img-box">
                        <img src={card.bannerImg} alt={card.titleText || 'Promo Banner'} />
                      </Box>
                    )}
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PromoBannerWrapper>
  );
};

export default PromoBannerSection;
