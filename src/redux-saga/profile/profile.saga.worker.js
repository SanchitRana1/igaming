import { put } from 'redux-saga/effects';
import { changePasswordService, fetchUserService } from '../../network/services/profile.service';
import { changePasswordFailure, changePasswordSuccess, fetchUserFailure, fetchUserSuccess } from './profile.redux';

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
  }
}
