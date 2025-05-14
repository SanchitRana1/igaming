import { Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import CurrencyName from '../../../../UI-kit/CurrencyIcon';

const PotentialWin = () => {
  const potentialWin = useSelector((state) => state.sportsbook.betslip.potentialWin);

  return (
    <Typography component="span" className="text-right">
      <CurrencyName sx={{ height: 'unset', padding: '0' }} />
      {Number(potentialWin)?.toFixed(9) || 0}
    </Typography>
  );
};

export default PotentialWin;
