import { Box, Card, CardContent, LinearProgress, SvgIcon, Typography } from '@mui/material';
import React from 'react';
import { CalendarIcon } from '@mui/x-date-pickers';
import LockIcon from '../../assets/icons/Lock';
import notify from '../../helpers/notify.helpers';

const UserBonusSection = () => {
  const claim = () => {
    notify('ERROR', 'Section Under Development!');
  };
  return (
    <Card className="bonus-card">
      <CardContent>
        <Box className="bonus-progress-box">
          <Box className="text-box">
            <Typography variant="subtitle1">
              <CalendarIcon /> Daily Bonus
            </Typography>
            <Typography variant="button" className="text-btn" onClick={() => claim()}>
              Claim
            </Typography>
          </Box>
          <LinearProgress variant="determinate" value={100} />
          <Box className="text-box">
            <Typography variant="body1">Available</Typography>
            <Typography variant="body1">Now</Typography>
          </Box>
        </Box>
      </CardContent>

      <CardContent>
        <Box className="bonus-progress-box">
          <Box className="text-box">
            <Typography variant="subtitle1">
              <CalendarIcon /> Weekly Bonus
            </Typography>
            <SvgIcon component="div" className="lock-icon">
              <LockIcon />
            </SvgIcon>
          </Box>
          <LinearProgress variant="determinate" value={75} />
          <Box className="text-box">
            <Typography variant="body1">Available in</Typography>
            <Typography variant="body1">2d 7h 14m</Typography>
          </Box>
        </Box>
      </CardContent>

      <CardContent>
        <Box className="bonus-progress-box">
          <Box className="text-box">
            <Typography variant="subtitle1">
              <CalendarIcon /> Monthly Bonus
            </Typography>
            <SvgIcon component="div" className="lock-icon">
              <LockIcon />
            </SvgIcon>
          </Box>
          <Box className="text-box">
            <Typography variant="body1" className="unlocked-level-text">
              Unlocked at Platinum Level
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default UserBonusSection;
