import { put, takeEvery } from 'redux-saga/effects';

import { getCountriesStart, getCountriesSuccess, getCountriesFailure } from './countries.redux';
import { getCountriesService } from '../../network/services/auth.service';

function* countriesWatcher() {
  yield takeEvery(getCountriesStart.type, getCountriesWorker);
}

function* getCountriesWorker(action) {
  try {
    const data = yield getCountriesService(action.payload);
    if (data && data?.countries) {
      yield put(getCountriesSuccess({ countriesList: data.countries }));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(getCountriesFailure());
    }
  } catch (error) {
    yield put(getCountriesFailure());
  }
}

export default countriesWatcher;
