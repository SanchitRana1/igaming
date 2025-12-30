import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import Bets from './Bets';
import BetPlaced from './BetPlaced';

const BetslipContent = ({ tabValue = 0, isCombo }) => {
  const betPlaced = useSelector((state) => state.sportsbook.betslip.betPlaced);
  const boxRef = useRef();

  return betPlaced ? <BetPlaced /> : <Bets isCombo={isCombo} tabValue={tabValue} boxRef={boxRef} />;
};

export default BetslipContent;
