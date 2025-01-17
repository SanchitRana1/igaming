import { put, takeEvery } from 'redux-saga/effects';

import getDemoData from '../../network/services/demo.service';
import { getDemoDataStart, getDemoDataSuccess, getDemoDataFailure } from './demo.redux';

function* demoWatcher() {
  yield takeEvery(getDemoDataStart.type, demoWorker);
}

function* demoWorker(action) {
  try {
    const { data, errors } = yield getDemoData(action.payload);
    if (!errors) {
      yield put(getDemoDataSuccess(data));
    }
    if (errors) {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getDemoDataFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getDemoDataFailure());
  }
}

export default demoWatcher;
