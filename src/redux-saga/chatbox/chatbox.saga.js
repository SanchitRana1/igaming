import { put, takeLatest } from 'redux-saga/effects';
import notify from '../../helpers/notify.helpers';
import {
  getChatRules,
  getFileSizeValidation,
  getPinnedMsgsService,
  getPrevousChatsList,
  getUsersList,
  postMessage,
  updateChatNotificationStatus,
  updateUnseenCount,
} from '../../network/services/chatbox.service';
import {
  getFileValidationFailure,
  getChatFileValidationStart,
  getFileValidationSuccess,
  getPreviousChatsFailure,
  getPreviousChatsStart,
  getPreviousChatsSuccess,
  getUserListFailure,
  getUserListStart,
  getUserListSuccess,
  sendNewMessageFailure,
  sendNewMessageStart,
  sendNewMessageSuccess,
  updateUnseenCountFailure,
  updateUnseenCountStart,
  updateUnseenCountSuccess,
  getChatRulesStart,
  getChatRulesSuccess,
  getChatRulesFailure,
  updateChatNotificationStatusSuccess,
  updateChatNotificationStatusFailure,
  updateChatNotificationStatusStart,
  getPinnedMsgStart,
  getPinnedMsgSuccess,
  getPinnedMsgFailure,
} from './chatbox.redux';
import { objectToFormData } from '../../helpers/helper';

function* chatboxWatcher() {
  yield takeLatest(sendNewMessageStart.type, sendNewMessageWorker);
  yield takeLatest(getUserListStart.type, getUserListWorker);
  yield takeLatest(getPreviousChatsStart.type, getChatListWorker);
  yield takeLatest(updateUnseenCountStart.type, updateUnseenCountWorkder);
  yield takeLatest(getChatFileValidationStart.type, getSizeValidationWorker);
  yield takeLatest(getChatRulesStart.type, getRulesWorker);
  yield takeLatest(updateChatNotificationStatusStart.type, editChatNotificationStatusWorker);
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

function* updateUnseenCountWorkder() {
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

function* getChatListWorker() {
  try {
    const resp = yield getPrevousChatsList({
      language: 'en',
    });
    if (resp) yield put(getPreviousChatsSuccess(resp));
  } catch (error) {
    yield put(getPreviousChatsFailure());
  }
}

function* getRulesWorker() {
  try {
    const data = yield getChatRules();
    if (data) yield put(getChatRulesSuccess(data?.messageResult));
  } catch (error) {
    yield put(getChatRulesFailure());
  }
}

function* editChatNotificationStatusWorker(action) {
  try {
    const data = yield updateChatNotificationStatus(action.payload);
    notify('SUCCESS', 'Notification Status Updated Successfully');
    yield put(updateChatNotificationStatusSuccess({ chatNotification: !!data?.userDetail?.chatNotification }));
  } catch (e) {
    yield put(updateChatNotificationStatusFailure());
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
