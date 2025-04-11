import React from 'react';
import { useSelector } from 'react-redux';
import { oddConvertor } from '../../../../helpers/sportsBookHelper';

const OutcomeValue = ({ oddValue }) => {
  const oddFormat = useSelector((state) => state.UI.oddFormat);
  const oddConverted = oddConvertor(oddFormat, oddValue);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{oddConverted || ''}</>;
};

export default OutcomeValue;
