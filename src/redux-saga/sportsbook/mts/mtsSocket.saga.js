import { call, fork, put, race, take, takeLatest } from 'redux-saga/effects';
import { eventChannel } from 'redux-saga';

import { startMtsPolling, stopMtsPolling } from './mts.redux';
import config from '../../../config/app.config';
import socketOps from '../../../utils/SocketOps';
import notify from '../../../helpers/notify.helpers';
import { notifyMtsMsg } from '../../../helpers/sportsbook-redux-saga-helper';

export function connect() {
  const manager = socketOps.getSocketPrivateManager(config.SOCKET.BACKEND_SOCKET_URL);
  const socket = manager.socket('/private');
  console.log('MTS SOCKET CONNECTED', socket?.connected);
  return socket;
}

function subscribe(socket, userId) {
  return eventChannel(() => {
    const handler = (data) => {
      try {
        if (data) {
          // eslint-disable-next-line no-debugger
          console.log('MTS STATUS DATA', data);
          notifyMtsMsg(data);
        }
      } catch (err) {
        console.log('MTS STATUS DATA', data);

        // console.log(err, 'errorrrr');
      }
    };
    const cashouthandler = (data) => {
      try {
        if (data) {
          const { betSlipId, mtsStatus } = data;
          if (mtsStatus === 'rejected') {
            notify('ERROR', `Cashout not successful, BetslipId - ${betSlipId}`, 'top-center', { toastId: betSlipId });
          } else {
            notify('SUCCESS', `Cashout successful, BetslipId - ${betSlipId}`, 'top-center', { toastId: betSlipId });
          }
        }
      } catch (err) {
        // console.log(err, 'errorrrr');
      }
    };
    console.log('MTS SUBSCRIBE SOCKET', socket);
    socket.on(`/mtsStatus:${userId}`, handler);
    socket.emit(`mts_status:${userId}`, {}, () => {
      console.log('MTS ');
    });
    socket.on(`mts_status`, handler);

    socket.emit(`mts_cashout_msg:${userId}`, {}, () => {});
    socket.on(`mts_cashout_msg`, cashouthandler);

    return () => {
      socket.off(`mts_status`, handler);
      socket.off(`mts_cashout_msg`, cashouthandler);
    };
  });
}

function* read(socket, payload) {
  try {
    const channel = yield call(subscribe, socket, payload);
    while (true) {
      const { socketAction, closeChannel } = yield race({
        socketAction: take(channel),
        closeChannel: take(stopMtsPolling),
      });
      if (socketAction) {
        yield put(socketAction);
      }
      if (closeChannel) {
        channel.close();
      }
    }
  } catch (error) {
    // notify('ERROR', error.message);
  }
}

function* mtsWatcher() {
  yield takeLatest(startMtsPolling.type, mtsWorker);
}

function* mtsWorker(action) {
  try {
    const socket = yield call(connect, action.payload);
    yield fork(read, socket, action.payload?.userId);
  } catch (error) {
    // notify('ERROR', error.message);
    // yield put(startPoll());
  }
}

export default mtsWatcher;
