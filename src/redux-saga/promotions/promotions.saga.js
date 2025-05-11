import { put, takeEvery, takeLatest } from 'redux-saga/effects';

import {
  getpromotionsListStart,
  getpromotionsListSuccess,
  getpromotionsListFailure,
  getpromotionsContentStart,
  getpromotionsContentSuccess,
  getpromotionsContentFailure,
} from './promotions.redux';
import { getPromotionsContent, getPromotionsData } from '../../network/services/promotions.service ';

function* promotionsWatcher() {
  yield takeLatest(getpromotionsListStart.type, promotionsWorker);
  yield takeEvery(getpromotionsContentStart.type, promotionsContentWorker);
}

function* promotionsWorker(action) {
  try {
    const data = yield getPromotionsData(action.payload);
    if (data) {
      yield put(getpromotionsListSuccess(data?.rows));
    }
    if (data?.errors) {
      yield put(getpromotionsListFailure());
    }
  } catch (error) {
    yield put(getpromotionsListFailure());
  }
}

function* promotionsContentWorker(action) {
  try {
    const data = yield getPromotionsContent(action.payload);
    if (data) {
      yield put(getpromotionsContentSuccess(data));
    }
    if (data?.errors) {
      yield put(getpromotionsContentFailure());
    }
  } catch (error) {
    yield put(getpromotionsContentFailure());
  }
}

export default promotionsWatcher;
