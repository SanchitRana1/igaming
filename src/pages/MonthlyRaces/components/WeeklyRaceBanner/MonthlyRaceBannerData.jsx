import React from 'react';
import { Box, Typography } from '@mui/material';
import Timer from '../../../../components/Common_UI/Timer';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const WeeklyRaceBannerData = () => {
  console.log();

  return (
    <Box className="weekly-race-banner-data-wrap">
      <Box className="weekly-race-banner-data-box">
        <Box className="title-text-box">
          <Typography variant="h2" className="amount-text">
            $100K
          </Typography>
          <Typography variant="h2" className="title-text">
            Monthly Race
          </Typography>
        </Box>

        <Box className="btn-box">
          <CustomButton buttonType="primary">Weekly</CustomButton>
          <CustomButton buttonType="secondary">Monthly</CustomButton>
        </Box>
      </Box>

      <Box className="race-timer-box">
        <Typography component="label" className="label-text">
          Race resets in:
        </Typography>
        <Timer days="02" hours="31" minutes="01" seconds="11" />
      </Box>
    </Box>
  );
};

export default WeeklyRaceBannerData;
