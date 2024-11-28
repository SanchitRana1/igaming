import { call, fork, put, race, take, takeEvery, takeLatest } from "redux-saga/effects";
import { eventChannel } from "redux-saga";

import { showErrorMessage } from "../../redux/toast/index";
import {
  getExtraMarketsFailure,
  getExtraMarketsStart,
  getExtraMarketsSuccess,
  getSingleMatchDetailsFailure,
  getSingleMatchDetailsStart,
  getSingleMatchDetailsSuccess,
  updateExtraMarketsWithSocketData
} from "../../redux/extraMarkets";
import ExtraMarketsService from "../../services/extraMarkets";
import { decodeSocketData } from "../../../SportsBookNode/utils/common/functions";
import {
  liveSocket,
  liveMatchSingleEvent,
  preMatchSingleEvent,
  preLiveSocket
} from "../../../SportsBookNode/utils/common/socket.config";
import { closeChannels } from "../../redux/common";

function* extraMarkets () {
  yield takeEvery(getSingleMatchDetailsStart.type, singleMatchWorker);
  yield takeEvery(getSingleMatchDetailsSuccess.type, extraMarketSocketWorker);
  yield takeLatest(getExtraMarketsStart.type, extraMarketsWorker);
}
function* extraMarketsWorker (action) {
  try {
    const { data, error } = yield call(
      ExtraMarketsService.getExtraMarkets,
      action.payload
    );
    if (data) {
      yield put(getExtraMarketsSuccess({ matchMarkets: data, ...action?.payload }));
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getExtraMarketsFailure());
    }
  } catch (error) {
    yield put(getExtraMarketsFailure());
    yield put(showErrorMessage({ msg: error }));
  }
}
function* singleMatchWorker (action) {
  try {
    const { data, error } = yield call(
      ExtraMarketsService.getSingleMatch,
      action.payload
    );
    if (data) {
      yield put(getSingleMatchDetailsSuccess(data));
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getSingleMatchDetailsFailure());
    }
  } catch (error) {
    yield put(getSingleMatchDetailsFailure());
    yield put(showErrorMessage({ msg: error }));
  }
}

function subscribe (payload) {
  const match = payload;
  return eventChannel((emitter) => {
    const handler = async (data) => {
      try {
        const data_1 = await decodeSocketData(data);
        // console.log("DATA FROM EXTRAMARKETS SOCKET", data_1)
        return emitter(
          updateExtraMarketsWithSocketData({
            ...data_1?.data
          })
        );
      } catch (err) {
        console.log(err);
      }
    };
    if (match && match.sportId && match.tournamentId && match.matchId) {
      const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
      const eventName = match.isLive
        ? `${liveMatchSingleEvent}/${matchRoomId}`
        : `${preMatchSingleEvent}/${matchRoomId}`;
      const socket = match.isLive ? liveSocket : preLiveSocket;
      socket.emit("joinroom", [eventName]);
      socket.on(`${eventName}`, handler);
    }

    return () => {
      if (match && match.sportId && match.tournamentId && match.matchId) {
        const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
        const eventName = match.isLive
          ? `${liveMatchSingleEvent}/${matchRoomId}`
          : `${preMatchSingleEvent}/${matchRoomId}`;
        const socket = match.isLive ? liveSocket : preLiveSocket;
        socket.emit("leaveroom", [eventName]);
        socket.off(`${eventName}`, handler);
      }
    };
  });
}
function* readPrelive (payload) {
  try {
    const preLivechannel = yield call(subscribe, payload);
    while (true) {
      const { socketAction, extraMarketStart, closeChannel } = yield race({
        socketAction: take(preLivechannel),
        extraMarketStart: take(getSingleMatchDetailsStart.type),
        closeChannel: take(closeChannels.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else {
        if (closeChannel?.payload?.matchType === "singleMatch")
          preLivechannel.close();
        if (!extraMarketStart?.payload?.isLive) preLivechannel.close();
      }
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}
function* read (payload) {
  try {
    const livechannel = yield call(subscribe, payload);
    while (true) {
      const { socketAction, extraMarketStart, closeChannel } = yield race({
        socketAction: take(livechannel),
        extraMarketStart: take(getSingleMatchDetailsStart.type),
        closeChannel: take(closeChannels.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else {
        if (closeChannel?.payload?.matchType === "singleMatch")
          livechannel.close();
        if (extraMarketStart?.payload?.isLive) livechannel.close();
      }
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}
function* extraMarketSocketWorker (action) {
  try {
    if (action.payload.isLive) {
      yield fork(read, action.payload);
    } else {
      yield fork(readPrelive, action.payload);
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

export default extraMarkets;
