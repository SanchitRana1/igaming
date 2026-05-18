import { put, takeEvery } from 'redux-saga/effects';

import { getRecentGamesFailure, getRecentGamesStart, getRecentGamesSuccess } from './recentGames.redux';
import { getRecentGamesService } from '../../../network/services/casino.service';
// import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../constants';

function* RecentGamesWatcher() {
  yield takeEvery(getRecentGamesStart.type, getRecentGamesWorker);
}

function* getRecentGamesWorker(action) {
  try {
    const reqData = { ...action.payload };
    delete reqData.initialLoading;
    delete reqData.loadMoreGames;
    const data = yield getRecentGamesService(reqData);
    yield put(
      getRecentGamesSuccess({
        games: data?.recentsGames || [],
        count: data?.count,
        initialLoading: !!action.payload?.initialLoading,
        loadMoreGames: !!action.payload?.loadMoreGames,
      })
    );
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getRecentGamesFailure());
  }
}

export default RecentGamesWatcher;
