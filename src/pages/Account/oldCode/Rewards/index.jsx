import React from 'react';
import { Box, Typography } from '@mui/material';
import { ProfileWrapper } from '../style';
import RewardsWrapper from './style';

const Rewards = () => (
  <ProfileWrapper>
    <RewardsWrapper>
      <Box className="no-reward-box">
        <Typography variant="body1" className="label-text">
          Rewards will appear here when available
        </Typography>
        <Box className="img-box">
          <img src="/assets/images/stock-images/reward-img.png" alt="Reward" />
        </Box>
      </Box>
    </RewardsWrapper>
  </ProfileWrapper>
);

export default Rewards;
