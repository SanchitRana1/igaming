import { put, takeEvery } from 'redux-saga/effects';

import { getCasinoProviderStart, getCasinoProviderSuccess, getCasinoProviderFailure } from './casinoProvider.redux';
import { getCasinoProviderService } from '../../../network/services/casino.service';

function* casinoProviderWatcher() {
  yield takeEvery(getCasinoProviderStart.type, getCasinoProviderWorker);
}

function* getCasinoProviderWorker(action) {
  try {
    const data = yield getCasinoProviderService(action.payload);
    if (data && data?.providers) {
      yield put(getCasinoProviderSuccess({ providers: data?.providers }));
    }
    if (Array.isArray(data?.errors) && data?.errors.length > 0) {
      yield put(getCasinoProviderFailure());
    }
  } catch (error) {
    yield put(getCasinoProviderFailure());
  }
}

export default casinoProviderWatcher;
