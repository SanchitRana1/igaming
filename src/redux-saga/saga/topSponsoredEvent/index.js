import { put, takeEvery, call, race, take, fork } from "redux-saga/effects";
import { eventChannel } from "redux-saga";

import topSponsoredEventService from "../../services/topSponsoredEvent";
import {
  getTopSponsoredEventStart,
  getTopSponsoredEventSuccess,
  getTopSponsoredEventFailure,
  updateSponseredMatchesWithSocketData
} from "../../redux/topSponsoredEvent";
import { showErrorMessage } from "../../redux/toast/index";
import {
  decodeSocketData,
  joinRooms,
  leaveRooms
} from "../../../SportsBookNode/utils/common/functions";
import {
  liveSocket,
  preLiveSocket,
  sponserLiveMatchEvent,
  sponserPreMatchEvent
} from "../../../SportsBookNode/utils/common/socket.config";
import { closeChannels } from "../../redux/common";

function* topSponsoredEventWatcher() {
  yield takeEvery(getTopSponsoredEventStart.type, topSponsoredEventWorker);
  yield takeEvery(getTopSponsoredEventSuccess.type, socketWorker);
}

function* topSponsoredEventWorker(action) {
  try {
    const { data, error } = yield call(
      topSponsoredEventService.getTopSponsoredEvent,
      action.payload
    );
    if (data) {
      yield put(getTopSponsoredEventSuccess(data));
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getTopSponsoredEventFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getTopSponsoredEventFailure());
  }
}

function subscribe(payload) {
  return eventChannel((emitter) => {
    const handler = async (data) => {
      try {
        const data_1 = await decodeSocketData(data);
        return emitter(
          updateSponseredMatchesWithSocketData({
            ...data_1?.data
          })
        );
      } catch (err) {
        console.log(err);
      }
    };
    if (payload?.matchList?.length) {
      joinRooms({
        matches: payload?.matchList,
        liveSocket,
        preLiveSocket,
        liveEvent: sponserLiveMatchEvent,
        preLiveEvent: sponserPreMatchEvent
      });
      for (const match of payload.matchList) {
        const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
        const eventName = match.isLive
          ? `${sponserLiveMatchEvent}/${matchRoomId}`
          : `${sponserPreMatchEvent}/${matchRoomId}`;
        const socket = match.isLive ? liveSocket : preLiveSocket;
        socket.on(`${eventName}`, handler);
      }
    }
    return () => {
      if (payload?.matchList?.length) {
        leaveRooms({
          matches: payload?.matchList,
          liveSocket,
          preLiveSocket,
          liveEvent: sponserLiveMatchEvent,
          preLiveEvent: sponserPreMatchEvent
        });
        for (const match of payload.matchList) {
          const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
          const eventName = match.isLive
            ? `${sponserLiveMatchEvent}/${matchRoomId}`
            : `${sponserPreMatchEvent}/${matchRoomId}`;
          const socket = match.isLive ? liveSocket : preLiveSocket;
          socket.off(`${eventName}`, handler);
        }
      }
    };
  });
}

function* readTopEvents(payload) {
  try {
    const topSponserEventsChannel = yield call(subscribe, payload);
    while (true) {
      const { socketAction, matchStart, closeChannel } = yield race({
        socketAction: take(topSponserEventsChannel),
        matchStart: take(getTopSponsoredEventStart.type),
        closeChannel: take(closeChannels.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else {
        if (closeChannel?.payload?.matchType === "top")
          topSponserEventsChannel.close();
        if (matchStart) topSponserEventsChannel.close();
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
export default topSponsoredEventWatcher;
