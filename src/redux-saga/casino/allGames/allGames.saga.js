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
  getMiniGamesEdgeStart,
  getMiniGamesEdgeSuccess,
  getMiniGamesEdgeFailure,
  getProviderListStart,
  getProviderListSuccess,
  getProviderListFailure,
  getProvidersGamesListStart,
  getProvidersGamesListSuccess,
  getProvidersGamesListFailure,
} from './allGames.redux';
import {
  addOrRemoveFavoriteService,
  getAllGamesGamesService,
  getAllProvidersService,
  getCasinoGamesEdgeService,
  getProvidersGamesService,
  getSubcategoryGamesService,
} from '../../../network/services/casino.service';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

function* allGamesWatcher() {
  yield takeEvery(getAllGamesStart.type, allGamesWorker);
  yield takeLatest(getCasinoGamesStart.type, getCasinoGamesWorker);
  yield takeLatest(addToFavGamesStart.type, addToFavGamesWorker);
  yield takeLatest(getMiniGamesEdgeStart.type, getCasinoGamesEdgeWorker);
  yield takeLatest(getProviderListStart.type, getProvidersListWorker);
  yield takeLatest(getProvidersGamesListStart.type, getProvidersGamesListWorker);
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
          count: data.subCategoryList?.rows.length > 0 ? data.subCategoryList?.rows[0]?.CasinoGames?.length : 0,
          games: data.subCategoryList?.rows.length > 0 ? data.subCategoryList?.rows[0] : [],
          totalCount: data.subCategoryList?.totalGames,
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
    const data = yield addOrRemoveFavoriteService(action.payload);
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
    } else {
      // yield put(showErrorMessage({ msg: error }));
      openErrorToaster({ message: 'Not added to favorites' });
      yield put(addToFavGamesFailure());
    }
  } catch (e) {
    // yield put(showErrorMessage({ msg: error }));
    yield put(addToFavGamesFailure());
    openErrorToaster({ message: 'Not added to favorites' });
  }
}

function* getCasinoGamesWorker(action) {
  try {
    const { isFilteredRequest, ...requestPayload } = action.payload || {};
    const data = yield getSubcategoryGamesService(requestPayload);
    const pageNo = requestPayload?.pageNo || 1;
    // const data = yield getAllGamesGamesService(action.payload);

    if (data) {
      yield put(
        getCasinoGamesSuccess({
          data: data?.subCategoryList,
          isLoadMoreClicked: pageNo > 1,
          isFilteredRequest,
        })
      );
      // yield put(getCasinoGamesSuccess({ data: data?.categoryGames, isLoadMoreClicked: action.payload.pageNo > 1 }));
    }
  } catch (error) {
    yield put(getCasinoGamesFailure({ isFilteredRequest: action?.payload?.isFilteredRequest }));
  }
}

function* getCasinoGamesEdgeWorker(action) {
  try {
    const { gameProviderId } = action.payload;
    const data = yield getCasinoGamesEdgeService(gameProviderId);
    if (data?.result?.data) {
      const gameInfo = data?.result?.data[0];
      yield put(getMiniGamesEdgeSuccess({ gameEdge: gameInfo }));
    }
  } catch (error) {
    yield put(getMiniGamesEdgeFailure());
  }
}

function* getProvidersListWorker() {
  try {
    const data = yield getAllProvidersService();
    if (data?.provider) {
      yield put(getProviderListSuccess(data?.provider));
    }
  } catch (error) {
    yield put(getProviderListFailure());
  }
}

// function* getProvidersGamesListWorker(action) {
//   try {
//     const data = yield getProvidersGamesService(action?.payload);
//     if (data) {
//       yield put(
//         getProvidersGamesListSuccess({
//           count: data.categoryGames?.rows.length > 0 ? data?.categoryGames?.rows.length : 0,
//           games: data.categoryGames?.rows.length > 0 ? data.categoryGames?.rows : [],
//           totalCount: data.categoryGames?.count,
//           categoriesGames: !!action.payload?.categoriesGames,
//           initialLoading: !!action.payload?.initialLoading,
//           loadMoreGames: !!action.payload?.loadMoreGames,
//         })
//       );
//     }
//   } catch (error) {
//     yield put(getProvidersGamesListFailure());
//   }
// }
function* getProvidersGamesListWorker(action) {
  try {
    const data = yield getProvidersGamesService(action?.payload);

    if (!data?.categoryGames) {
      yield put(getProvidersGamesListFailure());
      return;
    }

    // Normalize exactly like subCategory API
    const normalized = {
      ...data.categoryGames,
      CasinoGames: data.categoryGames.rows || [],
    };

    yield put(
      getProvidersGamesListSuccess({
        count: normalized.CasinoGames.length,
        games: normalized, // same as subCategory.rows[0]
        totalCount: data.categoryGames.count,
        categoriesGames: !!action.payload?.categoriesGames,
        initialLoading: !!action.payload?.initialLoading,
        loadMoreGames: !!action.payload?.loadMoreGames,
      })
    );
  } catch (error) {
    yield put(getProvidersGamesListFailure());
  }
}
export default allGamesWatcher;
