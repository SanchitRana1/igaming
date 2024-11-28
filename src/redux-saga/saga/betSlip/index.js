import { call, put, race, take, takeEvery, fork } from "redux-saga/effects";
import { eventChannel } from "redux-saga";

import { openErrorToaster, openSuccessToaster } from "helpers/toaster.helpers";
import { getTranslation } from "helpers/translations.helpers";
import {
  showErrorMessage,
  showSuccessMessage
} from "../../redux/toast/index";
import BetslipService from "../../services/betslip/index";
import {
  ClearAllBat,
  addBet,
  placebetFailure,
  placebetStart,
  placebetSuccess,
  removeBet,
  updateBetsWithLatestApiData,
  updateBetsWithSocketData
} from "../../redux/betslip/index";
import { ClearSponsoredAllBet } from "../../redux/betslipSponsord";
import {
  compareInString,
  decodeSocketData,
  isBetEqualToOutcome
} from "../../../SportsBookNode/utils/common/functions";
import {
  liveSocket,
  preLiveSocket,
  betslipPreMatchEvent,
  betslipLiveMatchEvent
} from "../../../SportsBookNode/utils/common/socket.config";


function subscribe (bet) {
  return eventChannel((emitter) => {
    const handler = async (data) => {
      try {
        const data_1 = await decodeSocketData(data);
        return emitter(updateBetsWithSocketData({ ...data_1?.data }));
      } catch (err) {
        console.log(err);
      }
    };

    const matchRoomId = `${bet.sportId}${bet.tournamentId}${bet.matchId}`;
    const eventName = bet.isLive
      ? `${betslipLiveMatchEvent}/${matchRoomId}`
      : `${betslipPreMatchEvent}/${matchRoomId}`;
    const socket = bet.isLive ? liveSocket : preLiveSocket;
    socket.emit("joinroom", [eventName]);
    socket.on(`${eventName}`, handler);

    return () => {
      const matchRoomId = `${bet.sportId}${bet.tournamentId}${bet.matchId}`;
      const eventName = bet.isLive
        ? `${betslipLiveMatchEvent}/${matchRoomId}`
        : `${betslipPreMatchEvent}/${matchRoomId}`;
      const socket = bet.isLive ? liveSocket : preLiveSocket;
      socket.emit("leaveroom", [eventName]);
      socket.off(`${eventName}`, handler);
    };
  });
}

function* readBets (payload) {
  try {
    const betsChannel = yield call(subscribe, payload);
    while (true) {
      const { socketAction, removebet, clearAllBet } = yield race({
        socketAction: take(betsChannel),
        removebet: take(removeBet.type),
        clearAllBet: take(ClearAllBat.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else if (clearAllBet) {
        betsChannel.close();
      } else {
        const bet = removebet?.payload;
        if (
          isBetEqualToOutcome(bet, payload.outcome) &&
          compareInString(bet.matchMarketId, payload?.matchMarketId)
        ) {
          betsChannel.close();
        }
      }
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

function* addSocketToBets (action) {
  try {
    yield fork(readBets, action.payload);
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

function* placeBetWorker (action) {
  try {
    const { data, error } = yield call(
      BetslipService.placeBet,
      action?.payload
    );
    if (data) {
      if (data?.placed) {
        openSuccessToaster({ message: getTranslation("LOBBY.BET_PLACED") });
        // openSuccessToaster({ message: 'Bets Placed Successfully' });
        if (action?.payload?.sponsoredBet) {
          yield put(ClearSponsoredAllBet());
        } else {
          yield put(ClearAllBat());
        }
        yield put(
          placebetSuccess({
            data,
            isSponsored: action?.payload?.sponsoredBet
          })
        );
      } else {
        yield put(updateBetsWithLatestApiData(data))
        yield put(
          placebetFailure({ isSponsored: action?.payload?.sponsoredBet, error: data?.message?.message })
        );
      }
    }
    if (error) {
      if (action?.payload?.sponsoredBet) {
        yield put(showErrorMessage({ msg: error }));
        yield put(
          placebetFailure({ isSponsored: action?.payload?.sponsoredBet })
        );
      } else {
        yield put(
          placebetFailure({ isSponsored: action?.payload?.sponsoredBet, error })
        );
      }
      openErrorToaster({ message: error });
    }
  } catch (error) {
    openErrorToaster({ message: error || 'Something went wrong while placing your bets' });
    if (action?.payload?.sponsoredBet) {
      yield put(showErrorMessage({ msg: error }));
      yield put(
        placebetFailure({ isSponsored: action?.payload?.sponsoredBet })
      );
    } else {
      yield put(
        placebetFailure({ isSponsored: action?.payload?.sponsoredBet, error })
      );
    }
  }
}

function* betSlipWatcher () {
  yield takeEvery(placebetStart.type, placeBetWorker);
  yield takeEvery(addBet.type, addSocketToBets);
}

export default betSlipWatcher;
