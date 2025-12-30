import { put, takeLatest } from 'redux-saga/effects';
import notify from '../../helpers/notify.helpers';
import {
  getBetslipRules,
  getFileSizeValidation,
  getPinnedMsgsService,
  getPreviousBetslipList,
  getUsersList,
  postMessage,
  updateBetslipNotificationStatus,
  updateUnseenCount,
} from '../../network/services/betslip.service';
import {
  getFileValidationFailure,
  getBetslipFileValidationStart,
  getFileValidationSuccess,
  getPreviousBetslipFailure,
  getPreviousBetslipStart,
  getPreviousBetslipSuccess,
  getUserListFailure,
  getUserListStart,
  getUserListSuccess,
  sendNewMessageFailure,
  sendNewMessageStart,
  sendNewMessageSuccess,
  updateUnseenCountFailure,
  updateUnseenCountStart,
  updateUnseenCountSuccess,
  getBetslipRulesStart,
  getBetslipRulesSuccess,
  getBetslipRulesFailure,
  updateBetslipNotificationStatusSuccess,
  updateBetslipNotificationStatusFailure,
  updateBetslipNotificationStatusStart,
  getPinnedMsgStart,
  getPinnedMsgSuccess,
  getPinnedMsgFailure,
} from './betslip.redux';
import { objectToFormData } from '../../helpers/helper';

function* betslipWatcher() {
  yield takeLatest(sendNewMessageStart.type, sendNewMessageWorker);
  yield takeLatest(getUserListStart.type, getUserListWorker);
  yield takeLatest(getPreviousBetslipStart.type, getBetslipListWorker);
  yield takeLatest(updateUnseenCountStart.type, updateUnseenCountWorker);
  yield takeLatest(getBetslipFileValidationStart.type, getSizeValidationWorker);
  yield takeLatest(getBetslipRulesStart.type, getRulesWorker);
  yield takeLatest(updateBetslipNotificationStatusStart.type, editBetslipNotificationStatusWorker);
  yield takeLatest(getPinnedMsgStart.type, getPinnedMsgWorker);
}

function* sendNewMessageWorker(action) {
  try {
    const resp = yield postMessage(objectToFormData(action.payload));
    if (resp) yield put(sendNewMessageSuccess());
  } catch (error) {
    // console.log('error', error);
    notify('ERROR', 'Error while sending message!');
    yield put(sendNewMessageFailure(action?.payload));
  }
}

function* getSizeValidationWorker() {
  try {
    const { result, error } = yield getFileSizeValidation();
    if (result) yield put(getFileValidationSuccess(result?.extraSmall?.size));
    if (error) {
      yield put(getFileValidationFailure());
    }
  } catch (error) {
    yield put(getFileValidationFailure());
  }
}

function* getUserListWorker(action) {
  try {
    const { search } = action && action.payload;
    const data = yield getUsersList({ search });
    if (data) yield put(getUserListSuccess(data?.result || []));
    if (!data) {
      yield put(getUserListFailure());
    }
  } catch (error) {
    yield put(getUserListFailure());
  }
}

function* updateUnseenCountWorker() {
  try {
    const { error } = yield updateUnseenCount();
    if (!error) yield put(updateUnseenCountSuccess());
    if (error) {
      yield put(updateUnseenCountFailure());
    }
  } catch (error) {
    yield put(updateUnseenCountFailure());
  }
}

function* getBetslipListWorker() {
  try {
    const resp = yield getPreviousBetslipList({
      language: 'en',
    });
    if (resp) yield put(getPreviousBetslipSuccess(resp));
  } catch (error) {
    yield put(getPreviousBetslipFailure());
  }
}

function* getRulesWorker() {
  try {
    const data = yield getBetslipRules();
    if (data) yield put(getBetslipRulesSuccess(data?.messageResult));
  } catch (error) {
    yield put(getBetslipRulesFailure());
  }
}

function* editBetslipNotificationStatusWorker(action) {
  try {
    const data = yield updateBetslipNotificationStatus(action.payload);
    notify('SUCCESS', 'Notification Status Updated Successfully');
    yield put(updateBetslipNotificationStatusSuccess({ betslipNotification: !!data?.userDetail?.betslipNotification }));
  } catch (e) {
    yield put(updateBetslipNotificationStatusFailure());
    notify('ERROR', 'Error while updating notification status!');
  }
}

function* getPinnedMsgWorker(action) {
  try {
    const data = yield getPinnedMsgsService(action.payload);
    yield put(getPinnedMsgSuccess({ pinnedMsgs: data?.reversedRows || [] }));
  } catch (e) {
    yield put(getPinnedMsgFailure());
    notify('ERROR', 'Error while updating notification status!');
  }
}

export default betslipWatcher;
