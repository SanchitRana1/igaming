import { put, takeEvery } from 'redux-saga/effects';

import { getSportsStart, getSportsSuccess, getSportsFailure } from './sport.redux';
import { getSportsService } from '../../../network/services/sportsbook.service';

function* sportWatcher() {
  yield takeEvery(getSportsStart.type, sportWorker);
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

export default sportWatcher;
