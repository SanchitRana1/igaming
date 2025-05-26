import { put, takeEvery } from 'redux-saga/effects';

import { getTournamentStart, getTournamentSuccess, getTournamentFailure } from './tournament.redux';
import { getTournamentEventService } from '../../../network/services/sportsbook.service';

function* tournamentWatcher() {
  yield takeEvery(getTournamentStart.type, tournamentWorker);
}

function* tournamentWorker(action) {
  try {
    const data = yield getTournamentEventService(action.payload);
    if (data) {
      yield put(getTournamentSuccess({ data, page: action.payload.page }));
    }
    if (!data) {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getTournamentFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getTournamentFailure());
  }
}

export default tournamentWatcher;
