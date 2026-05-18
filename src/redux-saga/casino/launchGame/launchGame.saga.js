import { call, delay, put, takeEvery } from 'redux-saga/effects';

import { launchGameStart, launchGameSuccess, launchGameFailure } from './launchGame.redux';
import { launchGameService } from '../../../network/services/casino.service';
import notify from '../../../helpers/notify.helpers';
import { getClientIp } from '../../../helpers/helper';
import { navigateTo } from '../../UI/UI.redux';

function* launchGameWatcher() {
  yield takeEvery(launchGameStart.type, launchGameWorker);
}

function* launchGameWorker(action) {
  const payload = action?.payload;
  try {
    // const currencyId = yield select((state) => state.user?.activeWallet?.currency?.id);
    const ip = yield call(getClientIp);

    const data = yield launchGameService({ ...action.payload, ipAddress: ip });
    if (!data?.errors?.length) {
      yield put(launchGameSuccess(data));
    }
    if (data.message) {
      yield put(launchGameFailure({ error: data.message }));
      if (payload?.selectedWalletCode === 'BONUS') {
        yield delay(1000);
        yield put(navigateTo(-1));
      }
    }
  } catch (error) {
    notify('ERROR', error?.message);
    if (payload?.selectedWalletCode === 'BONUS') {
      yield delay(1000);
      yield put(navigateTo(-1));
    }
    yield put(launchGameFailure());
  }
}

export default launchGameWatcher;
