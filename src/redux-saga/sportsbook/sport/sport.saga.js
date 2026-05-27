import { put, takeEvery } from 'redux-saga/effects';

import {
  getSportsStart,
  getFeaturedSportsEventStart,
  getSportsSuccess,
  getSportsFailure,
  getSportsEventStart,
  getSportsEventSuccess,
  getSportsEventFailure,
  getHomeMarketsStart,
  getHomeMarketsSuccess,
  getHomeMarketsFailure,
  getSportsAllSuccess,
  getSportsAllFailure,
  getSportsAllStart,
  getTournamentEventStart,
  getTournamentEventSuccess,
  getTournamentEventFailure,
  getSportsAllSidebarSuccess,
  getSportsAllSidebarFailure,
  getFeaturedSportsEventSuccess,
  getFeaturedSportsEventFailure,
} from './sport.redux';
import { mergeSportIconMapFromSports } from '../matches/matches.redux';
import {
  getHomeMarketsService,
  getFeaturedSportsEventService,
  getSportsAllService,
  getSportsEventService,
  getSportsService,
  getTournamentEventService,
} from '../../../network/services/sportsbook.service';

function* sportWatcher() {
  yield takeEvery(getSportsStart.type, sportWorker);
  yield takeEvery(getSportsAllStart.type, sportAllWorker);

  yield takeEvery(getSportsEventStart.type, sportEventWorker);
  yield takeEvery(getHomeMarketsStart.type, homeMarketsWorker);
  yield takeEvery(getFeaturedSportsEventStart.type, faeturedSportEventWorker);

  yield takeEvery(getTournamentEventStart.type, getTournamentEventWorker);
}

function* sportWorker() {
  try {
    const data = yield getSportsService();
    if (data) {
      yield put(getSportsSuccess(data));
      yield put(mergeSportIconMapFromSports(data));
    }
    if (!data) {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getSportsFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getSportsFailure());
  }
}

function* sportAllWorker(action) {
  try {
    const data = yield getSportsAllService(action.payload);
    if (data) {
      yield put(mergeSportIconMapFromSports(data));
      if (action.payload?.isSidebar) {
        yield put(getSportsAllSidebarSuccess(data));
      } else yield put(getSportsAllSuccess(data));
    }
    if (!data) {
      // yield put(showErrorMessage({ msg: error.message }));
      if (action.payload?.isSidebar) {
        yield put(getSportsAllSidebarFailure());
      } else yield put(getSportsAllFailure());
    }
  } catch (error) {
    if (action.payload?.isSidebar) {
      yield put(getSportsAllSidebarFailure());
    } else yield put(getSportsAllFailure());
  }
}

function* sportEventWorker(action) {
  try {
    const data = yield getSportsEventService(action.payload);

    if (data) {
      yield put(getSportsEventSuccess(data.matchesData));
    }
    if (!data) {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getSportsEventFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getSportsEventFailure());
  }
}

function* homeMarketsWorker() {
  try {
    const data = yield getHomeMarketsService();
    if (data) {
      yield put(getHomeMarketsSuccess(data));
      return;
    }
    yield put(getHomeMarketsFailure());
  } catch (error) {
    yield put(getHomeMarketsFailure());
  }
}
function* faeturedSportEventWorker(action) {
  try {
    const data = yield getFeaturedSportsEventService(action.payload);

    if (data) {
      yield put(getFeaturedSportsEventSuccess(data.matchesData));
    }
    if (!data) {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getFeaturedSportsEventFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getFeaturedSportsEventFailure());
  }
}

function* getTournamentEventWorker(action) {
  try {
    const { shouldReplace, ...params } = action.payload || {};
    const data = yield getTournamentEventService(params);
    if (data?.rows?.length) {
      yield put(getTournamentEventSuccess({ ...data, shouldReplace }));
    } else {
      // yield put(showErrorMessage({ msg: error.message }));
      yield put(getTournamentEventFailure(action.payload));
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getTournamentEventFailure(action.payload));
  }
}

export default sportWatcher;
