import { createSlice, current } from '@reduxjs/toolkit';
import { compareInString } from '../../../helpers/helper';
// import { updateTopAndTournamentEvents } from '../../../helpers/sportsbook-redux-saga-helper';

const initialState = {
  loading: false,
  success: false,
  error: false,
  matches: [],
  tournamentMatches: [],
  matchMarkets: {},
  topSportMatches: [],
  liveMatches: [],
  liveMatchesLoading: false,
  liveMatchesCurrentPage: 1,
  liveMatchesTotalPage: 0,
  topSportMatchesLoading: false,
  preMatchesTabChangeLoading: false,
  liveMatchesTabChangeLoading: false,
  currentPage: 1,
  totalPage: 0,
  loadMoreTournamentMatchesLoading: {},
  searchLoading: false,
  searchLiveLoading: false,
  // searchedMatches: [],
  searchedLiveMatches: [],
  loadMoreSearchMatchesLoading: false,
  loadMoreSearchLiveMatchesLoading: false,
  searchValue: '',
  searched: false,
  tournamentMatchesLoading: false,
  topLiveMatchesLoading: false,
  topLiveMatches: [],
  searchedMatches: [],
  searchedMatchesLoading: false,
  sportIconMap: {},
};

const collectSportIconsFromSports = (sports = []) => {
  const iconMap = {};
  if (!Array.isArray(sports)) return iconMap;

  sports.forEach((sport) => {
    const sportId = sport?.sportId;
    const iconUrl = sport?.iconUrl;
    if (sportId && iconUrl) {
      iconMap[String(sportId)] = iconUrl;
    }
  });

  return iconMap;
};

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    getMatchesStart: (state, action) => {
      if (!action.payload?.loadMoreTournamentMatches) {
        state.loading = true;
      } else {
        state.loadMoreTournamentMatchesLoading[action.payload?.tournamentId] = true;
      }
      state.topSportMatches = initialState.topSportMatches;
    },
    getMatchesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;

      const {
        tournamentId = 0,
        loadMoreTournamentMatches = false,
        matches = [],
        count = 0,
        tournamentName = '',
        sportId = 0,
      } = action.payload;

      delete state.loadMoreTournamentMatchesLoading[tournamentId];

      if (tournamentId) {
        if (loadMoreTournamentMatches) {
          const tournamentIndex = current(state).tournamentMatches.findIndex((tournament) =>
            compareInString(tournament?.tournamentId, tournamentId)
          );
          if (tournamentIndex !== -1 && matches?.length) {
            state.tournamentMatches[tournamentIndex].matches = [
              ...state.tournamentMatches[tournamentIndex].matches,
              ...matches,
            ];
          }
        } else {
          state.tournamentMatches = [
            { tournamentId, sportId, count, tournamentName, matches },
            ...state.tournamentMatches,
          ];
        }
        if (action.payload?.matches.length) {
          const tempMarketObj = {};
          action.payload.matches.forEach((match) => {
            if (match?.matchId) {
              tempMarketObj[match?.matchId] = match || [];
            }
          });
          state.matchMarkets = tempMarketObj;
        }
      } else {
        state.matches = action.payload?.matches;
      }
    },
    getMatchesFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    removeTournamentMatches: (state, action) => {
      const currentTournaments = [...state.tournamentMatches];
      const tournamentIndex = currentTournaments.findIndex(
        (item) => item.tournamentId === action.payload?.tournamentId
      );
      if (tournamentIndex !== -1) {
        const tournament = currentTournaments[tournamentIndex];
        tournament.matches.forEach((match) => {
          // tempMarketObj[ match?.matchId ] = match?.matchMarkets
          if (match?.matchId) {
            delete state.matchMarkets[match?.matchId];
          }
        });
        currentTournaments.splice(tournamentIndex, 1);
      }
      state.tournamentMatches = currentTournaments;
    },
    getLiveMatchesStart: (state) => {
      state.liveMatchesLoading = true;
    },
    getLiveMatchesSuccess: (state, action) => {
      const matches = action?.payload?.matches || {};
      const { matchesData, currentPage, totalPage } = matches;
      state.liveMatchesLoading = false;
      if (!matchesData) return;

      state.liveMatches = Number(currentPage) > 1 ? [...state.liveMatches, ...matchesData] : matchesData;
      state.liveMatchesCurrentPage = Number(currentPage);
      state.liveMatchesTotalPage = Number(totalPage);
      state.liveMatchesTabChangeLoading = false;
    },
    getLiveMatchesFailure: (state) => {
      state.liveMatchesLoading = false;
      state.liveMatchesTabChangeLoading = false;
    },
    getTopSportMatchesStart: (state) => {
      state.topSportMatchesLoading = true;
    },
    getTopSportMatchesSuccess: (state, action) => {
      const matches = action?.payload?.matches || {};
      const { matchesData, totalPage, currentPage } = matches;
      state.topSportMatchesLoading = false;
      state.topSportMatches =
        Number(currentPage) > 1
          ? [...state.topSportMatches, ...matchesData]
          : matchesData || initialState.searchedMatches;
      state.totalPage = totalPage;
      state.currentPage = Number(currentPage);
      state.preMatchesTabChangeLoading = false;
      state.liveMatchesTabChangeLoading = false;
    },
    getTopSportMatchesFailure: (state) => {
      state.topSportMatchesLoading = false;
      state.preMatchesTabChangeLoading = false;
      state.liveMatchesTabChangeLoading = false;
    },
    removeTopSportMatch: (state, action) => {
      const sportIndex = state.topSportMatches.findIndex(
        (sport) => `${sport.sportId}` === `${action.payload?.sportId}`
      );
      const sport = state.topSportMatches[sportIndex];
      const matches = sport.matches.filter((match) => `${match.matchId}` !== `${action.payload?.matchId}`);
      state.topSportMatches[sportIndex].matches = matches;
    },
    removeTournamentMatch: (state, action) => {
      const tournamentIndex = state.tournamentMatches.findIndex(
        (tournament) => `${tournament.tournamentId}` === `${action.payload?.tournamentId}`
      );
      const tournament = state.tournamentMatches[tournamentIndex];
      const matches = tournament.matches.filter((match) => `${match.matchId}` !== `${action.payload?.matchId}`);
      state.topSportMatches[tournamentIndex].matches = matches;
    },
    // startEventsPolling: () => {},
    // updateEvents: (state, action) => {
    //   const {
    //     tournament,
    //     sport,
    //     sportIndex = 0,
    //     tournamentIndex = 0,
    //   } = updateTopAndTournamentEvents(
    //     action.payload?.data,
    //     action.payload?.topMatches,
    //     state.tournamentMatches,
    //     state.topSportMatches
    //   );
    //   if (tournament) {
    //     state.tournamentMatches[ tournamentIndex ] = tournament;
    //   }
    //   if (sport) {
    //     state.topSportMatches[ sportIndex ] = sport;
    //   }
    // },
    closeEventsSocket: () => {},
    resetTournamentMatches: (state) => {
      state.tournamentMatches = initialState.tournamentMatches;
      state.topSportMatchesLoading = initialState.topSportMatchesLoading;
      state.matchMarkets = initialState.matchMarkets;
    },
    // getSearchedMatchesStart: (state, action) => {
    //   if (!action.payload?.loadMoreData) {
    //     state.searchLoading = true;
    //     state.searchValue = action.payload?.search || initialState.searchValue;
    //     if (action.payload?.search) {
    //       state.searched = true;
    //     }
    //     state.searchedMatches = initialState.searchedMatches;
    //   } else {
    //     state.loadMoreSearchMatchesLoading = true;
    //   }
    // },
    // getSearchedMatchesSuccess: (state, action) => {
    //   state.searchLoading = false;
    //   state.loadMoreSearchMatchesLoading = false;
    //   state.searchedMatches = [...state.searchedMatches, ...(action.payload?.matches || initialState.searchedMatches)];
    // },
    // getSearchedMatchesFailure: (state) => {
    //   state.searchLoading = false;
    //   state.loadMoreSearchMatchesLoading = false;
    // },
    getSearchedLiveMatchesStart: (state, action) => {
      if (!action.payload?.loadMoreData) {
        state.searchLiveLoading = true;
        state.searchedLiveMatches = initialState.searchedMatches;
      } else {
        state.loadMoreSearchLiveMatchesLoading = true;
      }
    },
    // getSearchedLiveMatchesSuccess: (state, action) => {
    //   state.searchLiveLoading = false;
    //   state.loadMoreSearchLiveMatchesLoading = false;
    //   state.searchedLiveMatches = [
    //     ...state.searchedLiveMatches,
    //     ...(action.payload?.matches || initialState.searchedLiveMatches),
    //   ];
    // },
    getSearchedLiveMatchesFailure: (state) => {
      state.searchLiveLoading = false;
      state.loadMoreSearchLiveMatchesLoading = false;
    },
    resetSearchedMatches: (state) => {
      state.searchedLiveMatches = initialState.searchedLiveMatches;
      state.searchedMatches = initialState.searchedMatches;
      state.searchValue = initialState.searchValue;
      state.searched = initialState.searched;
    },
    getTournamentMatchesStart: (state, action) => {
      state.tournamentMatchesLoading = true;
      const tournament = state.topSportMatches.find((t) => t.tournamentId === action?.payload?.tournamentId);
      tournament.loadMoreBtnLoading = true;
    },
    getTournamentMatchesSuccess: (state, action) => {
      const { matches, tournamentId, matchPage, totalCount } = action.payload;
      const tournament = state.topSportMatches.find((t) => t.tournamentId === tournamentId);
      tournament.matches = [...tournament.matches, ...matches];
      tournament.matchPage = matchPage;
      tournament.totalCount = Number(totalCount);
      tournament.matchesLoading = false;
      tournament.loadMoreBtnLoading = false;
      state.tournamentMatchesLoading = false;
    },
    getTournamentMatchesFailure: (state, action) => {
      const tournamentId = action?.payload?.tournamentId;
      const tournament = state.topSportMatches.find((t) => t.tournamentId === tournamentId);
      tournament.loadMoreBtnLoading = false;
      state.tournamentMatchesLoading = false;
    },
    getLiveTournamentMatchesStart: (state, action) => {
      state.tournamentMatchesLoading = true;
      const tournament = state.liveMatches.find((t) => t.tournamentId === action?.payload?.tournamentId);
      tournament.loadMoreBtnLoading = true;
    },
    getLiveTournamentMatchesSuccess: (state, action) => {
      const { matches, tournamentId, matchPage } = action.payload;
      const tournament = state.liveMatches.find((t) => t.tournamentId === tournamentId);
      tournament.matches = [...tournament.matches, ...matches];
      tournament.matchPage = matchPage;
      tournament.loadMoreBtnLoading = false;
      state.tournamentMatchesLoading = false;
    },
    getLiveTournamentMatchesFailure: (state, action) => {
      const tournament = state.liveMatches.find((t) => t.tournamentId === action?.payload?.tournamentId);
      tournament.loadMoreBtnLoading = false;
      state.tournamentMatchesLoading = false;
    },
    preMatchesTabChangeLoadingStart: (state) => {
      state.preMatchesTabChangeLoading = true;
      state.topSportMatches = [];
    },
    liveMatchesTabChangeLoadingStart: (state) => {
      state.liveMatchesTabChangeLoading = true;
      state.liveMatches = [];
    },
    getTopLiveMatchesStart: (state) => {
      state.topLiveMatchesLoading = true;
    },
    getTopLiveMatchesSuccess: (state, action) => {
      const matches = action?.payload?.matches || {};
      const { matchesData } = matches;
      state.topLiveMatchesLoading = false;
      state.topLiveMatches = matchesData;
    },
    getTopLiveMatchesFailure: (state) => {
      state.topLiveMatchesLoading = false;
      state.preMatchesTabChangeLoading = false;
      state.liveMatchesTabChangeLoading = false;
    },
    getSearchedMatchesStart: (state) => {
      state.searchedMatchesLoading = true;
      state.searchedMatches = initialState.searchedMatches;
    },
    getSearchedMatchesSuccess: (state, action) => {
      const matches = action?.payload?.matches || {};
      const { matchesData } = matches;
      state.searchedMatches = matchesData || [];
      state.searchedMatchesLoading = false;
    },
    getSearchedMatchesFailure: (state) => {
      state.searchedMatchesLoading = false;
      state.searchedMatches = initialState.searchedMatches;
    },
    mergeSportIconMapFromSports: (state, action) => {
      state.sportIconMap = {
        ...state.sportIconMap,
        ...collectSportIconsFromSports(action.payload),
      };
    },
  },
});

