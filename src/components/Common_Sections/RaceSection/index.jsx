import React from 'react';
import { Box, Typography } from '@mui/material';
import RaceWrapper from './style';
import sideNavBarContent from '../../layout/SideNavbar/constant';

const RaceSection = () => {
  console.log();

  return (
    <RaceWrapper className="race-wrapper">
      <Box className="race-box">
        <Box className="img-box">
          <img src={sideNavBarContent.dashboardImg} alt="Img" />
        </Box>
        <Box className="text-box">
          <Typography variant="h5" className="title-text">
            $20,000
          </Typography>
          <Typography variant="h6" className="subtitle-text">
            Weekly Raffle
          </Typography>
        </Box>

        <Typography component="span" className="time-counter">
          3 Days
        </Typography>
      </Box>
    </RaceWrapper>
  );
};

export default RaceSection;
