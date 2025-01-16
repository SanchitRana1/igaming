/* eslint-disable computed-property-spacing */
import { put, takeEvery } from 'redux-saga/effects';
import i18next from 'i18next';
import {
  getBonusesStart,
  getBonusesSuccess,
  getBonusesFailure,
  claimBonusStart,
  claimBonusFailure,
  claimBonusSuccess,
} from './bonus.redux';
import notify from '../../helpers/notify.helpers';
import { claimBonusService, getAllBonuses } from '../../network/services/bonus.service';

function* bonusWatcher() {
  yield takeEvery(getBonusesStart.type, getListWorker);
  yield takeEvery(claimBonusStart.type, claimWorker);
}

function* getListWorker(action) {
  try {
    const data = yield getAllBonuses(action.payload);
    if (data) {
      yield put(
        getBonusesSuccess({
          bonuses: data?.userBonusAfterUpdate?.rows,
          count: data?.userBonusAfterUpdate?.count,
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
