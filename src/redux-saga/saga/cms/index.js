import { put, takeEvery, call } from "redux-saga/effects";
import { getAboutUsFailure, getAboutUsStart, getAboutUsSuccess, getCmsDataFailure, getCmsDataStart, getCmsDataSuccess } from "../../redux/cms/index";
import cmsDataService from "../../services/cms/index";
import { showErrorMessage } from "../../redux/toast/index";

function* getCmsDataWorker (action) {
  try {
    const response = yield call(cmsDataService.getCmsData, action?.payload)
    const { data, error } = response
    if (data) {
      yield put(getCmsDataSuccess(data))
    }
    if (error) {
      yield put(getCmsDataFailure(error))
      yield put(showErrorMessage({ msg: error }));
    }
  }
  catch (error) {
    yield put(getCmsDataFailure(error))
    yield put(showErrorMessage({ msg: error }));
  }
}

function* getAboutUsDataWorker (action) {
  try {
    const response = yield call(cmsDataService.getCmsData, action?.payload)
    const { data, error } = response
    if (data) {
      yield put(getAboutUsSuccess(data))
    }
    if (error) {
      yield put(getAboutUsFailure(error))
      yield put(showErrorMessage({ msg: error }));
    }
  }
  catch (error) {
    yield put(getAboutUsFailure(error))
    yield put(showErrorMessage({ msg: error }));
  }
}

function* cmsDataWatcher () {
  yield takeEvery(getCmsDataStart.type, getCmsDataWorker);
  yield takeEvery(getAboutUsStart.type, getAboutUsDataWorker);
}

export default cmsDataWatcher;
