/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { put, takeLatest } from 'redux-saga/effects';

import { getHowToEarnDetails, getTopUsersData, getUsersTierInfoData } from '../../network/services/airDrop.service';
import {
  getTopUserListFailure,
  getTopUserList,
  getTopUserListSuccess,
  getUsersTierInfoSuccess,
  getUsersTierInfoFailure,
  getUsersTierInfo,
  getHowToEarnInfoSuccess,
  getHowToEarnInfoFailure,
  getHowToEarnInfo,
} from './airdrop.redux';

function* airDropWatcher() {
  yield takeLatest(getTopUserList.type, topUserListWorker);
  yield takeLatest(getUsersTierInfo.type, getUsersTierInfoWorker);
  yield takeLatest(getHowToEarnInfo.type, getHowToEarnInfoWorker);
}

function* topUserListWorker(action) {
  try {
    const data = yield getTopUsersData(action.payload);
    if (data) {
      yield put(getTopUserListSuccess(data?.tiersReports));
    }
    if (data?.errors) {
      yield put(getTopUserListFailure());
    }
  } catch (error) {
    yield put(getTopUserListFailure());
  }
}

function* getUsersTierInfoWorker(action) {
  try {
    const data = yield getUsersTierInfoData(action.payload);
    if (data) {
      yield put(getUsersTierInfoSuccess(data?.reportSummary));
    }
    if (data?.errors) {
      yield put(getUsersTierInfoFailure());
    }
  } catch (error) {
    yield put(getUsersTierInfoFailure());
  }
}

function* getHowToEarnInfoWorker() {
  try {
    const data = yield getHowToEarnDetails();
    if (data) {
      yield put(getHowToEarnInfoSuccess(data?.pointerMultimplierValue));
    }
    if (data?.errors) {
      yield put(getHowToEarnInfoFailure());
    }
  } catch (error) {
    yield put(getHowToEarnInfoFailure());
  }
}

export default airDropWatcher;
