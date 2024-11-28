import {
  call,
  fork,
  put,
  race,
  take,
  takeEvery,
  takeLatest
} from "redux-saga/effects";
import { eventChannel } from "redux-saga";

import { showErrorMessage } from "../../redux/toast/index";
import {
  getTopMatchesStart,
  getTopMatchesSuccess,
  getTopMatchesFailure,
  updateTopMatchesWithSocketData
} from "../../redux/topMatches";
import topMatchesService from "../../services/topMatches";
import {
  decodeSocketData,
  joinRooms,
  leaveRooms
} from "../../../SportsBookNode/utils/common/functions";
import {
  liveSocket,
  preLiveSocket,
  topDashboardLiveMatchEvent,
  topDashboardPreMatchEvent
} from "../../../SportsBookNode/utils/common/socket.config";
import { closeChannels } from "../../redux/common";

function* topMatchesWatcher() {
  yield takeLatest(getTopMatchesStart.type, topMatchesWorker);
  yield takeEvery(getTopMatchesSuccess.type, socketWorker);
}

function subscribe(payload) {
  return eventChannel((emitter) => {
    const handler = async (data) => {
      try {
        const data_1 = await decodeSocketData(data);
        return emitter(
          updateTopMatchesWithSocketData({
            ...data_1?.data
          })
        );
      } catch (err) {
        console.log(err);
      }
    };
    if (payload?.data?.matchList?.length) {
      joinRooms({
        matches: payload?.data?.matchList,
        liveSocket,
        preLiveSocket,
        liveEvent: topDashboardLiveMatchEvent,
        preLiveEvent: topDashboardPreMatchEvent
      });
      for (const match of payload.data.matchList) {
        const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
        const eventName = match.isLive
          ? `${topDashboardLiveMatchEvent}/${matchRoomId}`
          : `${topDashboardPreMatchEvent}/${matchRoomId}`;
        const socket = match.isLive ? liveSocket : preLiveSocket;
        socket.on(`${eventName}`, handler);
      }
    }
    return () => {
      if (payload?.data?.matchList?.length) {
        leaveRooms({
          matches: payload?.data?.matchList,
          liveSocket,
          preLiveSocket,
          liveEvent: topDashboardLiveMatchEvent,
          preLiveEvent: topDashboardPreMatchEvent
        });
        for (const match of payload.data.matchList) {
          const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
          const eventName = match.isLive
            ? `${topDashboardLiveMatchEvent}/${matchRoomId}`
            : `${topDashboardPreMatchEvent}/${matchRoomId}`;
          const socket = match.isLive ? liveSocket : preLiveSocket;
          socket.off(`${eventName}`, handler);
        }
      }
    };
  });
}

function* topMatchesWorker(action) {
  try {
    const { data, error } = yield topMatchesService.getTopMatches(
      action.payload
    );

    if (data) {
      yield put(
        getTopMatchesSuccess({
          data
        })
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getTopMatchesFailure());
    }
  } catch (error) {
    yield put(getTopMatchesFailure());
    yield put(showErrorMessage({ msg: error }));
  }
}

function* readTopEvents(payload) {
  try {
    const topEventsChannel = yield call(subscribe, payload);
    while (true) {
      const { socketAction, matchStart, closeChannel } = yield race({
        socketAction: take(topEventsChannel),
        matchStart: take(getTopMatchesStart.type),
        closeChannel: take(closeChannels.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else {
        if (closeChannel?.payload?.matchType === "top")
          topEventsChannel.close();
        if (matchStart) topEventsChannel.close();
      }
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

function* socketWorker(action) {
  try {
    yield fork(readTopEvents, action.payload);
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

export default topMatchesWatcher;
