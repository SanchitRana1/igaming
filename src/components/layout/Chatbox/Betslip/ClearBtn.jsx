import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
// import { CloseXIcon } from '../../../../assets/icons';
import { clearOdds } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';

const ClearBtn = () => {
  const dispatch = useDispatch();
  const bets = useSelector((state) => state.sportsbook.betslip.bets);

  const onClickClearBetsBtn = () => {
    dispatch(clearOdds());
  };

  return (
    <CustomButton buttonType="textButton" disabled={!bets.length} onClick={onClickClearBetsBtn}>
      Clear All
    </CustomButton>
  );
};

export default ClearBtn;
