import { call, put, takeEvery } from 'redux-saga/effects';

import { launchGameStart, launchGameSuccess, launchGameFailure } from './launchGame.redux';
import { launchGameService } from '../../../network/services/casino.service';
import notify from '../../../helpers/notify.helpers';
import { getClientIp } from '../../../helpers/helper';

function* launchGameWatcher() {
  yield takeEvery(launchGameStart.type, launchGameWorker);
}

function* launchGameWorker(action) {
  try {
    // const currencyId = yield select((state) => state.user?.activeWallet?.currency?.id);
    const ip = yield call(getClientIp);

    const data = yield launchGameService({ ...action.payload, ipAddress: ip });
    if (!data?.errors?.length) {
      yield put(launchGameSuccess(data));
    }
    if (data.message) {
      yield put(launchGameFailure({ error: data.message }));
    }
  } catch (error) {
    notify('ERROR', error?.message);
    yield put(launchGameFailure());
  }
}

export default launchGameWatcher;
