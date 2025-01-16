import { put, takeEvery } from 'redux-saga/effects';

import { launchGameStart, launchGameSuccess, launchGameFailure } from './launchGame.redux';
import { launchGameService } from '../../../network/services/casino.service';
import notify from '../../../helpers/notify.helpers';

function* launchGameWatcher() {
  yield takeEvery(launchGameStart.type, launchGameWorker);
}

function* launchGameWorker(action) {
  try {
    // const currencyId = yield select((state) => state.user?.activeWallet?.currency?.id);
    const data = yield launchGameService(action.payload);
    if (!data?.errors?.length) {
      yield put(launchGameSuccess(data));
    }
    if (data.message) {
      yield put(launchGameFailure({ error: data.message }));
    }
  } catch (error) {
    if (error?.length) {
      notify('ERROR', error[ 0 ]?.description);
    }
    yield put(launchGameFailure());
  }
}

export default launchGameWatcher;
