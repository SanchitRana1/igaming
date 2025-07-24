import { call, fork, put, race, take, takeLatest } from 'redux-saga/effects';
import { eventChannel } from 'redux-saga';
import config from '../../../config/app.config';
import notify from '../../../helpers/notify.helpers';
import { addNewBetByWS, startLiveBetsPoll } from './casinoBets.redux';
import socketOps from '../../../utils/SocketOps';

function connect() {
  const manager = socketOps.getSocketManager(config.SOCKET.BACKEND_SOCKET_URL);
  const socket = manager.socket('/public');
  console.log('socket', socket);

  return socket;
}

function subscribe(socket) {
  return eventChannel((emitter) => {
    // eslint-disable-next-line consistent-return
    const updateBets = (data) => {
      if (data) {
        return emitter(addNewBetByWS(data));
      }
    };
    socket.on('player_live_bets', updateBets);
    return () => {};
  });
}

function* read(socket, userId) {
  try {
    const channel = yield call(subscribe, socket, userId);
    while (true) {
      const { socketAction } = yield race({
        socketAction: take(channel),
      });
      if (socketAction) {
        yield put(socketAction);
      }
    }
  } catch (error) {
    notify('ERROR', error.message);
  }
}

function* socketWorker(action) {
  try {
    const socket = yield call(connect, action.payload);
    yield fork(read, socket, action.payload);
  } catch (error) {
    notify('ERROR', error.message);
    yield put(startLiveBetsPoll());
  }
}

function* liveBetsSocketWatcher() {
  yield takeLatest(startLiveBetsPoll.type, socketWorker);
}

export default liveBetsSocketWatcher;
