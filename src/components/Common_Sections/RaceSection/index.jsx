import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import RaceWrapper from './style';
import { formatCurrency, getTimeLeft } from '../../../helpers/helper';

const RaceSection = ({ title, amount = 20000, buttonText, customText, endDate, type, showTimer = false }) => {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(endDate));
  const formattedCountdown = useMemo(() => {
    if (!timeLeft) return '';

    const { days, hours, minutes, seconds } = timeLeft;

    if (days > 0) {
      return `${days}${t('d')} ${hours}${t('h')}`;
    }

    if (hours > 0) {
      return `${hours}${t('h')} ${minutes}${t('m')}`;
    }

    return `${minutes}${t('m')} ${seconds}${t('s')}`;
  }, [timeLeft, t]);

  const displayText = showTimer && endDate ? formattedCountdown : buttonText || t('comingSoon');

  useEffect(() => {
    if (!endDate) return undefined;

    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(endDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [endDate, type]);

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
        {/* {buttonText && (
          <Typography component="span" className={`time-counter ${buttonText === t('live') ? 'active' : ''}`}>
            {buttonText}
          </Typography>
        )} */}
        <Typography component="span" className={`time-counter ${!endDate && buttonText === t('live') ? 'active' : ''}`}>
          {displayText}
        </Typography>
      </Box>
    </RaceWrapper>
  );
};

export default RaceSection;
