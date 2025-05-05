import { put, takeEvery } from 'redux-saga/effects';

import {
  getSportsStart,
  getSportsSuccess,
  getSportsFailure,
  getSportsEventStart,
  getSportsEventSuccess,
  getSportsEventFailure,
} from './sport.redux';
import { getSportsEventService, getSportsService } from '../../../network/services/sportsbook.service';

function* sportWatcher() {
  yield takeEvery(getSportsStart.type, sportWorker);
  yield takeEvery(getSportsEventStart.type, sportEventWorker);
}

function* sportWorker() {
  try {
    const data = yield getSportsService();
    if (data) {
      yield put(getSportsSuccess(data));
    }
    if (!data) {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getSportsFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getSportsFailure());
  }
}

function* sportEventWorker(action) {
  try {
    const data = yield getSportsEventService(action.payload);

    if (data) {
      yield put(getSportsEventSuccess(data.matchesData));
    }
    if (!data) {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getSportsEventFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getSportsEventFailure());
  }
}

export default sportWatcher;
