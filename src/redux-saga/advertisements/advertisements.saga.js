/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { put, takeLatest } from 'redux-saga/effects';

import getAdvertisements from '../../network/services/advertisements.service';
import { getAdvertisementsFailure, getAdvertisementsStart, getAdvertisementsSuccess } from './advertisements.redux';

function* advertisementWatcher() {
  yield takeLatest(getAdvertisementsStart.type, adWorker);
}

function* adWorker(action) {
  try {
    const data = yield getAdvertisements(action.payload);
    if (data) {
      yield put(getAdvertisementsSuccess(data));
    }
    if (data.errors) {
      yield put(getAdvertisementsFailure());
    }
  } catch (error) {
    yield put(getAdvertisementsFailure());
  }
}

export default advertisementWatcher;
