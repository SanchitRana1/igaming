import { Tab, Tabs } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBetType } from '../../../redux-saga/sportsbook/betslip/betslip.redux';

const BetslipTabs = () => {
  const dispatch = useDispatch();
  const bets = useSelector(
    (state) => state.sportsbook.betslip.bets,
    (oldBets, newBets) => oldBets?.length === newBets.length
  );
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  const isSingleBet = bets.length < 2;

  const handleTabChange = (_, newValue) => {
    dispatch(setBetType({ isCombo: newValue === 1 }));
  };

  return (
    <Tabs
      scrollButtons={false}
      value={isCombo ? 1 : 0}
      onChange={handleTabChange}
      aria-label="scrollable force tabs example"
    >
      <Tab label="Single" />
      <Tab disabled={isSingleBet} label="Combo" />
    </Tabs>
  );
};

export default BetslipTabs;
