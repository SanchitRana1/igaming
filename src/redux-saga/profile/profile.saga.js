import { put, takeLatest } from 'redux-saga/effects';
import {
  changePasswordService,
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
} from './profile.redux';
import { openWarningToaster } from '../../network/interceptors/handlers/toaster.helpers';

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
      yield put(changePasswordSuccess(result));
    }
  } catch (error) {
    yield put(changePasswordFailure(error));
    openWarningToaster({ message: 'something went wrong ...' });
  }
}

export function* updateProfileWorker(action) {
  const modifiedPayload = { ...action.payloa };
  delete modifiedPayload.type;
  try {
    const result = yield updateUserProfileService(modifiedPayload);
    if (result) {
      yield put(changePasswordSuccess(result));
    }
  } catch (error) {
    yield put(changePasswordFailure(error));
  }
}

function* profileWatcher() {
  yield takeLatest(fetchUserStart.type, fetchProfileWorker);
  yield takeLatest(changePasswordStart.type, changePasswordWorker);
  yield takeLatest(updateProfileStart.type, updateProfileWorker);
}

export default profileWatcher;
