import { put, takeEvery } from 'redux-saga/effects';

import {
  getAllCategoriesStart,
  getAllCategoriesSuccess,
  getAllCategoriesFailure,
  getAllOriginalSubCategoriesStart,
  getAllOriginalSubCategoriesSuccess,
  getAllOriginalSubCategoriesFailure,
} from './category.redux';
import { getAllCategoriesService, getAllGamesForOriginalservice } from '../../../network/services/casino.service';

function* categoryWatcher() {
  yield takeEvery(getAllCategoriesStart.type, getAllCategoriesWorker);
  yield takeEvery(getAllOriginalSubCategoriesStart.type, getAllOriginalGamesWorker);
}

function* getAllCategoriesWorker(action) {
  try {
    const data = yield getAllCategoriesService(action.payload);
    if (data) {
      yield put(getAllCategoriesSuccess({ categories: data?.casinoCategories || [] }));
    }
  } catch (error) {
    yield put(getAllCategoriesFailure());
  }
}

function* getAllOriginalGamesWorker(action) {
  try {
    const data = yield getAllGamesForOriginalservice(action.payload);
    if (data) {
      yield put(getAllOriginalSubCategoriesSuccess({ categories: data?.casinoCategories || [] }));
    }
  } catch (error) {
    yield put(getAllOriginalSubCategoriesFailure());
  }
}

export default categoryWatcher;
