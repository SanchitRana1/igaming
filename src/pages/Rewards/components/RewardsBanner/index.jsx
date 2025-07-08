import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import RewardsBannerWrapper from './style';

const RewardsBanner = () => {
  const bgImgSrc = '/assets/images/stock-images/rewards-banner-img.webp';

  return (
    <RewardsBannerWrapper className="rewards-banner-wrapper">
      <Box className="rewards-banner-section">
        <Box className="rewards-banner-wrap">
          <Box className="rewards-banner-box">
            <Box className="bg-img-box" sx={{ backgroundImage: `url(${bgImgSrc})` }} />
            <Box className="text-box">
              <Typography variant="h2" className="title-text">
                Rewards & Bonuses
              </Typography>
              <Typography component="p" className="para-text">
                Earn exciting rewards with daily, weekly, and monthly bonuses. Climb the VIP ladder for exclusive
                prizes.
              </Typography>

              <CustomButton buttonType="primary">Join Now</CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </RewardsBannerWrapper>
  );
};

export default RewardsBanner;
