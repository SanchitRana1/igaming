import React from 'react';
import { Box, Typography } from '@mui/material';
import LeaderboardBannerWrapper from './style';

const LeaderboardBanner = () => {
  const bgImgSrc = '/assets/images/stock-images/leaderboard-banner-bg-img-01.webp';
  const brandLogoImg = '/assets/images/stock-images/brand-logo-white.webp';

  return (
    <LeaderboardBannerWrapper className="leaderboard-banner-wrapper">
      <Box className="leaderboard-banner-section">
        <Box className="leaderboard-banner-wrap">
          <Box className="leaderboard-banner-box">
            <Box className="bg-img-box" sx={{ backgroundImage: `url(${bgImgSrc})` }} />
            <Box className="text-box">
              <img src={`${brandLogoImg}`} alt="Brand Logo" className="brand-logo-img" />

              <Typography variant="h2" className="title-text">
                Leaderboard
              </Typography>
              <Typography variant="h6" className="subtitle-text">
                Betski XP Rush - Climb the Rank for the Token Drop!
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </LeaderboardBannerWrapper>
  );
};

export default LeaderboardBanner;
