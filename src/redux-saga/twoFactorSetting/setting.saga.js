import { put, takeEvery } from 'redux-saga/effects';
import {
  toggleTwoFactorSettingStart,
  toggleTwoFactorSettingSuccess,
  toggleTwoFactorSettingFailure,
} from './setting.redux';
import { twoFactorAuthToggleService } from '../../network/services/user.service';
import { updateTwoFactorAuthStatus } from '../user/user.redux';
import { fetchUserStart } from '../profile/profile.redux';
import { translateLanguage } from '../../translation';
import { openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';

function* twoFactorAuthWatcher() {
  yield takeEvery(toggleTwoFactorSettingStart, twoFactorWorker);
}

function* twoFactorWorker(action) {
  try {
    const data = yield twoFactorAuthToggleService(action.payload);
    if (data) {
      openSuccessToaster({ message: translateLanguage('updatedSuccessfully') });
      yield put(toggleTwoFactorSettingSuccess());
      yield put(updateTwoFactorAuthStatus(action.payload));
      // Refresh the profile data to update the UI
      yield put(fetchUserStart());
    }
  } catch (error) {
    yield put(toggleTwoFactorSettingFailure());
  }
}

export default twoFactorAuthWatcher;
