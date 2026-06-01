import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import TimerWrapper from './style';

const Timer = ({ days = 0, hours = 0, minutes = 0, seconds = 0 }) => {
  const { t } = useTranslation();

  const format = (val) => String(val).padStart(2, '0');

  const timeUnits = [
    {
      value: days,
      label: t('days').toLocaleUpperCase(),
    },
    {
      value: hours,
      label: t('hours').toLocaleUpperCase(),
    },
    {
      value: minutes,
      label: t('minutes').toLocaleUpperCase(),
    },
    {
      value: seconds,
      label: t('seconds').toLocaleUpperCase(),
    },
  ];

  return (
    <TimerWrapper className="timer-wrapper">
      <Box className="timer-wrap">
        <Box className="timer-box">
          {timeUnits.map((unit, index) => (
            <Box key={index} className="timer-digit-box">
              <Typography variant="h5" className="digit-text">
                {format(unit.value)}
              </Typography>

              <Typography variant="h6" className="digit-label-text">
                {unit.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </TimerWrapper>
  );
};

export default Timer;