export const {
  getMatchesStart,
  getMatchesSuccess,
  getMatchesFailure,
  removeTournamentMatches,
  getTopSportMatchesStart,
  getTopSportMatchesSuccess,
  getTopSportMatchesFailure,
  // startEventsPolling,
  // updateEvents,
  closeEventsSocket,
  resetTournamentMatches,
  removeTopSportMatch,
  removeTournamentMatch,
  // getSearchedMatchesStart,
  // getSearchedMatchesSuccess,
  // getSearchedMatchesFailure,
  getSearchedLiveMatchesStart,
  // getSearchedLiveMatchesSuccess,
  getSearchedLiveMatchesFailure,
  getLiveMatchesFailure,
  getLiveMatchesStart,
  getLiveMatchesSuccess,
  resetSearchedMatches,
  getTournamentMatchesStart,
  getTournamentMatchesSuccess,
  getTournamentMatchesFailure,
  getLiveTournamentMatchesStart,
  getLiveTournamentMatchesSuccess,
  getLiveTournamentMatchesFailure,
  preMatchesTabChangeLoadingStart,
  liveMatchesTabChangeLoadingStart,
  getTopLiveMatchesStart,
  getTopLiveMatchesSuccess,
  getTopLiveMatchesFailure,
  getSearchedMatchesStart,
  getSearchedMatchesSuccess,
  getSearchedLiveMatchesSuccess,
  getSearchedMatchesFailure,
  mergeSportIconMapFromSports,
} = matchesSlice.actions;

export default matchesSlice.reducer;
