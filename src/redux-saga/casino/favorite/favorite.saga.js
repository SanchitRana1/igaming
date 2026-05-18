import { put, takeEvery } from 'redux-saga/effects';
import {
  addOrRemoveGameStart,
  addOrRemoveGameSuccess,
  addOrRemoveGameFailure,
  getFavGamesStart,
  getFavGamesSuccess,
  getFavGamesFailure,
} from './favorite.redux';
import { addOrRemoveFavoriteService, getFavoriteGamesService } from '../../../network/services/casino.service';
import { openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';
// import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../constants';

function* favoriteWatcher() {
  yield takeEvery(addOrRemoveGameStart.type, favoriteWorker);
  yield takeEvery(getFavGamesStart.type, getfavoriteWorker);
}

function* favoriteWorker(action) {
  try {
    const data = yield addOrRemoveFavoriteService(action.payload);
    if (data?.favStatus) {
      openSuccessToaster({ message: 'Added to favorites successfully' });
    } else {
      openSuccessToaster({ message: 'Removed from favorites successfully' });
    }
    yield put(addOrRemoveGameSuccess({ casinoGameId: data?.casinoGameId, favStatus: data?.favStatus }));
    // yield put(getFavGamesStart({ initialLoading: true }));
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(addOrRemoveGameFailure());
  }
}

function* getfavoriteWorker(action) {
  try {
    const reqData = { ...action.payload };
    delete reqData.initialLoading;
    delete reqData.loadMoreGames;
    const data = yield getFavoriteGamesService(reqData);
    yield put(
      getFavGamesSuccess({
        games: data?.favoriteGames?.rows || [],
        count: data?.favoriteGames?.count,
        initialLoading: !!action.payload?.initialLoading,
        loadMoreGames: !!action.payload?.loadMoreGames,
      })
    );
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getFavGamesFailure());
  }
}

export default favoriteWatcher;
