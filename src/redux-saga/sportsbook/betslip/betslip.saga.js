import { call, put, select, takeEvery } from 'redux-saga/effects';

import { isMobile } from 'react-device-detect';
import i18next from 'i18next';
import {
  placeBetStart,
  placeBetSuccess,
  placeBetFailure,
  placeQuickBetStart,
  placeQuickBetSuccess,
  placeQuickBetFailure,
  getBetInfoStart,
  getBetInfoSuccess,
  getBetInfoFailure,
} from './betslip.redux';
import { placeBetService } from '../../../network/services/sportsbook.service';
import { formatPlaceBetData, validatePlaceBetData } from '../../../helpers/sportsbook-redux-saga-helper';
import { getClientIp, notifyError } from '../../../helpers/helper';
import notify from '../../../helpers/notify.helpers';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import { getBetInfoService } from '../../../network/services/sportsBets.service';

function* betslipWatcher() {
  yield takeEvery(placeBetStart.type, betslipWorker);
  yield takeEvery(placeQuickBetStart.type, quickBetWorker);
  yield takeEvery(getBetInfoStart.type, betInfoWorker);
}

function* betslipWorker() {
  try {
    const ip = yield call(getClientIp);
    const currState = yield select((state) => state);
    const { bets, isCombo, comboStake, stakeError, limits, potentialWin, totalOdds } = currState.sportsbook.betslip;
    const isConnectionActive = currState?.sportsbook?.setting?.isConnectionActive;
    validatePlaceBetData(bets, isCombo, comboStake, stakeError, potentialWin, limits, isConnectionActive);
    const currencyId = currState.user?.activeWallet?.Currency?.id;
    const formattedData = formatPlaceBetData(
      bets,
      isCombo,
      comboStake,
      currencyId,
      {
        activeWallet: currState.user.activeWallet,
        activeFiatWallet: currState.user.activeFiatWallet,
        convertToCrypto: currState.user.displayInFiat,
      },
      totalOdds
    );
    const { bets: formattedBets = [], betType, stake = 0 } = formattedData;
    const forLive = formattedBets?.some((bet) => bet?.isLive === true) ?? false;
    const betCount = formattedBets?.length;
    const errorMessage =
      betCount === 0
        ? // ? 'No bets to place.'
          i18next.t('noBetsToPlace')
        : betCount === 1 && stake <= 0
          ? // ? 'Bet amount should be greater than 0'
            i18next.t('betAmountGreaterThanZero')
          : betCount > 1 && betType === '1' && formattedBets?.some((b) => b.stake <= 0)
            ? // ? 'One or more bets have a bet amount less than to 0'
              i18next.t('oneOrMoreBetsAmountLessThanZero')
            : betCount > 1 && betType !== '1' && stake <= 0
              ? // ? 'Bet amount should be greater than 0'
                i18next.t('betAmountGreaterThanZero')
              : null;

    if (errorMessage) {
      openErrorToaster({ message: errorMessage });
      yield put(placeBetFailure());
      return;
    }
    const data = yield placeBetService({
      ...formattedData,
      forLive,
      ipAddress: ip,
      deviceType: isMobile ? 'mobile' : 'desktop',
      lang: i18next?.language,
    });
    if (data?.placed) {
      // notify('SUCCESS', 'Bet placed successfully', 'top-right');
      yield put(placeBetSuccess());
    }
  } catch (error) {
    openErrorToaster({ message: error?.errorMsg || error?.message || i18next.t('errorPlacingBet') });
    yield put(placeBetFailure());
  }
}

function* quickBetWorker(action) {
  try {
    const bets = [action.payload?.bet];
    const currState = yield select((state) => state);
    const { limits, potentialWin } = currState.sportsbook.betslip;
    const currencyId = currState.user?.activeWallet?.currency?.id;
    validatePlaceBetData(bets, false, 0, '', potentialWin, limits);
    const formattedData = formatPlaceBetData(
      bets,
      false,
      '',
      currencyId,
      {
        activeWallet: currState.user.activeWallet,
        activeFiatWallet: currState.user.activeFiatWallet,
        convertToCrypto: currState.user.displayInFiat,
      },
      bets?.reduce((acc, b) => acc * Number(b?.odds || 1), 1)
    );
    yield placeBetService(formattedData);
    yield put(placeQuickBetSuccess({ bet: action.payload?.bet }));
    notify('SUCCESS', i18next.t('betSentForProcessing'), 'bottom-left');
  } catch (error) {
    notifyError(error, true);
    yield put(placeQuickBetFailure({ bet: action.payload?.bet }));
  }
}

function* betInfoWorker(action) {
  try {
    const { betSlipId } = action.payload;
    const data = yield getBetInfoService(betSlipId);
    // console.log(data)
    if (data?.rows?.length > 0) {
      yield put(getBetInfoSuccess({ betInfo: data?.rows?.[0] }));
    }
  } catch (error) {
    notifyError(error, true);
    yield put(getBetInfoFailure({ betInfo: [] }));
  }
}

export default betslipWatcher;
