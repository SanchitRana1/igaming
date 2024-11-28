import { call, put, race, take, takeEvery, fork } from "redux-saga/effects";
import { eventChannel } from "redux-saga";

import { showErrorMessage } from "../../redux/toast/index";
import {
  updateSponsoredBetsWithSocketData,
  removeSponsoredBet,
  addSponsoredBets
} from "../../redux/betslipSponsord";
import {
  liveSocket,
  preLiveSocket,
  sponserBetslipPreMatchEvent,
  sponserBetslipLiveMatchEvent
} from "../../../SportsBookNode/utils/common/socket.config";
import {
  compareInString,
  decodeSocketData,
  isBetEqualToOutcome
} from "../../../SportsBookNode/utils/common/functions";

function* betSlipSponsoredWatcher() {
  yield takeEvery(addSponsoredBets.type, addSocketToBets);
}

function subscribe(bet) {
  return eventChannel((emitter) => {
    const handler = async (data) => {
      try {
        const data_1 = await decodeSocketData(data);
        return emitter(updateSponsoredBetsWithSocketData({ ...data_1?.data }));
      } catch (err) {
        console.log(err);
      }
    };
    const matchRoomId = `${bet.sportId}${bet.tournamentId}${bet.matchId}`;
    const eventName = bet.isLive
      ? `${sponserBetslipLiveMatchEvent}/${matchRoomId}`
      : `${sponserBetslipPreMatchEvent}/${matchRoomId}`;
    const socket = bet.isLive ? liveSocket : preLiveSocket;
    socket.emit("joinroom", [eventName]);
    socket.on(`${eventName}`, handler);

    return () => {
      const matchRoomId = `${bet.sportId}${bet.tournamentId}${bet.matchId}`;
      const eventName = bet.isLive
        ? `${sponserBetslipLiveMatchEvent}/${matchRoomId}`
        : `${sponserBetslipPreMatchEvent}/${matchRoomId}`;
      const socket = bet.isLive ? liveSocket : preLiveSocket;
      socket.emit("leaveroom", [eventName]);
      socket.off(`${eventName}`, handler);
    };
  });
}

function* readBets(payload) {
  try {
    const betsChannel = yield call(subscribe, payload);
    while (true) {
      const { socketAction, removebet } = yield race({
        socketAction: take(betsChannel),
        removebet: take(removeSponsoredBet.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else {
        const bet = removebet?.payload;
        if (
          compareInString(bet.matchMarketId, payload?.matchMarketId) &&
          isBetEqualToOutcome(bet, payload?.outcome)
        ) {
          betsChannel.close();
        }
      }
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

function* addSocketToBets(action) {
  try {
    yield fork(readBets, action.payload);
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

export default betSlipSponsoredWatcher;
