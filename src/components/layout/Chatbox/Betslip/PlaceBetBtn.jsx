import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { placeBetStart } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
// import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import useAuthHooks from '../../Header/hooks/useAuthHooks';
import { setModalContent, setOpenAuthPopup } from '../../../../redux-saga/auth/auth.redux';
import { fetchVipUserStart } from '../../../../redux-saga/vip/vip.redux';
import { openErrorToaster } from '../../../../network/interceptors/handlers/toaster.helpers';

const PlaceBetBtn = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const loading = useSelector((state) => state.sportsbook.betslip.loading);
  const { isLoggedIn } = useAuthHooks();
  const bets = useSelector((state) => state.sportsbook.betslip.bets);
  // const activeWallet = useSelector((state) => state.user.activeWallet);
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  const hasSameMatchBetsError = useSelector((state) => state.sportsbook.betslip.hasSameMatchBetsError);
  const hasSgmMixError = useSelector((state) => {
    const allBets = state.sportsbook.betslip.bets || [];
    const hasSgm = allBets.some((b) => b?.isSameGameMulti);
    const hasNonSgm = allBets.some((b) => !b?.isSameGameMulti);
    return state.sportsbook.betslip.isCombo && hasSgm && hasNonSgm;
  });
  const isBetZero = useSelector((state) => {
    const allBets = state.sportsbook.betslip.bets || [];
    if (state.sportsbook.betslip.isCombo) {
      return Number(state.sportsbook.betslip.comboStake) <= 0;
    }
    return allBets.some((b) => Number(b?.stake) <= 0);
  });

  const handlePlaceBet = () => {
    if (!isLoggedIn) {
      dispatch(setModalContent('Login'));
      dispatch(setOpenAuthPopup(true));
      return;
    }
    // if (activeWallet?.Currency?.code === 'FREE_BET' && activeWallet?.isActive === false) {
    //   openErrorToaster({ message: t('freeBetActivationRequired') });
    //   return;
    // }

    if (isCombo && hasSameMatchBetsError) {
      openErrorToaster({ message: t('betDetails.multiBetSameMatchError') });
      return;
    }

    dispatch(placeBetStart());
    dispatch(fetchVipUserStart());
  };

  return (
    <CustomButton
      buttonType="primary"
      fullWidth
      disabled={
        !isLoggedIn
          ? false
          : loading || !bets.length || isBetZero || (isCombo && hasSameMatchBetsError) || hasSgmMixError
      }
      onClick={handlePlaceBet}
    >
      {loading ? <CircularProgress /> : !isLoggedIn ? t('loginToBet') : t('placeBet')}
    </CustomButton>
  );
};

export default PlaceBetBtn;
