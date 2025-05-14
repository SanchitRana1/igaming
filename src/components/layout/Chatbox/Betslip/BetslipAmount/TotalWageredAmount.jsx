import { Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import CurrencyName from '../../../../UI-kit/CurrencyIcon';

const TotalWageredAmount = () => {
  const totalWageredAmount = useSelector((state) => state.sportsbook.betslip.totalWageredAmount);

  return (
    <Typography component="span" className="text-right">
      <CurrencyName sx={{ height: 'unset', padding: '0' }} />
      {Number(totalWageredAmount)?.toFixed(9) || 0}
    </Typography>
  );
};

export default TotalWageredAmount;
