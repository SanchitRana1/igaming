import { put, takeLatest } from 'redux-saga/effects';
import {
  changePasswordService,
  deleteProfilePicService,
  fetchCountryService,
  fetchUserService,
  updateUserProfileService,
  uploadProfilePicService,
} from '@network/services/profile.service';
import { openWarningToaster, openSuccessToaster } from '@network/interceptors/handlers/toaster.helpers';
import { translateLanguage } from '@translation';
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
  uploadProfilePicStart,
  deleteProfilePicStart,
  uploadProfilePicSuccess,
  uploadProfilePicFailure,
  deleteProfilePicSuccess,
  deleteProfilePicFailure,
} from './profile.redux';
import { removeAuthToken } from '../../utils/tokenOps';

export function* fetchProfileWorker(action) {
  try {
    const result = yield fetchUserService(action.payload);
    if (result) {
      yield put(fetchUserSuccess(result));
    }
  } catch (error) {
    removeAuthToken();
    window.location.href = '/';
    // yield put(showErrorMessage({ msg: error.message }));
    // yield put(getUserDataFailure());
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
    let errorMessage;
    if (error?.message === 'OLD_PASSWORD_INCORRECT') {
      errorMessage = translateLanguage('oldPassworedIsWrong');
    } else {
      errorMessage = error?.message || translateLanguage('somethingWentWrong');
      if (errorMessage && errorMessage.includes('_')) {
        errorMessage = errorMessage.replace(/_/g, ' ').toLowerCase();
        errorMessage = errorMessage.charAt(0).toUpperCase() + errorMessage.slice(1);
      }
    }

    openWarningToaster({ message: errorMessage });
  }
}

export function* updateProfileWorker(action) {
  const { type, noMsg } = action.payload;
  const modifiedPayload = { ...action.payload };
  delete modifiedPayload.type;
  delete modifiedPayload.noMsg;
  console.log({ noMsg });
  try {
    const result = yield updateUserProfileService(modifiedPayload);
    if (result) {
      if (!noMsg) {
        openSuccessToaster({ message: translateLanguage('profileUpdatedSuccessfully') });
      }
      yield put(updateProfileSuccess({ result, type }));
      yield put(fetchUserStart());
    }
  } catch (error) {
    let errorMessage;
    if (typeof error?.message === 'string') {
      errorMessage = error?.message;
    } else if (error?.message && typeof error?.message === 'object') {
      errorMessage = Object.values(error?.message)[0];
    } else {
      errorMessage = 'Something went wrong. Please try again.';
    }
    openWarningToaster({ message: errorMessage });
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

export function* uploadProfilePicWorker(action) {
  try {
    const result = yield uploadProfilePicService(action.payload);
    if (result) {
      yield put(uploadProfilePicSuccess(result));
    }
  } catch (error) {
    yield put(uploadProfilePicFailure(error));
  }
}

export function* deleteProfilePicWorker(action) {
  try {
    const result = yield deleteProfilePicService(action.payload);
    if (result) {
      yield put(deleteProfilePicSuccess(result.countries));
    }
  } catch (error) {
    yield put(deleteProfilePicFailure(error));
  }
}

function* profileWatcher() {
  yield takeLatest(fetchUserStart.type, fetchProfileWorker);
  yield takeLatest(changePasswordStart.type, changePasswordWorker);
  yield takeLatest(updateProfileStart.type, updateProfileWorker);
  yield takeLatest(fetchCountryStart.type, fetchCountryWorker);
  yield takeLatest(uploadProfilePicStart.type, uploadProfilePicWorker);
  yield takeLatest(deleteProfilePicStart.type, deleteProfilePicWorker);
}

export default profileWatcher;
