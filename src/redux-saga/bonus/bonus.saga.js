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
} from './bonus.redux';
import { getUserWalletsStart } from '../user/user.redux';
import notify from '../../helpers/notify.helpers';
import { claimBonusService, getUserBonusService } from '../../network/services/bonus.service';
import { getClaimedRewardsStart } from '../rewards/rewards.redux';

function* bonusWatcher() {
  yield takeEvery(getBonusesStart.type, getListWorker);
  yield takeEvery(claimBonusStart.type, claimWorker);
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

export default bonusWatcher;
