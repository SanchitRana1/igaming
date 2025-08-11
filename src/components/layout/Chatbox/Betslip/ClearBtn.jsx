import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
// import { CloseXIcon } from '../../../../assets/icons';
import { clearBetPlacedSuccess, clearOdds } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { clearMyBets } from '../../../../redux-saga/sportsbook/myBets/myBets.redux';

const ClearBtn = ({ tabValue }) => {
  const dispatch = useDispatch();
  const bets = useSelector((state) => state.sportsbook.betslip.bets);
  const { openBets } = useSelector((state) => state.sportsbook.myBets);

  const betsData = tabValue === 2 ? openBets : bets;
  const onClickClearBetsBtn = () => {
    dispatch(clearBetPlacedSuccess(false));
    dispatch(tabValue === 2 ? clearMyBets() : clearOdds());
  };

  return (
    <CustomButton buttonType="textButton" disabled={!betsData.length} onClick={onClickClearBetsBtn}>
      Clear All
    </CustomButton>
  );
};

export default ClearBtn;
