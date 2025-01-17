import { put, takeEvery, takeLatest } from 'redux-saga/effects';

import {
  getCmsListStart,
  getCmsListSuccess,
  getCmsListFailure,
  getCmsContentStart,
  getCmsContentSuccess,
  getCmsContentFailure,
} from './cms.redux';
import { getCmsData, getCmsContent } from '../../network/services/cms.service';

function* cmsWatcher() {
  yield takeLatest(getCmsListStart.type, cmsWorker);
  yield takeEvery(getCmsContentStart.type, cmsContentWorker);
}

function* cmsWorker(action) {
  try {
    const data = yield getCmsData(action.payload);
    if (data) {
      const aboutUsIndex = data?.findIndex((item) => `${ item.cmsCategoryId }` === '1');
      let aboutUs = null;
      const cmsList = [ ...data ];
      if (aboutUsIndex !== -1) {
        cmsList.splice(aboutUsIndex, 1);
        if (data[ aboutUsIndex ]?.pages[ 0 ]?.pageId) {
          aboutUs = data[ aboutUsIndex ];
          yield put(getCmsContentStart({ pageId: Number(aboutUs?.pages[ 0 ]?.pageId), aboutUs: true }));
        }
      }
      yield put(getCmsListSuccess(cmsList));
    }
    if (data?.errors) {
      yield put(getCmsListFailure());
    }
  } catch (error) {
    yield put(getCmsListFailure());
  }
}

function* cmsContentWorker(action) {
  try {
    const data = yield getCmsContent({ pageId: action.payload.pageId });
    if (data) {
      yield put(getCmsContentSuccess({ content: data?.[ 0 ] || null, aboutUs: !!action.payload?.aboutUs }));
    }
    if (data?.errors) {
      yield put(getCmsContentFailure());
    }
  } catch (error) {
    yield put(getCmsContentFailure());
  }
}

export default cmsWatcher;
