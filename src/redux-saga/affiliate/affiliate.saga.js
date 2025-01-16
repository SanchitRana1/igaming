/* eslint-disable computed-property-spacing */
import { put, takeEvery } from 'redux-saga/effects';
import {
  claimEarningsFailure,
  claimEarningsStart,
  claimEarningsSuccess,
  createNewCodeFailure,
  createNewCodeStart,
  createNewCodeSuccess,
  fetchCreatedCodesFailure,
  fetchCreatedCodesStart,
  fetchCreatedCodesSuccess,
  fetchRefferedUsersFailure,
  fetchRefferedUsersStart,
  fetchRefferedUsersSuccess,
  getUserRefferalReportFailure,
  getUserRefferalReportStart,
  getUserRefferalReportSuccess,
} from './affiliate.redux';
import {
  claimEarningsService,
  createCodeService,
  fetchRefferedUsersListService,
  fetchUserCodesService,
  getUserRefferalReportService,
} from '../../network/services/affiliate.service';
import notify from '../../helpers/notify.helpers';

function* affiliateWatcher() {
  yield takeEvery(fetchCreatedCodesStart.type, getUserCodesWorker);
  yield takeEvery(fetchRefferedUsersStart.type, getRefferedUsersWorker);
  yield takeEvery(createNewCodeStart, createCodeWorker);
  yield takeEvery(getUserRefferalReportStart, getUserRefferalReportWorker);
  yield takeEvery(claimEarningsStart, claimEarningWorker);
}

function* claimEarningWorker(action) {
  try {
    const resp = yield claimEarningsService(action.payload);
    if (resp) {
      yield put(claimEarningsSuccess());
      notify('SUCCESS', 'Your bonus amount is credited to the selected wallet');
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || 'Error while claiming!');
    yield put(claimEarningsFailure());
  }
}

function* createCodeWorker(action) {
  try {
    const resp = yield createCodeService(action.payload);
    if (resp) {
      yield put(createNewCodeSuccess());
      notify('SUCCESS', 'New Code Successfully Created');
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || 'Error while creating code!');
    yield put(createNewCodeFailure());
  }
}

function* getUserCodesWorker(action) {
  try {
    const data = yield fetchUserCodesService(action?.payload);
    if (data) {
      yield put(fetchCreatedCodesSuccess(data?.affiliateCodes));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(fetchCreatedCodesFailure());
    }
  } catch (error) {
    yield put(fetchCreatedCodesFailure());
  }
}

function* getRefferedUsersWorker(action) {
  try {
    const data = yield fetchRefferedUsersListService(action?.payload);
    if (data) {
      yield put(fetchRefferedUsersSuccess(data));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(fetchRefferedUsersFailure());
    }
  } catch (error) {
    yield put(fetchRefferedUsersFailure());
  }
}

function* getUserRefferalReportWorker(action) {
  try {
    const data = yield getUserRefferalReportService(action?.payload);
    if (data) {
      yield put(getUserRefferalReportSuccess(data?.reportDetails));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(getUserRefferalReportFailure());
    }
  } catch (error) {
    yield put(getUserRefferalReportFailure());
  }
}

export default affiliateWatcher;
