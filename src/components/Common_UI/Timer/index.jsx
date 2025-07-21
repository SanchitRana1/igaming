import React from 'react';
import { Box, Typography } from '@mui/material';
import TimerWrapper from './style';

const Timer = ({ days, hours, minutes, seconds }) => {
  console.log();

  return (
    <TimerWrapper className="timer-wrapper">
      <Box className="timer-wrap">
        <Box className="timer-box">
          {days && (
            <Box className="timer-digit-box">
              <Typography variant="h5" className="digit-text">
                {days}
              </Typography>
              <Typography variant="h6" className="digit-label-text">
                Days
              </Typography>
            </Box>
          )}

          {hours && (
            <Box className="timer-digit-box">
              <Typography variant="h5" className="digit-text">
                {hours}
              </Typography>
              <Typography variant="h6" className="digit-label-text">
                Hour
              </Typography>
            </Box>
          )}

          {minutes && (
            <Box className="timer-digit-box">
              <Typography variant="h5" className="digit-text">
                {minutes}
              </Typography>
              <Typography variant="h6" className="digit-label-text">
                Min.
              </Typography>
            </Box>
          )}

          {seconds && (
            <Box className="timer-digit-box">
              <Typography variant="h5" className="digit-text">
                {seconds}
              </Typography>
              <Typography variant="h6" className="digit-label-text">
                Sec.
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    </TimerWrapper>
  );
};

export default Timer;
