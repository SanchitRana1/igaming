import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import { Box } from '@mui/material';
import Bets from './Bets';
import BetPlaced from './BetPlaced';

const BetslipContent = ({ tabValue = 0, isCombo }) => {
  const betPlaced = useSelector((state) => state.sportsbook.betslip.betPlaced);
  const boxRef = useRef();

  return betPlaced ? (
    <BetPlaced />
  ) : (
    <Box className="bet-slip-body-inner">
      <Bets isCombo={isCombo} tabValue={tabValue} boxRef={boxRef} />
    </Box>
  );
};

export default BetslipContent;
