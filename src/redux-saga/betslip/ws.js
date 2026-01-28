import { call, fork, put, race, take, takeLatest } from 'redux-saga/effects';
import { eventChannel } from 'redux-saga';
import config from '../../config/app.config';
import notify from '../../helpers/notify.helpers';
import { setActivePlayers, setNewMessageByWS, setPlayerUnseenMessage, startBetslipPoll } from './betslip.redux';
import socketOps from '../../utils/SocketOps';

function connect() {
  const manager = socketOps.getSocketManager(config.BETSLIP_SOCKET_URL);
  const socket = manager.socket('/public');
  return socket;
}

function subscribe(socket) {
  return eventChannel((emitter) => {
    // eslint-disable-next-line consistent-return
    const updateBetslip = (data) => {
      if (data) {
        return emitter(setNewMessageByWS(data));
      }
    };
    // eslint-disable-next-line consistent-return
    const updateUnseenCount = (data) => {
      if (data) {
        return emitter(setPlayerUnseenMessage(data?.PlayerUnSeenMentionCount));
      }
    };
    // eslint-disable-next-line consistent-return
    const updateActivePlayersCount = (data) => {
      if (data) {
        return emitter(setActivePlayers(data?.activeUserCount));
      }
    };
    socket.on('newBetslipMessage', updateBetslip);
    socket.on('playerUnSeenMentionCount', updateUnseenCount);
    socket.on('activeUsers', updateActivePlayersCount);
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
    yield put(startBetslipPoll());
  }
}

function* betslipSocketWatcher() {
  yield takeLatest(startBetslipPoll.type, socketWorker);
}

export default betslipSocketWatcher;
