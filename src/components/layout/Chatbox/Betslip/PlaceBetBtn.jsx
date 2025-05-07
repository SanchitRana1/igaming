import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { placeBetStart } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';

const PlaceBetBtn = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const loading = useSelector((state) => state.sportsbook.betslip.loading);
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const bets = useSelector((state) => state.sportsbook.betslip.bets);

  const handlePlaceBet = () => {
    if (!isLoggedIn) {
      dispatch(toggleLoginModal());
      return;
    }
    dispatch(placeBetStart());
  };

  return (
    <CustomButton
      buttonType="primary"
      fullWidth
      disabled={!isLoggedIn ? false : loading || !bets.length}
      onClick={handlePlaceBet}
    >
      {loading ? <CircularProgress /> : !isLoggedIn ? t('LOGIN_SIGNUP.LOGIN') : t('SBhome.PLACE_BET')}
    </CustomButton>
  );
};

export default PlaceBetBtn;
