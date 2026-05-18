import { put, select, takeEvery, takeLatest } from 'redux-saga/effects';
import { TOURNAMENT_FILTER_MATCHES_LIMIT } from '@utils/constants';
import {
  getMatchesStart,
  getMatchesSuccess,
  getMatchesFailure,
  getTopSportMatchesStart,
  getTopSportMatchesSuccess,
  getTopSportMatchesFailure,
  getSearchedMatchesStart,
  // getSearchedMatchesSuccess,
  // getSearchedMatchesFailure,
  getSearchedLiveMatchesStart,
  getSearchedLiveMatchesSuccess,
  getSearchedLiveMatchesFailure,
  getLiveMatchesSuccess,
  getLiveMatchesStart,
  getLiveMatchesFailure,
  getTournamentMatchesSuccess,
  getTournamentMatchesFailure,
  getTournamentMatchesStart,
  getLiveTournamentMatchesStart,
  getLiveTournamentMatchesSuccess,
  getLiveTournamentMatchesFailure,
  getTopLiveMatchesStart,
  getTopLiveMatchesSuccess,
  getTopLiveMatchesFailure,
  getSearchedMatchesSuccess,
  getSearchedMatchesFailure,
} from './matches.redux';
import {
  getmatches,
  getSearchedMatchesService,
  sportsbookSearchMatchesService,
  topLiveMatchesService,
  topSportMatchesService,
} from '../../../network/services/sportsbook.service';
import { selectRemoveTournaments } from '../tournament/tournament.redux';
import { formatMatchesData } from '../../../helpers/sportsbook-redux-saga-helper';
// import { dashboardLiveMatchEvent, dashboardPreMatchEvent } from '../../../utils/socket.config';
import { notifyError } from '../../../helpers/helper';

function* matchesWatcher() {
  yield takeEvery(getMatchesStart.type, matchesWorker);
  yield takeLatest(getTopSportMatchesStart.type, topSportMatchesWorker);
  yield takeLatest(getLiveMatchesStart.type, liveMatchesWorker);
  // yield takeLatest(getSearchedMatchesStart.type, searchMatchesWorker);
  yield takeLatest(getSearchedLiveMatchesStart.type, searchLiveMatchesWorker);
  yield takeLatest(getTournamentMatchesStart.type, getTournamentMatchesWorker);
  yield takeLatest(getLiveTournamentMatchesStart.type, getLiveTournamentMatchesWorker);

  yield takeLatest(getTopLiveMatchesStart.type, topLiveMatchesWorker);
  yield takeLatest(getSearchedMatchesStart.type, sportsSearchMatchesWorker);
}

function* matchesWorker(action) {
  try {
    switch (action.type) {
      case getMatchesStart.type: {
        const {
          tournamentId = 0,
          count = 0,
          tournamentName = '',
          isLive = false,
          loadMoreTournamentMatches = false,
          page,
        } = action.payload;
        const sportId = yield select((state) => state.sportsbook.sport.selectedSport);

        if (tournamentId) {
          const reqPayload = {
            sportId,
            tournamentId,
            limit: TOURNAMENT_FILTER_MATCHES_LIMIT,
            page,
            isLive,
          };
          const data = yield getmatches(reqPayload);

          if (data) {
            const matches = formatMatchesData(data);
            yield put(
              getMatchesSuccess({
                tournamentId,
                count,
                tournamentName,
                matches,
                loadMoreTournamentMatches,
                sportId,
              })
            );
            // if (matches.length) {
            //   const eventNames = matches.map(
            //     (match) =>
            //       `${ isLive ? dashboardLiveMatchEvent : dashboardPreMatchEvent }/${ match?.sportId }${ match?.tournaments?.tournamentId }${ match?.matchId }`
            //   );
            //   yield put(startEventsPolling({ eventNames, tournamentId, isLive }));
            // }
            yield put(
              selectRemoveTournaments({
                tournament: { ...action.payload, loading: false },
                removeTournament: false,
              })
            );
          }
        }
        break;
      }
      default: {
        break;
      }
    }
  } catch (error) {
    notifyError(error);
    switch (action.type) {
      case getMatchesStart.type: {
        yield put(getMatchesFailure());
        break;
      }

      default: {
        break;
      }
    }
  }
}

