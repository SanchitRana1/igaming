import { put, takeLatest } from 'redux-saga/effects';
import notify from '../../helpers/notify.helpers';
import {
  getChatboxRules,
  getFileSizeValidation,
  getPinnedMsgsService,
  getPreviousChatboxList,
  getUsersList,
  postMessage,
  updateChatboxNotificationStatus,
  updateUnseenCount,
} from '../../network/services/chatbox.service';
import {
  getFileValidationFailure,
  getChatboxFileValidationStart,
  getFileValidationSuccess,
  getPreviousChatboxFailure,
  getPreviousChatboxStart,
  getPreviousChatboxSuccess,
  getUserListFailure,
  getUserListStart,
  getUserListSuccess,
  sendNewMessageFailure,
  sendNewMessageStart,
  sendNewMessageSuccess,
  updateUnseenCountFailure,
  updateUnseenCountStart,
  updateUnseenCountSuccess,
  getChatboxRulesStart,
  getChatboxRulesSuccess,
  getChatboxRulesFailure,
  updateChatboxNotificationStatusSuccess,
  updateChatboxNotificationStatusFailure,
  updateChatboxNotificationStatusStart,
  getPinnedMsgStart,
  getPinnedMsgSuccess,
  getPinnedMsgFailure,
} from './chatbox.redux';
import { objectToFormData } from '../../helpers/helper';

function* chatboxWatcher() {
  yield takeLatest(sendNewMessageStart.type, sendNewMessageWorker);
  yield takeLatest(getUserListStart.type, getUserListWorker);
  yield takeLatest(getPreviousChatboxStart.type, getChatboxListWorker);
  yield takeLatest(updateUnseenCountStart.type, updateUnseenCountWorker);
  yield takeLatest(getChatboxFileValidationStart.type, getSizeValidationWorker);
  yield takeLatest(getChatboxRulesStart.type, getRulesWorker);
  yield takeLatest(updateChatboxNotificationStatusStart.type, editChatboxNotificationStatusWorker);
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

function* getChatboxListWorker() {
  try {
    const resp = yield getPreviousChatboxList({
      language: 'en',
    });
    if (resp) yield put(getPreviousChatboxSuccess(resp));
  } catch (error) {
    yield put(getPreviousChatboxFailure());
  }
}

function* getRulesWorker() {
  try {
    const data = yield getChatboxRules();
    if (data) yield put(getChatboxRulesSuccess(data?.messageResult));
  } catch (error) {
    yield put(getChatboxRulesFailure());
  }
}

function* editChatboxNotificationStatusWorker(action) {
  try {
    const data = yield updateChatboxNotificationStatus(action.payload);
    notify('SUCCESS', 'Notification Status Updated Successfully');
    yield put(updateChatboxNotificationStatusSuccess({ chatboxNotification: !!data?.userDetail?.chatboxNotification }));
  } catch (e) {
    yield put(updateChatboxNotificationStatusFailure());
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

export default chatboxWatcher;
