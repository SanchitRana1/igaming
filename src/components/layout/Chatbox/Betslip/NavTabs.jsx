import { Tab, Tabs } from '@mui/material';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';

const NavTabs = ({ value, handleTabChange }) => {
  const bets = useSelector(
    (state) => state.sportsbook.betslip.bets,
    (oldBets, newBets) => oldBets?.length === newBets.length
  );
  const isSingleBet = bets.length < 2;

  useEffect(() => {
    if (isSingleBet) {
      handleTabChange('_', 0);
    }
  }, [bets.length, handleTabChange, isSingleBet]);

  return (
    <Tabs value={value} onChange={handleTabChange} aria-label="basic tabs example" variant="fullWidth">
      <Tab label="Single" />
      <Tab disabled={isSingleBet} label="Combo" />
      <Tab label="Open Bets" />
    </Tabs>
  );
};

export default NavTabs;
