/* eslint-disable no-unused-vars */
import { put, takeLatest, call } from 'redux-saga/effects';
import Pusher from 'pusher-js';
import addNotification from 'react-push-notification';
import { getAuthToken } from '../../utils/tokenOps';
import config from '../../config/app.config';
import {
  getUpdateNotificationFailure,
  getUpdateNotificationStart,
  getUpdateNotificationSuccess,
  getUserNotificationFailure,
  getUserNotificationStart,
  getUserNotificationSuccess,
  pusherStart,
  pusherSuccess,
  PusherUnsbscribe,
} from './notifications.redux';
import store from '../../store/store';
import notify from '../../helpers/notify.helpers';
import { getUpdateNotification, getUserNotification } from '../../network/services/notifications.service';
import { logoutSuccess } from '../auth/auth.redux';

function* getUserNotificationWorker(action) {
  try {
    const { data, error } = yield getUserNotification(action.payload);

    if (data) {
      if (action.payload?.notificationLoadMore) {
        yield put(getUserNotificationSuccess({ ...data, notificationLoadMore: true }));
      } else {
        yield put(getUserNotificationSuccess(data));
      }
    } else if (error) {
      notify('ERROR', error?.message);
      yield put(getUserNotificationFailure());
    }
  } catch (error) {
    notify('ERROR', error?.message);
    // console.log("ERROR", error)
  }
}

function* updateUserNotificationWorker(action) {
  try {
    const { data, error } = yield getUpdateNotification(action.payload);
    if (data) {
      yield put(getUpdateNotificationSuccess(data));
    } else if (error) {
      notify('ERROR', error?.message);
      yield put(getUpdateNotificationFailure());
    }
  } catch (error) {
    notify('ERROR', error?.message);
    // console.log("ERROR", error)
  }
}

function connect() {
  // const token = getAuthToken();

  console.log('config', config);

  console.log('cluster', config.PUSHER.pusherAppCluster);
  try {
    const pusher = new Pusher(config.PUSHER.pusherAppKey, {
      cluster: config.PUSHER.pusherAppCluster,
    });

    pusher.connection.bind('connected', (connected) => {
      // console.error("connected", connected);
    });

    pusher.connection.bind('disconnected', (disconnected) => {
      // console.error("disconnected", disconnected);
    });

    pusher.connection.bind('error', (error) => {
      // console.error("error", error);
    });

    pusher.connection.bind('disconnected', () => {});
    return { pusher };
  } catch (error) {
    return { error };
  }
}

function* Pusherworker(action) {
  try {
    const token = getAuthToken();
    if (token) {
      const { pusher } = yield call(connect);
      switch (action.type) {
        case pusherStart.type: {
          const defaultNotificationid = action.payload;
          const channel = pusher.subscribe(`notifications${defaultNotificationid}`);

          channel.bind('all', (data) => {
            store.dispatch(pusherSuccess(data));
            store.dispatch(
              getUserNotificationStart({
                page: 1,
                limit: 10,
                pusher: true,
              })
            );
            addNotification({
              // eslint-disable-next-line no-return-assign
              onClick: () => (window.location.href = '/allnotification'),
              duration: 10000,
              closeButton: 'close',
              title: 'Notification',
              subtitle: data?.data?.reference_type,
              message: data?.data?.notification_message,
              theme: 'darkblue',
              style: { cursor: 'pointer' },
              // native: true // when using native, your OS will handle theming.
            });
          });
          break;
        }

        // case logoutSuccess.type: {
        //   yield put(pusher.disconnect());
        //   break;
        // }

        case PusherUnsbscribe.type: {
          const defaultNotificationid = action.payload;

          pusher.unsubscribe(`notifications${defaultNotificationid}`);
          pusher.unsubscribe(`notifications${defaultNotificationid}`);
          break;
        }

        default: {
          break;
        }
      }
    }
  } catch (error) {
    notify('ERROR', error?.message);
  }
}

function* notificationWatcher() {
  yield takeLatest(getUserNotificationStart.type, getUserNotificationWorker);
  yield takeLatest(getUpdateNotificationStart.type, updateUserNotificationWorker);
  yield takeLatest([pusherStart.type, logoutSuccess.type, PusherUnsbscribe.type], Pusherworker);
}

export default notificationWatcher;
