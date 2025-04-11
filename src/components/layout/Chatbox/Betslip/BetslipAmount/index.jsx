import { Box, Typography } from '@mui/material';
import React from 'react';
import TotalOdds from './TotalOdds';
import TotalWageredAmount from './TotalWageredAmount';
import PotentialWin from './PottentialWin';

const BetslipAmount = () => (
  <Box className="text-box">
    <Typography variant="subtitle1" className="text-1">
      Total Bet
    </Typography>
    <TotalWageredAmount />
    <Typography variant="subtitle1" className="text-1">
      Potential Win
    </Typography>
    <PotentialWin />
    <TotalOdds />
  </Box>
);

export default BetslipAmount;
