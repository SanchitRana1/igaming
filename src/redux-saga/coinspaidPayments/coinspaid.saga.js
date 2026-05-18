/* eslint-disable computed-property-spacing */
import { put, takeEvery } from 'redux-saga/effects';

import i18next from 'i18next';
import {
  generateDepositCodeStart,
  generateDepositCodeSuccess,
  getAllCurrenciesStart,
  getAllCurrenciesSuccess,
  getAllCurrenciesFailure,
  generateDepositCodeFailure,
  generateWithdrawalRequestSuccess,
  generateWithdrawalRequestFailure,
  generateWithdrawalRequestStart,
  getValidationDetailsFailure,
  getValidationDetailsSuccess,
  getValidationDetailsStart,
} from './coinspaid.redux';
// import { getUserWalletsSuccess } from '../user/user.redux';
import {
  generateDepositCodeService,
  fetchCurrenciesService,
  generateWithdrawalRequestService,
  fetchCoinspaidValidationService,
} from '../../network/services/coinspaid.service';
import notify from '../../helpers/notify.helpers';
import { setUserPaymentWallets } from '../user/user.redux';

function* coinsPaidWatcher() {
  yield takeEvery(generateDepositCodeStart, depositWorker);
  yield takeEvery(getAllCurrenciesStart, getAllCurrenciesWorker);
  yield takeEvery(generateWithdrawalRequestStart, withdrawalRequestWorker);
  yield takeEvery(getValidationDetailsStart, getValidationDetailsWorker);
}

function* getAllCurrenciesWorker(action) {
  try {
    const data = yield fetchCurrenciesService(action.payload);
    if (data) {
      yield put(getAllCurrenciesSuccess(data?.walletsData));
    }
  } catch (error) {
    notify('ERROR', i18next.t('COMMON.ERROR'));
    yield put(getAllCurrenciesFailure());
  }
}

function* getValidationDetailsWorker(action) {
  try {
    const data = yield fetchCoinspaidValidationService(action.payload);
    if (data) {
      yield put(getValidationDetailsSuccess(data));
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || i18next.t('COMMON.ERROR'));
    yield put(getValidationDetailsFailure());
  }
}

function* depositWorker(action) {
  try {
    const data = yield generateDepositCodeService(action.payload);
    if (data) {
      yield put(setUserPaymentWallets(data?.addressObj));
      yield put(generateDepositCodeSuccess(data?.addressObj?.address));
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || i18next.t('COMMON.ERROR'));
    yield put(generateDepositCodeFailure());
  }
}

function* withdrawalRequestWorker(action) {
  try {
    const data = yield generateWithdrawalRequestService(action.payload);
    if (data) {
      notify('SUCCESS', data?.message);
      yield put(generateWithdrawalRequestSuccess());
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || i18next.t('COMMON.ERROR'));
    yield put(generateWithdrawalRequestFailure());
  }
}

export default coinsPaidWatcher;
