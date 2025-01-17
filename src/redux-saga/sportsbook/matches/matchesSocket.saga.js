// import { call, fork, put, race, take, takeEvery } from 'redux-saga/effects';
// import { eventChannel } from 'redux-saga';

// import socketOps from '../../../utils/SocketOps';
// import { startEventsPolling, closeEventsSocket, updateEvents } from './matches.redux';
// import config from '../../../config/app.config';

// export function connect() {
//   const manager = socketOps.getSocketManager(config.SPORTSBOOK_SOCKET_URL);
//   const socket = manager.socket('/public');
//   return socket;
// }

// function subscribe(socket, payload) {
//   const { eventNames, topMatches = false } = payload;
//   return eventChannel((emitter) => {
//     // eslint-disable-next-line consistent-return
//     const handler = (data) => {
//       try {
//         return emitter(updateEvents({ data, topMatches }));
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.log(err);
//       }
//     };
//     const socketPayload = JSON.stringify(eventNames);
//     socket.emit('joinroom', socketPayload, () => {});
//     eventNames.forEach((name) => {
//       socket.on(name, handler);
//     });
//     return () => {
//       socket.emit('leaveroom', socketPayload, () => {});
//       eventNames.forEach((name) => {
//         socket.off(name, handler);
//       });
//     };
//   });
// }

// function* read(socket, payload) {
//   try {
//     const channel = yield call(subscribe, socket, payload);
//     while (true) {
//       const { socketAction, closeChannel } = yield race({
//         socketAction: take(channel),
//         closeChannel: take(closeEventsSocket),
//       });
//       if (socketAction) {
//         yield put(socketAction);
//       }
//       if (closeChannel) {
//         const {
//           tournamentId = null,
//           topMatches = null,
//           tournamentSocket = null,
//           isLive = false,
//         } = closeChannel.payload;
//         if (!topMatches && `${ tournamentId }` === `${ payload?.tournamentId }` && payload?.isLive === isLive) {
//           channel.close();
//         }
//         if (topMatches && !tournamentId && payload?.isLive === isLive) {
//           channel.close();
//         }
//         if (tournamentSocket === 'OFF' && payload?.tournamentId) {
//           channel.close();
//         }
//       }
//     }
//   } catch (error) {
//     // notify('ERROR', error.message);
//   }
// }

// function* matchSocket() {
//   yield takeEvery(startEventsPolling.type, socketWorker);
// }

// function* socketWorker(action) {
//   try {
//     const socket = yield call(connect, action.payload);
//     yield fork(read, socket, action.payload);
//   } catch (error) {
//     // notify('ERROR', error.message);
//     // yield put(startPoll());
//   }
// }

// export default matchSocket;
