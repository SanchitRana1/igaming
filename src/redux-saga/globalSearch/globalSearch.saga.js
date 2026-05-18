import { put, takeEvery } from 'redux-saga/effects';

import { searchStart, searchSuccess, searchFailure } from './globalSearch.redux';
import globalSearchService from '../../network/services/globalSearch.service';

function* globalSearchWatcher() {
  yield takeEvery(searchStart.type, getSearchResultWorker);
}

function* getSearchResultWorker(action) {
  try {
    const data = yield globalSearchService(action.payload);
    if (data) {
      yield put(searchSuccess({ games: data?.categoryGames || [] }));
    }
  } catch (error) {
    yield put(searchFailure());
  }
}

export default globalSearchWatcher;
