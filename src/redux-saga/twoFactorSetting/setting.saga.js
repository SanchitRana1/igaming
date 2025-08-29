import { put, takeEvery } from 'redux-saga/effects';
import {
  toggleTwoFactorSettingStart,
  toggleTwoFactorSettingSuccess,
  toggleTwoFactorSettingFailure,
} from './setting.redux';
import { twoFactorAuthToggleService } from '../../network/services/user.service';
import { updateTwoFactorAuthStatus } from '../user/user.redux';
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
    }
  } catch (error) {
    yield put(toggleTwoFactorSettingFailure());
  }
}

export default twoFactorAuthWatcher;
