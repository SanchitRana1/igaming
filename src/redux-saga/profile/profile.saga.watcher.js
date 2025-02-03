import { takeLatest } from 'redux-saga/effects';
import { changePasswordStart, fetchUserStart } from './profile.redux';
import { changePasswordWorker, fetchProfileWorker } from './profile.saga.worker';

function* profileWatcher() {
  yield takeLatest(fetchUserStart.type, fetchProfileWorker);
  yield takeLatest(changePasswordStart.type, changePasswordWorker);
}

export default profileWatcher;
