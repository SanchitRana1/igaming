/* eslint-disable consistent-return */
import { call, fork, put, race, take, takeEvery } from 'redux-saga/effects';
import { eventChannel } from 'redux-saga';

import { addOddToBetslip, removeOddfromBetslip, updateBets } from './betslip.redux';
import socketOps from '../../../utils/SocketOps';
// import { betslipLiveMatchEvent, betslipPreMatchEvent } from '../../../utils/socket.config';
import isBetEqual from '../../../helpers/isBetEqual';
import config from '../../../config/app.config';
import { decodeSocketData } from '../../../helpers/decompressSocketData';
import { getOddData } from '../../../helpers/sportsbook-redux-saga-helper';

export function connect() {
  const manager = socketOps.getSocketManager(config.SPORTSBOOK_SOCKET_URL);
  const socket = manager.socket('/public');
  return socket;
}

function subscribe(socket, payload) {
  let odd = payload?.betDetails;
  // let msgNumber = 0;
  return eventChannel((emitter) => {
    const handler = async (data) => {
      const decompressedData = await decodeSocketData(data);
      // const decompressedData = data;
      // const messageNumber = decompressedData.data?.messageNumber || 0;
      // if (+messageNumber >= msgNumber || decompressedData?.data?.type === 'betstop') {
      // if (+messageNumber !== 0) {
      //   msgNumber = +messageNumber;
      // }
      console.log('bet data', decompressedData.data);
      const outcome = getOddData(odd, decompressedData.data);
      if (outcome) {
        try {
          odd = outcome;
          emitter(updateBets({ data: outcome, betStatus: null, matchId: null }));
        } catch (err) {
          // eslint-disable-next-line no-console
          console.log(err, 'errorrrr');
        }
      } else if (
        !decompressedData.data?.type &&
        (`${odd?.betStatus}` !== `${decompressedData.data?.betStatus}` ||
          (decompressedData.data?.matchMarkets?.matchMarketId === odd?.matchMarketId &&
            decompressedData.data?.matchMarkets?.status !== odd?.marketStatus))
      ) {
        odd.betStatus = decompressedData.data?.betStatus || 0;
        odd.marketStatus = decompressedData.data?.matchMarkets?.status || 'inactive';
        emitter(
          updateBets({
            data: null,
            matchId: decompressedData?.data?.matchId,
            betStatus: odd.betStatus,
            marketStatus: odd.marketStatus,
          })
        );
      }
      // }
    };
    const matchRoomId = `betslip-${odd.sportId}-${odd.tournamentId}-${odd.matchId}`;
    // const eventName = `${ odd.isLive ? betslipLiveMatchEvent : betslipPreMatchEvent }/${ matchRoomId }`;
    const socketPayload = matchRoomId;

    socket.emit('joinroom', socketPayload, () => {});
    socket.on(matchRoomId, handler);

    return () => {
      socket.emit('leaveroom', socketPayload, () => {});
      socket.off(matchRoomId, handler);
    };
  });
}

function* read(socket, payload) {
  try {
    const channel = yield call(subscribe, socket, payload);
    while (true) {
      const { socketAction, removeOdd } = yield race({
        socketAction: take(channel),
        removeOdd: take(removeOddfromBetslip),
      });
      if (socketAction) {
        yield put(socketAction);
      }
      if (removeOdd) {
        if (isBetEqual(removeOdd.payload.betDetails, payload.betDetails)) {
          channel.close();
        }
      }
    }
  } catch (error) {
    // notify('ERROR', error.message);
  }
}

function* betslipSocketWatcher() {
  yield takeEvery(addOddToBetslip.type, socketWorker);
}

function* socketWorker(action) {
  try {
    const socket = yield call(connect, action.payload);
    yield fork(read, socket, action.payload);
  } catch (error) {
    // notify('ERROR', error.message);
    // yield put(startPoll());
  }
}

export default betslipSocketWatcher;
