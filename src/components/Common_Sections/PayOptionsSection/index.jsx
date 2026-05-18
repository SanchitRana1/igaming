import React from 'react';
import { Avatar, AvatarGroup, Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import payOptionsContent from './constant';
import PayOptionsWrapper from './style';

const PayOptionsSection = () => {
  const { t } = useTranslation();
  const { titleText, subtitleText, payOptionImgs, currencyImgs } = payOptionsContent(t);

  return (
    <PayOptionsWrapper className="pay-options-wrapper">
      <Box className="pay-options-section">
        <Box className="pay-options-wrap">
          <Box className="pay-options-box">
            <Box className="text-box">
              <Typography variant="h5" className="title-text">
                {titleText}
              </Typography>
              <Typography variant="h6" className="subtitle-text">
                {subtitleText}
              </Typography>
            </Box>

            <Box className="pay-logo-img-wrap">
              {payOptionImgs.map((imgSrc, index) => (
                <Box className="pay-logo-img-box" key={`pay-option-${index}`}>
                  <img src={imgSrc} alt={`Pay Option ${index + 1}`} />
                </Box>
              ))}
            </Box>

            <Box className="currency-logo-img-wrap">
              <AvatarGroup max={7} className="currency-logo-img-box">
                {currencyImgs.map((imgSrc, index) => (
                  <Avatar key={`currency-option-${index}`} src={imgSrc} alt={`Currency Option ${index + 1}`} />
                ))}
              </AvatarGroup>
            </Box>
          </Box>
        </Box>
      </Box>
    </PayOptionsWrapper>
  );
};

export default PayOptionsSection;
