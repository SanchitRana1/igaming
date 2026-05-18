// /* eslint-disable consistent-return */
// import { call, fork, put, race, take, takeLatest } from 'redux-saga/effects';
// import { eventChannel } from 'redux-saga';

// import { closeSingleEventSocket, startSingleEventPolling, updateSingleEvent } from './singleEvent.redux';
// import socketOps from '../../../utils/SocketOps';
// import config from '../../../config/app.config';
// import decompressSocketData from '../../../helpers/decompressSocketData';

// export function connect() {
//   const manager = socketOps.getSocketManager(config.SPORTSBOOK_SOCKET_URL);
//   const socket = manager.socket('/public');
//   return socket;
// }

// function subscribe(socket, payload) {
//   const eventNames = payload.eventNames;
//   return eventChannel((emitter) => {
//     const handler = async (data) => {
//       try {
//         // console.log(data)
//         const decompressedData = await decompressSocketData(data);
//         const { matchMarkets, providerMatchId, messageNumber } = decompressedData.data;
//         const receivingTime = Date.now();
//         // eslint-disable-next-line no-console
//         console.log(
//           `Receiving ${ providerMatchId }-${ matchMarkets.market.providerMarketId }-${ messageNumber } - ${ receivingTime } BetradarDifferenceTime ${ (+receivingTime - messageNumber) / 1000 }`
//         );
//         emitter(updateSingleEvent({ data: decompressedData.data }));
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.log(err, 'errorrrr');
//       }
//     };
//     const socketPayload = JSON.stringify(eventNames);
//     socket.emit('joinroom', socketPayload, () => {});
//     socket.on(eventNames[ 0 ], handler);

//     return () => {
//       socket.emit('leaveroom', socketPayload, () => {});
//       socket.off(eventNames[ 0 ], handler);
//     };
//   });
// }

// function* read(socket, payload) {
//   try {
//     const channel = yield call(subscribe, socket, payload);
//     while (true) {
//       const { socketAction, closeChannel } = yield race({
//         socketAction: take(channel),
//         closeChannel: take(closeSingleEventSocket),
//       });
//       if (socketAction) {
//         yield put(socketAction);
//       }
//       if (closeChannel) {
//         channel.close();
//       }
//     }
//   } catch (error) {
//     // notify('ERROR', error.message);
//   }
// }

// function* socketWatcher() {
//   yield takeLatest(startSingleEventPolling.type, socketWorker);
// }

// function* socketWorker(action) {
//   try {
//     const socket = yield call(connect, action.payload);
//     yield fork(read, socket, action.payload);
//   } catch (error) {
//     // yield put(startPoll());
//   }
// }

// export default socketWatcher;
