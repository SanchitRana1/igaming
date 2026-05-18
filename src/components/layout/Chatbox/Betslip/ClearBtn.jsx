import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
// import { CloseXIcon } from '../../../../assets/icons';
import {
  clearBetPlacedSuccess,
  clearOdds,
  clearRecentBets,
} from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { clearMyBets } from '../../../../redux-saga/sportsbook/myBets/myBets.redux';

const ClearBtn = ({ tabValue }) => {
  const dispatch = useDispatch();
  const bets = useSelector((state) => state.sportsbook.betslip.bets);
  const { openBets } = useSelector((state) => state.sportsbook.myBets);
  const recentBets = useSelector((state) => state.sportsbook.betslip.recentBets || []);
  const betsData = tabValue === 2 ? openBets : bets && bets.length > 0 ? bets : recentBets;
  const onClickClearBetsBtn = () => {
    dispatch(clearBetPlacedSuccess(false));
    if (tabValue === 2) {
      dispatch(clearMyBets());
    } else {
      dispatch(clearOdds());
      // also clear recent bets when user clears the betslip
      dispatch(clearRecentBets());
    }
  };
  const { t } = useTranslation();

  return (
    <CustomButton buttonType="textButton" disabled={!betsData.length} onClick={onClickClearBetsBtn}>
      {t('clearAll')}
    </CustomButton>
  );
};

export default ClearBtn;
