import React from 'react';
import { useSelector } from 'react-redux';
import { Typography } from '@mui/material';
import { oddConvertor } from '../../../helpers/sportsBookHelper';

const OutcomeValue = ({ oddValue }) => {
  const oddFormat = useSelector((state) => state.UI.oddFormat);
  const oddConverted = oddConvertor(oddFormat, oddValue);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return (
    <Typography component="span" className="odds-value-text" fontWeight="bold">
      {oddConverted}
    </Typography>
  );
};

export default OutcomeValue;
