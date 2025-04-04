import { put, takeEvery } from 'redux-saga/effects';

import {
  getSportsStart,
  getSportsSuccess,
  getSportsFailure,
  getTopSportSuccess,
  getTopSportFailure,
  getTopSportStart,
} from './sport.redux';
import { getSportsService, getTopSportService } from '../../../network/services/sportsbook.service';

function* sportWatcher() {
  yield takeEvery(getSportsStart.type, sportWorker);
  yield takeEvery(getTopSportStart.type, getTopSportsWorker);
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

function* getTopSportsWorker(action) {
  try {
    const response = yield getTopSportService(action?.payload);
    if (response) {
      yield put(getTopSportSuccess(response));
    }
  } catch (err) {
    // yield put(showErrorMessage({ msg: err }));
    yield put(getTopSportFailure());
  }
}

export default sportWatcher;
