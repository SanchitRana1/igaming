import {
  call,
  fork,
  put,
  race,
  take,
  takeEvery,
  takeLatest
  , select
} from "redux-saga/effects";
import { eventChannel } from "redux-saga";

import { showErrorMessage } from "../../redux/toast/index";
import {
  getLiveMatchesStart,
  getMatchesFailure,
  getMatchesSuccess,
  getPreMatchesStart,
  updateMatchWithSocketData,
  getReconnectionStart
} from "../../redux/matches";
import {
  decodeSocketData,
  joinRooms,
  leaveRooms
} from "../../../SportsBookNode/utils/common/functions";
import MatchService from "../../services/matches";
import FavouriteService from "../../services/favourites";
import {
  liveSocket,
  dashboardLiveMatchEvent,
  dashboardPreMatchEvent,
  preLiveSocket,
  sponserLiveMatchEvent,
  sponserPreMatchEvent,
  topDashboardLiveMatchEvent,
  topDashboardPreMatchEvent,
  preMatchSingleEvent,
  liveMatchSingleEvent,
  betslipLiveMatchEvent,
  betslipPreMatchEvent
} from "../../../SportsBookNode/utils/common/socket.config";
import { closeChannels } from "../../redux/common/index";

function* matchesWatcher () {
  yield takeLatest(getPreMatchesStart.type, matchesWorker);
  yield takeLatest(getLiveMatchesStart.type, matchesWorker);
  yield takeEvery(getMatchesSuccess.type, socketWorker);
  yield takeLatest(getReconnectionStart.type, socketReconnectionWorker);
}

// function connect(socketUrl) {
//   const socket = io(socketUrl, {
//     // extraHeaders: {
//     //   "access-token": `${user.token}`,
//     // },
//     // path: "/userweb/socket/",
//     forceNew: true,
//     transports: ["websocket"]
//   });
//   return new Promise((resolve) => {
//     try {
//       socket.on("connect", () => {
//         resolve(socket);
//       });
//     } catch (error) {
//       throw new Error(error.message);
//     }
//   });
// }

function* matchesWorker (action) {
  try {
    let { data, error } = !action?.payload?.isFavourite
      ? yield call(MatchService.getMatches, action.payload)
      : yield call(FavouriteService.getFavouritesMatches, action.payload);

    if (
      action?.payload?.isFavourite &&
      parseInt(data?.totalPage) !== 0 &&
      parseInt(data?.currentPage) > parseInt(data?.totalPage) &&
      !data?.matchList?.length
    ) {
      const resData = yield call(FavouriteService.getFavouritesMatches, {
        ...action.payload,
        page: parseInt(action.payload.page) - 1
      });
      data = resData?.data;
      error = resData?.error;
    }
    if (data) {
      yield put(
        getMatchesSuccess({
          data,
          isLive: action.payload.isLive,
          sportsId: action.payload.sportsId
        })
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getMatchesFailure());
    }
  } catch (error) {
    yield put(getMatchesFailure());
    yield put(showErrorMessage({ msg: error }));
  }
  //   finally {
  //     if (yield cancelled()) {
  //     }
  //   }
}
function subscribe (payload) {
  return eventChannel((emitter) => {
    const handler = async (data) => {
      try {
        const data_1 = await decodeSocketData(data);
        // console.log("DATA FROM LIVE MATCH SOCKET", data_1)
        return emitter(
          updateMatchWithSocketData({
            data: {
              ...data_1?.data,
              isLive: payload?.data?.matchList[0]?.isLive
            }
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
        liveEvent: dashboardLiveMatchEvent,
        preLiveEvent: dashboardPreMatchEvent
      });
      for (const match of payload.data.matchList) {
        const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
        const eventName = match.isLive
          ? `${dashboardLiveMatchEvent}/${matchRoomId}`
          : `${dashboardPreMatchEvent}/${matchRoomId}`;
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
          liveEvent: dashboardLiveMatchEvent,
          preLiveEvent: dashboardPreMatchEvent
        });
        for (const match of payload.data.matchList) {
          const matchRoomId = `${match.sportId}${match.tournamentId}${match.matchId}`;
          const eventName = match.isLive
            ? `${dashboardLiveMatchEvent}/${matchRoomId}`
            : `${dashboardPreMatchEvent}/${matchRoomId}`;
          const socket = match.isLive ? liveSocket : preLiveSocket;
          socket.off(`${eventName}`, handler);
        }
      }
    };
  });
}
function* readPrelive (payload) {
  try {
    const preLivechannel = yield call(subscribe, payload);
    while (true) {
      const { socketAction, matchStart, closeChannel } = yield race({
        socketAction: take(preLivechannel),
        matchStart: take(getPreMatchesStart.type),
        closeChannel: take(closeChannels.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else {
        if (closeChannel?.payload?.matchType === "prelive")
          preLivechannel.close();
        if (!matchStart?.payload?.isLive) preLivechannel.close();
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
      const { socketAction, matchStart, closeChannel } = yield race({
        socketAction: take(livechannel),
        matchStart: take(getLiveMatchesStart.type),
        closeChannel: take(closeChannels.type)
      });
      if (socketAction) {
        yield put(socketAction);
      } else {
        if (closeChannel?.payload?.matchType === "singleMatch") {
          livechannel.close();
        }
        if (closeChannel?.payload?.matchType === "live") {
          livechannel.close();
        }
        if (matchStart?.payload?.isLive) {
          livechannel.close();
        }
      }
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}
function* socketWorker (action) {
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

function* socketReconnectionWorker (action) {
  try {
    const { livematches, prelivematches } = yield select(
      (state) => state.sportbook?.matches
    );

    const extraMarkets = yield select(
      (state) => state.sportbook.extraMarkets.matchDetails
    );

    const { sponsoredEvents } = yield select(
      (state) => state.sportbook.topSponsoredEvent
    );

    const bets = yield select((state) => state.sportbook.betslip.bets);

    const topMatches = yield select(
      (state) => state.sportbook.topMatches?.matches
    );

    if (livematches?.matches?.length || prelivematches?.matches?.length) {
      const liveMatchData = livematches?.matches;
      const preLiveMatchData = prelivematches?.matches;
      const matches = [...liveMatchData, ...preLiveMatchData];

      joinRooms({
        matches,
        liveSocket,
        preLiveSocket,
        liveEvent: dashboardLiveMatchEvent,
        preLiveEvent: dashboardPreMatchEvent,
        ...action.payload
      });
    }

    if (sponsoredEvents?.matchList?.length) {
      joinRooms({
        matches: sponsoredEvents?.matchList,
        liveSocket,
        preLiveSocket,
        liveEvent: sponserLiveMatchEvent,
        preLiveEvent: sponserPreMatchEvent,
        ...action.payload
      });
    }

    if (topMatches?.length) {
      joinRooms({
        matches: topMatches,
        liveSocket,
        preLiveSocket,
        liveEvent: topDashboardLiveMatchEvent,
        preLiveEvent: topDashboardPreMatchEvent,
        ...action.payload
      });
    }

    if (extraMarkets && extraMarkets?.matchId) {
      joinRooms({
        matches: [extraMarkets],
        liveSocket,
        preLiveSocket,
        liveEvent: liveMatchSingleEvent,
        preLiveEvent: preMatchSingleEvent,
        ...action.payload
      });
    }

    if (bets?.length) {
      joinRooms({
        matches: bets,
        liveSocket,
        preLiveSocket,
        liveEvent: betslipLiveMatchEvent,
        preLiveEvent: betslipPreMatchEvent,
        ...action.payload
      });
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error.message }));
  }
}

export default matchesWatcher;
