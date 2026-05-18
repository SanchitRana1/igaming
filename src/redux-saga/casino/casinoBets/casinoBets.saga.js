import { put, takeEvery } from 'redux-saga/effects';
import getAllCasinoBetsService, {
  getMyCasinoBetsService,
  getRecentCasinoWinsService,
} from '../../../network/services/casinoBets.service';
import {
  getAllCasinoBetsFailure,
  getAllCasinoBetsStart,
  getAllCasinoBetsSuccess,
  getRecentCasinoWinsFailure,
  getRecentCasinoWinsStart,
  getRecentCasinoWinsSuccess,
} from './casinoBets.redux';

function* casinoBetsWatcher() {
  yield takeEvery(getAllCasinoBetsStart.type, getCasinoBetsWorker);
  yield takeEvery(getRecentCasinoWinsStart.type, getRecentCasinoWinsWorker);
}

function* getCasinoBetsWorker(action) {
  try {
    let data;
    if (action?.payload?.isPage === 'mybet') {
      data = yield getMyCasinoBetsService(action?.payload);
    } else {
      data = yield getAllCasinoBetsService(action?.payload);
    }
    if (data) {
      yield put(
        getAllCasinoBetsSuccess({
          type: action?.payload?.isPage,
          data: data?.betslips,
          totalPages: data?.totalPages,
          amountSetting: data?.betsAmount,
        })
      );
    }
    if (Array.isArray(data?.errors) && data?.errors.length > 0) {
      yield put(getAllCasinoBetsFailure());
    }
  } catch (error) {
    yield put(getAllCasinoBetsFailure());
  }
}
function* getRecentCasinoWinsWorker(action) {
  try {
    /**
     * If backend has a separate endpoint later,
     * just swap the service here without touching redux/UI.
     */
    const data = yield getRecentCasinoWinsService({
      ...action.payload,
      type: 'win', // optional: depends on backend filtering
    });

    if (data) {
      yield put(
        getRecentCasinoWinsSuccess({
          data: data?.betslips,
        })
      );
    }

    if (Array.isArray(data?.errors) && data?.errors.length > 0) {
      yield put(getRecentCasinoWinsFailure());
    }
  } catch (error) {
    yield put(getRecentCasinoWinsFailure());
  }
}

export default casinoBetsWatcher;
