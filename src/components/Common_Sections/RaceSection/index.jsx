import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import RaceWrapper from './style';
import { formatCurrency } from '../../../helpers/helper';

const RaceSection = ({ title, amount = 20000, buttonText, customText }) => {
  const { t } = useTranslation();
  console.log();

  return (
    <RaceWrapper className="race-wrapper">
      <Box className="race-box">
        <Box className="img-box">
          <img src="/assets/images/stock-images/betski-trophy.webp" alt="Img" />
        </Box>
        <Box className="text-box">
          <Typography variant="h5" className="title-text">
            {/* ${amount}$ {formatCurrency(amount, 2)} */}
            {customText || `$${formatCurrency(amount, 2)}`}
          </Typography>
          <Typography variant="h6" className="subtitle-text">
            {title}
          </Typography>
        </Box>
        {/* <Typography component="span" className="time-counter"> */}
        {buttonText && (
          <Typography component="span" className={`time-counter ${buttonText === t('live') ? 'active' : ''}`}>
            {/* 3 Days */}
            {buttonText}
          </Typography>
        )}
      </Box>
    </RaceWrapper>
  );
};

export default RaceSection;
