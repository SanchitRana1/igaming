import { put, takeLatest } from 'redux-saga/effects';
import {
  changePasswordService,
  fetchCountryService,
  fetchUserService,
  updateUserProfileService,
} from '../../network/services/profile.service';
import {
  changePasswordStart,
  fetchUserStart,
  changePasswordFailure,
  changePasswordSuccess,
  fetchUserFailure,
  fetchUserSuccess,
  updateProfileStart,
  updateProfileSuccess,
  updateProfileFailure,
  fetchCountryStart,
  fetchCountrySuccess,
  fetchCoutryFailure,
} from './profile.redux';
import { translateLanguage } from '../../translation';
import { openWarningToaster, openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';

export function* fetchProfileWorker(action) {
  try {
    const result = yield fetchUserService(action.payload);
    if (result) {
      yield put(fetchUserSuccess(result));
    }
  } catch (error) {
    yield put(fetchUserFailure(error));
  }
}

export function* changePasswordWorker(action) {
  try {
    const result = yield changePasswordService(action.payload);
    if (result) {
      openSuccessToaster({ message: translateLanguage('passwordChangedSuccessfully') });
      yield put(changePasswordSuccess(result));
    }
  } catch (error) {
    yield put(changePasswordFailure(error));
    openWarningToaster({ message: 'something went wrong ...' });
  }
}

export function* updateProfileWorker(action) {
  const type = action.payload?.type;
  const modifiedPayload = { ...action.payload };
  delete modifiedPayload.type;
  try {
    const result = yield updateUserProfileService(modifiedPayload);
    if (result) {
      openSuccessToaster({ message: translateLanguage('profileUpdatedSuccessfully') });
      yield put(updateProfileSuccess({ result, type }));
    }
  } catch (error) {
    yield put(updateProfileFailure({ error, type }));
  }
}

export function* fetchCountryWorker(action) {
  try {
    const result = yield fetchCountryService(action.payload);
    if (result) {
      yield put(fetchCountrySuccess(result.countries));
    }
  } catch (error) {
    yield put(fetchCoutryFailure(error));
  }
}

function* profileWatcher() {
  yield takeLatest(fetchUserStart.type, fetchProfileWorker);
  yield takeLatest(changePasswordStart.type, changePasswordWorker);
  yield takeLatest(updateProfileStart.type, updateProfileWorker);
  yield takeLatest(fetchCountryStart.type, fetchCountryWorker);
}

export default profileWatcher;
