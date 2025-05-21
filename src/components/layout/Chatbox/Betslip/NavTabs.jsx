import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import CustomButtonTabs from '../../../Common_UI/CustomButtonTabs/CustomButtonTabs';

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
    <CustomButtonTabs
      tabs={[
        { label: 'Single', value: 0 },
        { label: 'Multi', value: 1, disabled: isSingleBet },
        { label: 'Open Bets', value: 2, disabled: !isSingleBet },
      ]}
      defaultValue={value}
      onChange={handleTabChange}
      useButtonTabs
    />
  );
};

export default NavTabs;
