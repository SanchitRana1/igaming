import { put, takeEvery } from 'redux-saga/effects';
import { getAllSportsBetsStart, getAllSportsBetsFailure, getAllSportsBetsSuccess } from './sportsBets.redux';
import { getAllSportsBetsService } from '../../../network/services/sportsBets.service';

function* sportsBetsWatcher() {
  yield takeEvery(getAllSportsBetsStart.type, getSportsBetsWorker);
}

function* getSportsBetsWorker(action) {
  try {
    const data = yield getAllSportsBetsService(action?.payload);
    if (data) {
      yield put(
        getAllSportsBetsSuccess({
          type: action?.payload?.isPage,
          data: data?.rows || [],
          amountSetting: data?.betsAmount,
        })
      );
    }
    if (Array.isArray(data?.errors) && data?.errors.length > 0) {
      yield put(getAllSportsBetsFailure());
    }
  } catch (error) {
    yield put(getAllSportsBetsFailure());
  }
}

export default sportsBetsWatcher;
