/* eslint-disable computed-property-spacing */
import { put, takeEvery, delay } from 'redux-saga/effects';
import i18next from 'i18next';
import {
  getBonusesStart,
  getBonusesSuccess,
  getBonusesFailure,
  claimBonusStart,
  claimBonusFailure,
  claimBonusSuccess,
  redeemCodeStart,
  redeemCodeSuccess,
  redeemCodeFailure,
} from './bonus.redux';
import { getUserWalletsStart } from '../user/user.redux';
import notify from '../../helpers/notify.helpers';
import { claimBonusService, getUserBonusService, redeemCodeService } from '../../network/services/bonus.service';
import { getClaimedRewardsStart } from '../rewards/rewards.redux';
import { openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';
import { translateLanguage } from '../../translation';
import { updateUserClaimBonus } from '../profile/profile.redux';

function* bonusWatcher() {
  yield takeEvery(getBonusesStart.type, getListWorker);
  yield takeEvery(claimBonusStart.type, claimWorker);
  yield takeEvery(redeemCodeStart.type, redeemCodeWorker);
}

function* getListWorker(action) {
  try {
    const data = yield getUserBonusService(action.payload);
    if (data) {
      yield put(
        getBonusesSuccess({
          bonuses: data,
          count: data?.length || 0,
        })
      );
    }
  } catch (error) {
    if (error && error[0]?.description) {
      notify('ERROR', error[0]?.description);
    } else {
      notify('ERROR', i18next.t('COMMON.ERROR'));
    }
    yield put(getBonusesFailure());
  }
}

function* claimWorker(action) {
  try {
    const data = yield claimBonusService(action.payload);
    if (data) {
      yield put(claimBonusSuccess());
      yield put(getUserWalletsStart());
      yield delay(1000);
      yield put(getBonusesStart());
      yield put(getClaimedRewardsStart());
      yield put(updateUserClaimBonus(true));
      openSuccessToaster({ message: translateLanguage('BonusClaim') });
    }
  } catch (error) {
    if (error && error[0]?.description) {
      notify('ERROR', error[0]?.description);
    } else {
      notify('ERROR', i18next.t('COMMON.ERROR'));
    }
    yield put(claimBonusFailure());
  }
}

function* redeemCodeWorker(action) {
  try {
    const data = yield redeemCodeService(action.payload);
    if (data) {
      yield put(redeemCodeSuccess());
      yield put(getUserWalletsStart());
      yield delay(1000);
      yield put(getBonusesStart());
      openSuccessToaster({ message: data?.message || translateLanguage('redeemCodeSuccess') });
    }
  } catch (error) {
    if (error) {
      const msg = error?.message?.message || error?.message;
      notify('ERROR', msg);
    } else {
      notify('ERROR', i18next.t('COMMON.ERROR'));
    }
    yield put(redeemCodeFailure());
  }
}

export default bonusWatcher;
