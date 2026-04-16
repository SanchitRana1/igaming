import { call, put, select, takeEvery, takeLatest } from 'redux-saga/effects';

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
  fetchBetslipSettingStart,
  fetchBetslipSettingSuccess,
  fetchBetslipSettingFailure,
  updateBetslipSettingStart,
  updateBetslipSettingSuccess,
  updateBetslipSettingFailure,
  ODDS_CHANGE_MAP,
} from './betslip.redux';
import { placeBetService } from '../../../network/services/sportsbook.service';
import { formatPlaceBetData, validatePlaceBetData } from '../../../helpers/sportsbook-redux-saga-helper';
import { getClientIp, notifyError } from '../../../helpers/helper';
// import notify from '../../../helpers/notify.helpers';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import { getBetInfoService } from '../../../network/services/sportsBets.service';
import { getBetslipSettingService, updateBetslipSettingService } from '../../../network/services/user.service';

function* betslipWatcher() {
  yield takeEvery(placeBetStart.type, betslipWorker);
  yield takeEvery(placeQuickBetStart.type, quickBetWorker);
  yield takeEvery(getBetInfoStart.type, betInfoWorker);
  yield takeLatest(fetchBetslipSettingStart.type, fetchBetslipSettingWorker);
  yield takeLatest(updateBetslipSettingStart.type, updateBetslipSettingWorker);
}

function* betslipWorker() {
  try {
    const ip = yield call(getClientIp);
    const currState = yield select((state) => state);
    const { bets, isCombo, comboStake, stakeError, limits, potentialWin, totalOdds, oddsChangeSetting } =
      currState.sportsbook.betslip;
    const oddSettings = ODDS_CHANGE_MAP.toApi[oddsChangeSetting] || 'none';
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
    const { bets: formattedBets = [] } = formattedData;
    const forLive = formattedBets?.some((bet) => bet?.selections?.some((selection) => selection?.isLive)) ?? false;
    const betCount = formattedBets?.length;
    const errorMessage = betCount === 0 ? i18next.t('noBetsToPlace') : null;

    if (errorMessage) {
      openErrorToaster({ message: errorMessage });
      yield put(placeBetFailure());
      return;
    }
    // checks added for decimal error fix
    const hasInvalidValues = formattedBets.some(
      (bet) => bet?.stake === '-' || bet?.odds === '-' || Number.isNaN(bet?.stake) || !Number.isFinite(bet?.stake)
    );

    if (hasInvalidValues) {
      openErrorToaster({ message: i18next.t('invalidBet') });
      yield put(placeBetFailure());
      return;
    }
    const data = yield placeBetService({
      ...formattedData,
      forLive,
      ipAddress: ip,
      deviceType: isMobile ? 'mobile' : 'desktop',
      lang: i18next?.language,
      oddSettings,
    });
    if (data?.placed) {
      // notify('SUCCESS', 'Bet placed successfully', 'top-right');
      yield put(placeBetSuccess({ currencyCode: currState.user?.activeWallet?.Currency?.code }));
    }
  } catch (error) {
    openErrorToaster({ message: error?.errorMsg || error?.message || i18next.t('errorPlacingBet') });
    yield put(placeBetFailure());
  }
}

// function* quickBetWorker(action) {
//   try {
//     const bets = [action.payload?.bet];
//     const currState = yield select((state) => state);
//     const { limits, potentialWin } = currState.sportsbook.betslip;
//     const currencyId = currState.user?.activeWallet?.currency?.id;
//     validatePlaceBetData(bets, false, 0, '', potentialWin, limits);
//     const formattedData = formatPlaceBetData(bets, false, '', currencyId, {
//       activeWallet: currState.user.activeWallet,
//       activeFiatWallet: currState.user.activeFiatWallet,
//       convertToCrypto: currState.user.displayInFiat,
//     });
//     console.log(formattedData)
//     yield placeBetService(formattedData);
//     yield put(placeQuickBetSuccess({ bet: action.payload?.bet }));
//     notify('SUCCESS', i18next.t('betSentForProcessing'), 'bottom-left');
//   } catch (error) {
//     notifyError(error, true);
//     yield put(placeQuickBetFailure({ bet: action.payload?.bet }));
//   }
// }

