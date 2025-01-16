/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { put, takeLatest } from 'redux-saga/effects';

import { getTiersData, getUsersReporting, claim } from '../../network/services/rewards.service';
import {
  getTiersFailure,
  getTiersStart,
  getTiersSuccess,
  claimStart,
  claimSuccess,
  claimFailure,
  getUserTierReportStart,
  getUserTierReportFailure,
  getUserTierReportSuccess,
} from './rewards.redux';

function* rewardsWatcher() {
  yield takeLatest(getTiersStart.type, tierWorker);
  yield takeLatest(getUserTierReportStart.type, userReportWorker);
  yield takeLatest(claimStart.type, claimWorker);
}

function* tierWorker(action) {
  try {
    const data = yield getTiersData(action.payload);
    if (data) {
      yield put(getTiersSuccess(data?.tiersList));
    }
    if (data?.errors) {
      yield put(getTiersFailure());
    }
  } catch (error) {
    yield put(getTiersFailure());
  }
}

function* userReportWorker(action) {
  try {
    const data = yield getUsersReporting(action.payload);
    if (data) {
      yield put(getUserTierReportSuccess(data?.reportSummary));
    }
    if (data?.errors) {
      yield put(getUserTierReportFailure());
    }
  } catch (error) {
    yield put(getUserTierReportFailure());
  }
}

function* claimWorker(action) {
  try {
    const data = yield claim(action.payload);
    if (data) {
      yield put(claimSuccess());
    }
    if (data?.errors) {
      yield put(claimFailure());
    }
  } catch (error) {
    yield put(claimFailure());
  }
}

export default rewardsWatcher;
