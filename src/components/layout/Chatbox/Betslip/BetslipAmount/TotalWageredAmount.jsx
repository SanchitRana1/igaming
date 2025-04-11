import { Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import CurrencyIcon from '../../../../UI-kit/CurrencyIcon';

const TotalWageredAmount = () => {
  const totalWageredAmount = useSelector((state) => state.sportsbook.betslip.totalWageredAmount);

  return (
    <Typography variant="subtitle2" className="text-2">
      &nbsp;
      <CurrencyIcon />
      &nbsp;{Number(totalWageredAmount)?.toFixed(9) || 0}
    </Typography>
  );
};

export default TotalWageredAmount;
