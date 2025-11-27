import { put, takeEvery } from 'redux-saga/effects';
import { togglePrivateProfileStart, togglePrivateProfileSuccess, togglePrivateProfileFailure } from './private.redux';
import { updatePrivateService } from '../../network/services/user.service';
import { fetchUserStart } from '../profile/profile.redux';
import { translateLanguage } from '../../translation';
import { openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';

function* privateProfileWatcher() {
  yield takeEvery(togglePrivateProfileStart, privateProfileWorker);
}

function* privateProfileWorker(action) {
  try {
    const data = yield updatePrivateService(action.payload);
    if (data) {
      openSuccessToaster({ message: translateLanguage('updatedSuccessfully') });
      yield put(togglePrivateProfileSuccess());
      yield put(fetchUserStart());
    }
  } catch (error) {
    yield put(togglePrivateProfileFailure());
  }
}

export default privateProfileWatcher;
