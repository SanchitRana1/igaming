import { put, takeEvery } from 'redux-saga/effects';

import {
  gameLimitStart,
  gameLimitSuccess,
  gameLimitFailure,
  getUpdateLimitStart,
  getUpdateLimitSuccess,
  getUpdateLimitFailure,
  getUpdateSelfExecuionStart,
  getUpdateSelfExecutionSuccess,
  getUpdateSelfExecuionFailure,
} from './responsibleGambling.redux';
import {
  getGameLimitsGames,
  updateGamblingLimitService,
  updateSelfExecution,
} from '../../../network/services/casino.service';
import notify from '../../../helpers/notify.helpers';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import { removeAuthToken } from '../../../helpers/cookie.helpers';

function* gameLimitWatcher() {
  yield takeEvery(gameLimitStart.type, gameLimitWorker);
  yield takeEvery(getUpdateLimitStart.type, updateLimitWorker);
  yield takeEvery(getUpdateSelfExecuionStart.type, updateSelfExecutionWorker);
}

function* gameLimitWorker(action) {
  try {
    const data = yield getGameLimitsGames(action.payload);
    if (!data?.errors?.length) {
      yield put(gameLimitSuccess(data));
    }
    if (data.message) {
      yield put(gameLimitFailure({ error: data.message }));
    }
  } catch (error) {
    if (error?.length) {
      notify('ERROR', error[0]?.description);
    }
    yield put(gameLimitFailure());
  }
}

function* updateLimitWorker(action) {
  try {
    const data = yield updateGamblingLimitService(action.payload);
    if (data) {
      if (data?.message) {
        openErrorToaster({ message: data?.message });
      } else {
        openSuccessToaster({ message: 'Limit updated' });
      }
      yield put(getUpdateLimitSuccess(data));
      yield put(gameLimitStart());
    }
  } catch (error) {
    yield put(getUpdateLimitFailure());
    openErrorToaster({ message: error.message });
  }
}

function* updateSelfExecutionWorker(action) {
  try {
    const data = yield updateSelfExecution(action.payload);
    if (data) {
      if (data?.message) {
        openErrorToaster({ message: data?.message });
      } else {
        removeAuthToken();
        window.location.reload();
        openSuccessToaster({ message: 'Self execution succeeded' });
      }
      yield put(getUpdateSelfExecutionSuccess(data));
    }
    // if (error) {
    //   yield put(getUpdateSelfExecuionFailure());
    //   openErrorToaster({ message: error });
    // }
  } catch (error) {
    yield put(getUpdateSelfExecuionFailure());
    openErrorToaster({ message: error });
  }
}
export default gameLimitWatcher;
