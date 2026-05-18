/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { put, takeLatest } from 'redux-saga/effects';

import { getBannerData, updateBannerCount } from '../../network/services/banner.service';
import {
  getBannerListFailure,
  getBannerListStart,
  getBannerListSuccess,
  updateCountStart,
  updateCountSuccess,
  updateCountFailure,
} from './banner.redux';

function* bannerWatcher() {
  yield takeLatest(getBannerListStart.type, bannerWorker);
  yield takeLatest(updateCountStart.type, updatebannerCountWorker);
}

function* bannerWorker(action) {
  try {
    const data = yield getBannerData(action.payload);
    if (data) {
      yield put(getBannerListSuccess(data));
    }
    if (data?.errors) {
      yield put(getBannerListFailure());
    }
  } catch (error) {
    yield put(getBannerListFailure());
  }
}

function* updatebannerCountWorker(action) {
  try {
    const data = yield updateBannerCount(action.payload?.data);
    window.open(action?.payload?.redirectLink, '_blank', 'noopener,noreferrer');
    if (data) {
      yield put(updateCountSuccess());
    }
    if (data?.errors) {
      yield put(updateCountFailure());
    }
  } catch (error) {
    yield put(updateCountFailure());
  }
}

export default bannerWatcher;
