import { Box, Typography } from '@mui/material';
import React from 'react';
import TotalOdds from './TotalOdds';
import TotalWageredAmount from './TotalWageredAmount';
import PotentialWin from './PottentialWin';

const BetslipAmount = () => (
  <>
    <Box className="text-box">
      <Typography component="span" className="text-left">
        Total Stake
      </Typography>
      <TotalWageredAmount />
    </Box>

    <Box className="text-box">
      <Typography component="span" className="text-left">
        Est. Payout
      </Typography>
      <PotentialWin />
    </Box>

    <TotalOdds />
  </>
);

export default BetslipAmount;
