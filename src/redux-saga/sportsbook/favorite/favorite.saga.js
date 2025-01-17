import { put, takeEvery, takeLatest } from 'redux-saga/effects';

import {
  favoriteMatchStart,
  favoriteMatchSuccess,
  favoriteMatchFailure,
  getFavoriteMatchesStart,
  getFavoriteMatchesSuccess,
  getFavoriteMatchesFailure,
} from './favorite.redux';
import { favoriteMatchesService, favoriteService } from '../../../network/services/sportsbook.service';
import { notifyError } from '../../../helpers/helper';
import { formatMatchesData } from '../../../helpers/sportsbook-redux-saga-helper';
import notify from '../../../helpers/notify.helpers';

function* favoriteWatcher() {
  yield takeEvery(favoriteMatchStart.type, favoriteWorker);
  yield takeLatest(getFavoriteMatchesStart.type, favoriteMatchesWorker);
}

function* favoriteWorker(action) {
  try {
    const data = yield favoriteService(action.payload);
    if (data?.favStatus) {
      notify('SUCCESS', 'Added to favorites');
    } else {
      notify('SUCCESS', 'Removed from favorites');
    }
    yield put(favoriteMatchSuccess({ matchId: data.matchId, favStatus: data.favStatus }));
  } catch (error) {
    notifyError(error);
    yield put(favoriteMatchFailure());
  }
}

function* favoriteMatchesWorker(action) {
  try {
    const data = yield favoriteMatchesService(action.payload);
    const formattedData =
      (data && data.map((item) => ({ ...item?.matches, favoriteMatch: item?.favoriteMatchId }))) || [];
    const matches = formatMatchesData(formattedData);
    yield put(getFavoriteMatchesSuccess({ matches }));
  } catch (error) {
    notifyError(error);
    yield put(getFavoriteMatchesFailure());
  }
}

export default favoriteWatcher;
