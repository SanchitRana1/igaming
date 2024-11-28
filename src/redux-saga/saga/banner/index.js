import { put, takeEvery, call } from "redux-saga/effects";
import { getBannerFailure, getBannerStart, getBannerSuccess, getSportsbookBannerStart, getSportsbookBannerFailure, getSportsbookBannerSuccess, getHomeBannerStart, getHomeBannerSuccess, getHomeBannerFailure } from "../../redux/banners/index";
import bannerService from "../../services/banner/index";
import { showErrorMessage } from "../../redux/toast/index";

function* getBannerWorker (action) {
  try {
    const response = yield call(bannerService.getBanner, action?.payload)
    const { data, error } = response
    if (data) {
      yield put(getBannerSuccess(data))
    }
    if (error) {
      yield put(getBannerFailure(error))
      yield put(showErrorMessage({ msg: error }));
    }
  }
  catch (error) {
    yield put(getBannerFailure(error))
    yield put(showErrorMessage({ msg: error }));
  }
}

function* getSbBannerWorker (action) {
  try {
    const response = yield call(bannerService.getBanner, action?.payload)
    const { data, error } = response
    if (data) {
      yield put(getSportsbookBannerSuccess(data))
    }
    if (error) {
      yield put(getSportsbookBannerFailure(error))
      yield put(showErrorMessage({ msg: error }));
    }
  }
  catch (error) {
    yield put(getSportsbookBannerFailure(error))
    yield put(showErrorMessage({ msg: error }));
  }
}

function* getHomeBannerWorker (action) {
  try {
    const response = yield call(bannerService.getBanner, action?.payload)
    const { data, error } = response
    if (data) {
      yield put(getHomeBannerSuccess(data))
    }
    if (error) {
      yield put(getHomeBannerFailure(error))
      yield put(showErrorMessage({ msg: error }));
    }
  }
  catch (error) {
    yield put(getHomeBannerFailure(error))
    yield put(showErrorMessage({ msg: error }));
  }
}


function* bannerWatcher () {
  yield takeEvery(getBannerStart.type, getBannerWorker);
  yield takeEvery(getSportsbookBannerStart.type, getSbBannerWorker);
  yield takeEvery(getHomeBannerStart.type, getHomeBannerWorker);
}

export default bannerWatcher;
