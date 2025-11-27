import { put, takeEvery } from 'redux-saga/effects';
import getAllCasinoBetsService, { getMyCasinoBetsService } from '../../../network/services/casinoBets.service';
import { getAllCasinoBetsFailure, getAllCasinoBetsStart, getAllCasinoBetsSuccess } from './casinoBets.redux';

function* casinoBetsWatcher() {
  yield takeEvery(getAllCasinoBetsStart.type, getCasinoBetsWorker);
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

export default casinoBetsWatcher;
