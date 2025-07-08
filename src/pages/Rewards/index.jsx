import React from 'react';
import { Box, Typography } from '@mui/material';
import RewardsWrapper from './style';
import RewardsBanner from './components/RewardsBanner';
import Bonuses from './components/Bonuses';
import DailyRewards from './components/DailyRewards';
import VIPBonus from './components/VIPBonus';

const claimedRewardTypes = [
  'Total Rewarded',
  'Instant Rakeback',
  'Daily Bonuses',
  'Weekly Bonuses',
  'Monthly Bonuses',
  'Rankup Bonuses',
];

const RewardsPage = () => (
  <RewardsWrapper className="rewards-wrapper">
    <Box className="rewards-page-wrap">
      <Box className="rewards-section">
        <Box className="rewards-wrap">
          <RewardsBanner />
          <Bonuses />
          <VIPBonus />
          <DailyRewards />

          {/* Redeem Code Box */}
          <Box className="redeem-code-box">
            <input type="text" placeholder="Redeem your bonus here." className="input" />
            <Box className="redeem-btn">🎁 Redeem Code</Box>
          </Box>

          {/* Claimed Rewards */}
          <Typography className="section-title">Claimed Rewards</Typography>
          <Box className="claimed-rewards-grid">
            {claimedRewardTypes.map((label) => (
              <Box key={label} className="claimed-card">
                <Typography className="claimed-label">{label}</Typography>
                <Typography variant="h6">$0.00</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  </RewardsWrapper>
);

export default RewardsPage;
