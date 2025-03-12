import { put, takeEvery, takeLatest } from 'redux-saga/effects';

import {
  getAllGamesStart,
  getAllGamesSuccess,
  getAllGamesFailure,
  getCasinoGamesStart,
  getCasinoGamesFailure,
  getCasinoGamesSuccess,
  addToFavGamesSuccess,
  addToFavGamesStart,
  addToFavGamesFailure,
} from './allGames.redux';
import { addOrRemoveFavoriteService, getAllGamesGamesService } from '../../../network/services/casino.service';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

function* allGamesWatcher() {
  yield takeEvery(getAllGamesStart.type, allGamesWorker);
  yield takeLatest(getCasinoGamesStart.type, getCasinoGamesWorker);
  yield takeLatest(addToFavGamesStart.type, addToFavGamesWorker);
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

function* addToFavGamesWorker(action) {
  try {
    const { data, error } = yield addOrRemoveFavoriteService(action.payload);
    if (data) {
      if (action.payload.isFavouritePage) {
        yield put(addToFavGamesSuccess({ ...data, isFavouritePage: true }));
      } else if (action.payload.recentGame) {
        yield put(addToFavGamesSuccess({ ...data, recentGame: true }));
      } else {
        yield put(addToFavGamesSuccess(data));
      }

      if (data?.favStatus) {
        openSuccessToaster({ message: 'Added to favorites successfully' });
      } else {
        openSuccessToaster({ message: 'Removed from favorites successfully' });
      }
    }
    if (error) {
      // yield put(showErrorMessage({ msg: error }));
      openErrorToaster({ message: 'Not added to favorites' });
      yield put(addToFavGamesFailure());
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error }));
    yield put(addToFavGamesFailure());
    openErrorToaster({ message: 'Not added to favorites' });
  }
}

function* getCasinoGamesWorker(action) {
  try {
    const data = yield getAllGamesGamesService(action.payload);

    if (data) {
      yield put(getCasinoGamesSuccess({ data: data?.categoryGames, isLoadMoreClicked: action.payload.pageNo > 1 }));
    }
  } catch (error) {
    yield put(getCasinoGamesFailure());
  }
}
export default allGamesWatcher;
