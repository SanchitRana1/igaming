import { put, takeEvery } from 'redux-saga/effects';

import i18next from 'i18next';
import {
  addOrRemoveGameStart,
  addOrRemoveGameSuccess,
  addOrRemoveGameFailure,
  getFavGamesStart,
  getFavGamesSuccess,
  getFavGamesFailure,
} from './favorite.redux';
import { addOrRemoveFavoriteService, getFavoriteGamesService } from '../../../network/services/casino.service';
import notify from '../../../helpers/notify.helpers';
// import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../constants';

function* favoriteWatcher() {
  yield takeEvery(addOrRemoveGameStart.type, favoriteWorker);
  yield takeEvery(getFavGamesStart.type, getfavoriteWorker);
}

function* favoriteWorker(action) {
  try {
    const data = yield addOrRemoveFavoriteService(action.payload);
    if (typeof data?.favStatus === 'boolean') {
      notify(
        'SUCCESS',
        data?.favStatus ? i18next.t('HOME.ADDED_FAVORITE') : i18next.t('HOME.FAVORITE_REMOVED'),
        'bottom-left'
      );
    }
    yield put(addOrRemoveGameSuccess({ casinoGameId: data?.casinoGameId, favStatus: data?.favStatus }));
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
