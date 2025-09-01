import React from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import RewardsBannerWrapper from './style';

const RewardsBanner = () => {
  const bgImgSrc = '/assets/images/stock-images/rewards-banner-img.webp';
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));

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
              {isMobileScreen ? null : (
                <Typography component="p" className="para-text">
                  Unlock a world of exciting rewards with our daily, weekly, and monthly bonus offers. The more you
                  play, the more you earn! Climb your way up the VIP ladder to gain access to exclusive perks, special
                  prizes, and premium experiences reserved just for our most loyal players.
                </Typography>
              )}
              <CustomButton buttonType="primary">Join Now</CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </RewardsBannerWrapper>
  );
};

export default RewardsBanner;
