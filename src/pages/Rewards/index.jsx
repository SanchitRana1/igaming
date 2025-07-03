import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import RewardsWrapper from './style';

const rewardTypes = ['Instant Rakeback', 'Daily Bonus', 'Weekly Bonus', 'Monthly Bonus'];
const claimedRewardTypes = [
  'Total Rewarded',
  'Instant Rakeback',
  'Daily Bonuses',
  'Weekly Bonuses',
  'Monthly Bonuses',
  'Rankup Bonuses',
];
const imgPath = '/assets/images/stock-images';

const RewardsPage = () => (
  <RewardsWrapper>
    <div className="rewards-page-wrap">
      <div className="rewards-section">
        {/* Header */}
        <Box className="rewards-header">
          <Typography className="header-title">🎁 Rewards & Bonuses</Typography>
          <Typography className="header-subtext">
            Earn exciting rewards with daily, weekly, and monthly bonuses. Climb the VIP ladder for exclusive prizes.
          </Typography>
        </Box>

        {/* Bonuses */}
        <Typography className="section-title">Bonuses</Typography>
        <Box className="bonuses-grid">
          {rewardTypes.map((type) => (
            <Box key={type} className="bonus-card">
              <img src={`${imgPath}/level-chairman.svg`} alt={type} />
              <Typography className="bonus-label">{type}</Typography>
              <Button fullWidth variant="contained">
                Claim Bonus
              </Button>
            </Box>
          ))}
        </Box>

        {/* VIP Bonus */}
        <Box className="vip-bonus-box">
          <Box>
            <Typography variant="h6">VIP 0</Typography>
            <Typography>0 XP / 10 XP until VIP 1</Typography>
            <Box className="vip-progress-bar">
              <Box className="vip-progress-fill" />
            </Box>
            <Typography>Total VIP Bonus Claimed: $0.00</Typography>
            <Button fullWidth>Available at VIP 22</Button>
          </Box>

          <Box>
            <Typography className="vip-highlight">Hit VIP 22 - Your Bonus Buffet Awaits!</Typography>
            <ul>
              <li>Weekly Cashback</li>
              <li>Monthly Cashback</li>
              <li>Sports Weekly Cashback</li>
              <li>Recharge Boost</li>
              <li>Taco Tuesday</li>
            </ul>
          </Box>
        </Box>

        {/* Redeem Code */}
        <Box className="redeem-code-box">
          <input type="text" placeholder="Redeem your bonus here." className="input" />
          <Box className="redeem-btn">🎁 Redeem Code</Box>
        </Box>

        {/* Reward Calendar */}
        <Box className="reward-calendar">
          {[...Array(7)].map((_, i) => (
            <Box key={i} className="calendar-item">
              <img src={`${imgPath}/level-chairman.svg`} alt="Calendar Icon" />
              <Typography>Jul {3 + i}</Typography>
              <Typography variant="caption">$0.00</Typography>
              <Button fullWidth variant="contained" disabled={i !== 0}>
                {i === 0 ? 'Claim' : `${i} Day`}
              </Button>
            </Box>
          ))}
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
      </div>
    </div>
  </RewardsWrapper>
);

export default RewardsPage;