function* topSportMatchesWorker(action) {
  try {
    const data = yield topSportMatchesService(action.payload);
    // const matches = formatMatchesData(data?.rows);
    if (data) {
      // const { sportMatches } = formatTopMatchesData(data);
      // console.log('topSportMatchesWorker', sportMatches);

      // if (eventNames.length) {
      //   yield put(startEventsPolling({ eventNames, topMatches: true, isLive: !!action.payload?.isLive }));
      // }
      if (action.payload?.isLive) {
        yield put(getLiveMatchesSuccess({ matches: data || {} }));
      } else {
        yield put(getTopSportMatchesSuccess({ matches: data || [] }));
      }
    }
  } catch {
    yield put(getTopSportMatchesFailure());
  }
}

function* liveMatchesWorker(action) {
  try {
    const data = yield topSportMatchesService(action.payload);
    // const matches = formatMatchesData(data?.rows);
    if (data) {
      // const { sportMatches } = formatTopMatchesData(data);
      // console.log('topSportMatchesWorker', sportMatches);

      // if (eventNames.length) {
      //   yield put(startEventsPolling({ eventNames, topMatches: true, isLive: !!action.payload?.isLive }));
      // }
      yield put(getLiveMatchesSuccess({ matches: data || {} }));
    }
  } catch {
    yield put(getLiveMatchesFailure());
  }
}
// function* searchMatchesWorker(action) {
//   try {
//     const { isLive, limit, pageNo } = action.payload;
//     const searchValue = yield select((state) => state.sportsbook.matches.searchValue);
//     const data = yield getSearchedMatchesService({ isLive, limit, pageNo, search: searchValue });

//     if (data) {
//       const matches = formatMatchesData(data);
//       yield put(getSearchedMatchesSuccess({ matches }));
//     }
//   } catch (error) {
//     yield put(getSearchedMatchesFailure());
//   }
// }

function* searchLiveMatchesWorker(action) {
  try {
    const { isLive, limit, pageNo } = action.payload;
    const searchValue = yield select((state) => state.sportsbook.matches.searchValue);
    const data = yield getSearchedMatchesService({ isLive, limit, pageNo, search: searchValue });

    if (data) {
      const matches = formatMatchesData(data);
      yield put(getSearchedLiveMatchesSuccess({ matches }));
    }
  } catch (error) {
    yield put(getSearchedLiveMatchesFailure());
  }
}

function* getTournamentMatchesWorker(action) {
  try {
    const response = yield topSportMatchesService(action.payload);
    const data = {
      matches: response?.matchesData[0]?.matches || [],
      totalCount: response?.matchesData[0]?.totalCount || 0,
      tournamentId: action.payload?.tournamentId,
      matchPage: action.payload?.matchPage,
    };
    yield put(getTournamentMatchesSuccess(data));
  } catch (error) {
    yield put(getTournamentMatchesFailure({ tournamentId: action?.payload?.tournamentId || 0 }));
  }
}

function* getLiveTournamentMatchesWorker(action) {
  try {
    const response = yield topSportMatchesService(action.payload);
    const data = {
      matches: response?.matchesData[0]?.matches || [],
      tournamentId: action.payload?.tournamentId,
      matchPage: action.payload?.matchPage,
    };
    yield put(getLiveTournamentMatchesSuccess(data));
  } catch {
    yield put(getLiveTournamentMatchesFailure({ tournamentId: action?.payload?.tournamentId || 0 }));
  }
}

function* topLiveMatchesWorker(action) {
  try {
    const data = yield topLiveMatchesService(action.payload);
    // const matches = formatMatchesData(data?.rows);
    if (data) {
      // const { sportMatches } = formatTopMatchesData(data);
      // if (eventNames.length) {
      //   yield put(startEventsPolling({ eventNames, topMatches: true, isLive: !!action.payload?.isLive }));
      // }
      yield put(getTopLiveMatchesSuccess({ matches: data || {} }));
    }
  } catch {
    yield put(getTopLiveMatchesFailure());
  }
}

function* sportsSearchMatchesWorker(action) {
  try {
    const data = yield sportsbookSearchMatchesService(action.payload);
    if (data) {
      yield put(getSearchedMatchesSuccess({ matches: data || {} }));
    }
  } catch {
    yield put(getSearchedMatchesFailure());
  }
}

export default matchesWatcher;
