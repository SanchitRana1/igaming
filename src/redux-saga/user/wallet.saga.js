import { call, fork, put, race, take, takeLatest } from 'redux-saga/effects';
import { eventChannel } from 'redux-saga';
// import { Manager } from 'socket.io-client';
import { logoutStart } from '../auth/auth.redux';
import config from '../../config/app.config';
import notify from '../../helpers/notify.helpers';
// import { getAuthToken } from '../../utils/tokenOps';
import { startPoll, updateWalletBalance } from './user.redux';
import { addNewWSBetInMyBets } from '../casino/casinoBets/casinoBets.redux';
import socketOps from '../../utils/SocketOps';
// import session from "../../../utils/session";

export function connect() {
  const manager = socketOps.getSocketPrivateManager(config.SOCKET_URL.BACKEND_SOCKET_URL);
  const socket = manager.socket('/private');
  return socket;
}

function* read(socket, userId) {
  try {
    const channel = yield call(subscribe, socket, userId);
    while (true) {
      const { logoutAction, socketAction } = yield race({
        logoutAction: take(logoutStart.type),
        socketAction: take(channel),
      });
      if (logoutAction) {
        channel.close();
        socket.close();
      } else {
        yield put(socketAction);
      }
    }
  } catch (error) {
    notify('ERROR', error.message);
  }
}

function subscribe(socket) {
  return eventChannel((emitter) => {
    // eslint-disable-next-line consistent-return
    const getBalance = (data) => {
      if (data) {
        return emitter(updateWalletBalance(data));
      }
    };
    // eslint-disable-next-line consistent-return
    const updateMyBets = (data) => {
      if (data) {
        return emitter(addNewWSBetInMyBets(data));
      }
    };
    socket.on('getBalance', getBalance);
    socket.on('player_own_bets_live', updateMyBets);
    return () => {};
  });
}

function* socketWatcher() {
  yield takeLatest(startPoll.type, socketWorker);
}

function* socketWorker(action) {
  try {
    const socket = yield call(connect, action.payload);
    yield fork(read, socket, action.payload);
  } catch (error) {
    // console.log(error, 'socket');
    // notify('ERROR', error.message);
    yield put(startPoll());
  }
}

export default socketWatcher;
