import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@mui/material';
// import { CloseXIcon } from '../../../../assets/icons';
import { clearOdds } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';

const ClearBtn = () => {
  const dispatch = useDispatch();
  const bets = useSelector((state) => state.sportsbook.betslip.bets);

  const onClickClearBetsBtn = () => {
    dispatch(clearOdds());
  };

  return (
    <Button disabled={!bets.length} onClick={onClickClearBetsBtn} endIcon="CloseXIcon" className="clear-btn">
      Clear
    </Button>
  );
};

export default ClearBtn;
