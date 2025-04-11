import { Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import CurrencyIcon from '../../../../UI-kit/CurrencyIcon';

const PotentialWin = () => {
  const potentialWin = useSelector((state) => state.sportsbook.betslip.potentialWin);

  return (
    <Typography variant="subtitle2" className="text-2">
      &nbsp;
      <CurrencyIcon />
      &nbsp;{Number(potentialWin)?.toFixed(9) || 0}
    </Typography>
  );
};

export default PotentialWin;
