import { call, put, takeLatest } from 'redux-saga/effects';
import { notifyError } from '@helpers/helper';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';

import {
  fetchWeeklyRacesStart,
  fetchWeeklyRacesSuccess,
  fetchWeeklyRacesFailure,
  fetchMonthlyRacesStart,
  fetchMonthlyRacesSuccess,
  fetchMonthlyRacesFailure,
  fetchActiveRacesConfigsSuccess,
  fetchActiveRacesConfigsFailure,
  fetchActiveRacesConfigsStart,
} from './races.redux';

import {
  fetchActiveRaceConfigService,
  fetchWeeklyRaceService,
  fetchMonthlyRaceService,
} from '../../network/services/races.service';

// ================= WEEKLY RACES =================
function* fetchWeeklyRacesWorker(action) {
  try {
    const data = yield call(fetchWeeklyRaceService, action?.payload);

    if (data) {
      yield put(
        fetchWeeklyRacesSuccess({
          weeklyRaces: data?.races || data,
        })
      );
    }

    if (data?.errors) {
      yield put(fetchWeeklyRacesFailure());
    }
  } catch (error) {
    yield put(fetchWeeklyRacesFailure());
    notifyError(error);
  }
}

// ================= MONTHLY RACES =================
function* fetchMonthlyRacesWorker(action) {
  try {
    const data = yield call(fetchMonthlyRaceService, action?.payload);

    if (data) {
      yield put(
        fetchMonthlyRacesSuccess({
          monthlyRaces: data?.races || data,
        })
      );
    }

    if (data?.errors) {
      yield put(fetchMonthlyRacesFailure());
    }
  } catch (error) {
    yield put(fetchMonthlyRacesFailure());
    openErrorToaster({ message: error?.message });
  }
}

function* fetchActiveRacesConfigsWorker(action) {
  try {
    const data = yield call(fetchActiveRaceConfigService, action?.payload);

    if (data) {
      yield put(
        fetchActiveRacesConfigsSuccess({
          activeRacesConfigs: data?.activeRacesConfigs || data,
        })
      );
    }

    if (data?.errors) {
      yield put(fetchActiveRacesConfigsFailure());
    }
  } catch (error) {
    yield put(fetchActiveRacesConfigsFailure());
    openErrorToaster({ message: error?.message });
  }
}

// ================= WATCHER =================
function* racesWatcher() {
  yield takeLatest(fetchWeeklyRacesStart.type, fetchWeeklyRacesWorker);
  yield takeLatest(fetchMonthlyRacesStart.type, fetchMonthlyRacesWorker);
  yield takeLatest(fetchActiveRacesConfigsStart.type, fetchActiveRacesConfigsWorker);
}

export default racesWatcher;
