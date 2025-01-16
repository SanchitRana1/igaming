import { put, takeEvery } from 'redux-saga/effects';

import { getCategoryGamesStart, getCategoryGamesSuccess, getCategoryGamesFailure } from './categoryGames.redux';
import { getCategoryGames } from '../../../network/services/casino.service';
import notify from '../../../helpers/notify.helpers';

function* categoryGamesWatcher() {
  yield takeEvery(getCategoryGamesStart.type, categoryGamesWorker);
}

function* categoryGamesWorker() {
  try {
    const data = yield getCategoryGames();
    if (data) {
      yield put(getCategoryGamesSuccess({ categoryGames: data?.subCategoryList || [] }));
    }
  } catch (error) {
    if (error?.length) {
      notify('ERROR', error[ 0 ]?.description);
    }
    yield put(getCategoryGamesFailure());
  }
}

export default categoryGamesWatcher;