// function* quickBetWorker(action) {
//   try {
//     const ip = yield call(getClientIp);
//     const currState = yield select((state) => state);

//     const bets = [action.payload?.bet];
//     const isCombo = false;
//     const comboStake = 0;

//     const { limits, potentialWin } = currState.sportsbook.betslip;
//     const isConnectionActive = currState?.sportsbook?.setting?.isConnectionActive;

//     validatePlaceBetData(
//       bets,
//       isCombo,
//       comboStake,
//       '',
//       potentialWin,
//       limits,
//       isConnectionActive,
//     );

//     const currencyId = currState.user?.activeWallet?.Currency?.id;

//     const formattedData = formatPlaceBetData(
//       bets,
//       isCombo,
//       comboStake,
//       currencyId,
//       {
//         activeWallet: currState.user.activeWallet,
//         activeFiatWallet: currState.user.activeFiatWallet,
//         convertToCrypto: currState.user.displayInFiat,
//       },
//       true
//     );

//     const { bets: formattedBets = [] } = formattedData;

//     const forLive =
//       formattedBets?.some((bet) => bet?.isLive === true) ?? false;

//     const payload = {
//       ...formattedData,
//       forLive,
//       ipAddress: ip,
//       deviceType: isMobile ? 'mobile' : 'desktop',
//       lang: i18next?.language,
//     };

//     const data = yield placeBetService(payload);

//     if (data?.placed) {
//       yield put(placeQuickBetSuccess({ bet: action.payload?.bet }));
//       // notify('SUCCESS', i18next.t('betSentForProcessing'), 'bottom-left');
//     } else {
//       throw new Error(i18next.t('errorPlacingBet'));
//     }
//   } catch (error) {
//     notifyError(error, true);
//     yield put(placeQuickBetFailure({ bet: action.payload?.bet }));
//   }
// }

function* quickBetWorker(action) {
  try {
    const ip = yield call(getClientIp);
    const currState = yield select((state) => state);

    const bets = [action.payload?.bet];
    const isCombo = false;
    const comboStake = 0;

    const { limits, potentialWin, totalOdds, oddsChangeSetting } = currState.sportsbook.betslip;
    const oddSettings = ODDS_CHANGE_MAP.toApi[oddsChangeSetting] || 'none';

    const isConnectionActive = currState?.sportsbook?.setting?.isConnectionActive;

    validatePlaceBetData(bets, isCombo, comboStake, '', potentialWin, limits, isConnectionActive);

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

    const { bets: formattedBets = [] } = formattedData;

    const forLive = formattedBets?.some((bet) => bet?.selections?.some((selection) => selection?.isLive)) ?? false;

    const payload = {
      ...formattedData,
      forLive,
      ipAddress: ip,
      deviceType: isMobile ? 'mobile' : 'desktop',
      lang: i18next?.language,
      oddSettings,
    };

    const data = yield placeBetService(payload);

    if (data?.placed) {
      yield put(placeQuickBetSuccess({ bet: action.payload?.bet }));
    } else {
      throw new Error(i18next.t('errorPlacingBet'));
    }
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

function* fetchBetslipSettingWorker() {
  try {
    const data = yield call(getBetslipSettingService);
    const acceptOddsChange = data?.value || 'none';
    yield put(fetchBetslipSettingSuccess({ acceptOddsChange }));
  } catch (error) {
    yield put(fetchBetslipSettingFailure());
  }
}

function* updateBetslipSettingWorker(action) {
  try {
    const frontendValue = action.payload || 'none';
    const apiValue = ODDS_CHANGE_MAP.toApi[frontendValue] || 'none';
    yield call(updateBetslipSettingService, { acceptOddsChange: apiValue });
    yield put(updateBetslipSettingSuccess(frontendValue));
  } catch (error) {
    openErrorToaster({ message: error?.message || i18next.t('somethingWentWrong') });
    yield put(updateBetslipSettingFailure());
  }
}

export default betslipWatcher;
