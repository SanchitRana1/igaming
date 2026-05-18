import React from 'react';
import { useSelector } from 'react-redux';
import { Typography } from '@mui/material';
import { oddsConverter } from '../../../helpers/helper';

const OutcomeValue = ({ oddValue }) => {
  const selectedOddFormate = useSelector((state) => state.sportsbook.setting.selectedOddFormate);
  const oddConverted = oddsConverter(oddValue, selectedOddFormate);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return (
    <Typography component="span" className="odds-value-text" fontWeight="bold">
      {oddConverted}
    </Typography>
  );
};

export default OutcomeValue;
