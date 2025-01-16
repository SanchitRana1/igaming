import { delay, put, takeEvery } from 'redux-saga/effects';
import i18next from 'i18next';

import {
  resetPasswordStart,
  resetPasswordSuccess,
  resetPasswordFailure,
  changePasswordStart,
  changePasswordSuccess,
  changePasswordFailure,
  resetPasswordState,
} from './resetPassword.redux';
import notify from '../../helpers/notify.helpers';
import { notifyError } from '../../helpers/helper';
import { changePassword, resetPassword } from '../../network/services/auth.service';
import { navigateTo } from '../UI/UI.redux';

function* resetPasswordWatcher() {
  yield takeEvery([ resetPasswordStart.type, changePasswordStart.type ], resetPasswordWorker);
}

function* resetPasswordWorker(action) {
  try {
    switch (action.type) {
      case resetPasswordStart.type: {
        const data = yield resetPassword(action.payload);
        if (data) {
          notify('SUCCESS', i18next.t('COMMON.PASSWORD_RESET'));
          yield put(resetPasswordSuccess());
          yield delay(2000);
          yield put(navigateTo('/casino'));
          yield put(resetPasswordState());
        }
        break;
      }
      case changePasswordStart.type: {
        const data = yield changePassword(action.payload);
        if (data) {
          notify('SUCCESS', i18next.t('COMMON.PASSWORD_RESET'));
          yield put(changePasswordSuccess());
        }
        break;
      }
      default:
        break;
    }
  } catch (error) {
    switch (action.type) {
      case resetPasswordStart.type: {
        yield put(resetPasswordFailure());
        break;
      }
      case changePasswordStart.type: {
        yield put(changePasswordFailure());
        break;
      }
      default:
        break;
    }
    notifyError(error);
    yield put(resetPasswordFailure());
  }
}

export default resetPasswordWatcher;
