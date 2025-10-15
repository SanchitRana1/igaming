import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import {
  addOddToBetslip,
  clearOdds,
  setOpenBetSlip,
  setTabValue,
  setBetType,
} from '../../../../redux-saga/sportsbook/betslip/betslip.redux';

const ReuseBtn = () => {
  const dispatch = useDispatch();
  const recentBets = useSelector((state) => state.sportsbook.betslip.recentBets || []);

  const handleReuse = () => {
    if (!recentBets || recentBets.length === 0) return;
    dispatch(clearOdds());
    recentBets.forEach((bet) => {
      dispatch(addOddToBetslip({ betDetails: bet }));
    });
    dispatch(setOpenBetSlip(true));
    if (recentBets.length > 1) {
      // enable combo mode and open multi tab
      dispatch(setBetType({ isCombo: true }));
      dispatch(setTabValue(1));
    } else {
      dispatch(setTabValue(0));
    }
  };

  return (
    <CustomButton buttonType="textButton" disabled={!recentBets || !recentBets.length} onClick={handleReuse}>
      Reuse Slip
    </CustomButton>
  );
};

export default ReuseBtn;
