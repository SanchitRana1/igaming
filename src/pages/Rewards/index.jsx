import React from 'react';
import { Box } from '@mui/material';
import RewardsBanner from './components/RewardsBanner';
import Bonuses from './components/Bonuses';
import DailyRewards from './components/DailyRewards';
import VIPBonus from './components/VIPBonus';
import RedeemCode from './components/RedeemCode';
import ClaimedRewards from './components/ClaimedRewards';
import RewardsWrapper from './style';

const RewardsPage = () => (
  <RewardsWrapper className="rewards-wrapper">
    <Box className="rewards-page-wrap">
      <Box className="rewards-section">
        <Box className="rewards-wrap">
          <RewardsBanner />
          <DailyRewards />
          <RedeemCode />
          <Bonuses />
          <VIPBonus />
          <ClaimedRewards />
        </Box>
      </Box>
    </Box>
  </RewardsWrapper>
);

export default RewardsPage;
