import { put, takeEvery } from 'redux-saga/effects';

import i18next from 'i18next';
import {
  toggleTwoFactorSettingStart,
  toggleTwoFactorSettingSuccess,
  toggleTwoFactorSettingFailure,
} from './setting.redux';
import { twoFactorAuthToggleService } from '../../network/services/user.service';
import { updateTwoFactorAuthStatus } from '../user/user.redux';
import notify from '../../helpers/notify.helpers';

function* twoFactorAuthWatcher() {
  yield takeEvery(toggleTwoFactorSettingStart, twoFactorWorker);
}

function* twoFactorWorker(action) {
  try {
    const data = yield twoFactorAuthToggleService(action.payload);
    if (data) {
      notify('SUCCESS', data?.messages || i18next.t('COMMON.UPDATE_SUCCESS'));
      yield put(toggleTwoFactorSettingSuccess());
      yield put(updateTwoFactorAuthStatus(action.payload));
    }
  } catch (error) {
    yield put(toggleTwoFactorSettingFailure());
  }
}

export default twoFactorAuthWatcher;
