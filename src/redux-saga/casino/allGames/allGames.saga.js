import { put, takeEvery } from 'redux-saga/effects';

import { getAllGamesStart, getAllGamesSuccess, getAllGamesFailure } from './allGames.redux';
import { getAllGamesGamesService } from '../../../network/services/casino.service';

function* allGamesWatcher() {
  yield takeEvery(getAllGamesStart.type, allGamesWorker);
}

function* allGamesWorker(action) {
  try {
    const reqData = { ...action.payload };
    delete reqData.initialLoading;
    delete reqData.loadMoreGames;
    delete reqData.categoriesGames;
    const data = yield getAllGamesGamesService(reqData);
    if (data) {
      yield put(
        getAllGamesSuccess({
          count: data.categoryGames.count,
          games: data.categoryGames.rows,
          categoriesGames: !!action.payload?.categoriesGames,
          initialLoading: !!action.payload?.initialLoading,
          loadMoreGames: !!action.payload?.loadMoreGames,
        })
      );
    }
  } catch (error) {
    yield put(getAllGamesFailure());
  }
}

export default allGamesWatcher;
