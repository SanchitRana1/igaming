import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import {
  addOddToBetslip,
  clearOdds,
  clearRecentBets,
  setOpenBetSlip,
  setTabValue,
  setBetType,
} from '../../../../redux-saga/sportsbook/betslip/betslip.redux';

const ReuseBtn = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const recentBets = useSelector((state) => state.sportsbook.betslip.recentBets || []);
  const reuseClicked = useSelector((state) => state.sportsbook.betslip.reuseClicked);

  const handleReuse = () => {
    if (!recentBets || recentBets.length === 0) return;
    const betsToReuse = [...recentBets];
    const isMultiBet = betsToReuse.length > 1;
    dispatch(clearOdds());
    dispatch(clearRecentBets());

    betsToReuse.forEach((bet) => {
      dispatch(addOddToBetslip({ betDetails: bet }));
    });
    if (isMultiBet) {
      dispatch(setBetType({ isCombo: true }));
      dispatch(setTabValue(1));
    } else {
      dispatch(setBetType({ isCombo: false }));
      dispatch(setTabValue(0));
    }

    dispatch(setOpenBetSlip(true));
    dispatch({ type: 'betslip/setReuseClicked', payload: true });
  };

  if (!recentBets || !recentBets.length || reuseClicked) return null;

  return (
    <CustomButton buttonType="textButton" onClick={handleReuse}>
      {t('betDetails.reuseSlip')}
    </CustomButton>
  );
};

export default ReuseBtn;
