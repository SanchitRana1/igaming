import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  sports: [],
  selectedSport: 0,
  sportsEvents: [],
  featuredSportsEvents: [],
  tournamentLoading: {},
  isSportEventLoading: false,
  isFeaturedSportEventLoading: false,

  isSportEventError: false,
  allLoading: false,
  allSports: [],
  allSidebarLoading: false,
  allSidebarSports: [],
  homeMarketsLoading: false,
  homeMarketsError: false,
  homeMarkets: [],
};

const sportSlice = createSlice({
  name: 'sport',
  initialState,
  reducers: {
    getSportsStart: (state) => {
      state.loading = true;
    },
    getSportsSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.sports = action.payload;
    },
    getSportsFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    getSportsAllStart: (state, action) => {
      if (action.payload?.isSidebar) {
        state.allSidebarLoading = true;
      } else {
        state.allLoading = true;
      }
    },
    getSportsAllSuccess: (state, action) => {
      state.allLoading = false;
      state.success = true;
      state.allSports = action.payload;
    },
    getSportsAllFailure: (state) => {
      state.allLoading = false;
      state.error = true;
    },
    getSportsAllSidebarSuccess: (state, action) => {
      state.allSidebarLoading = false;
      state.success = true;
      state.allSidebarSports = action.payload;
    },
    getSportsAllSidebarFailure: (state) => {
      state.allSidebarLoading = false;
      state.error = true;
    },
    getSportsEventStart: (state) => {
      state.isSportEventLoading = true;
    },
    getSportsEventSuccess: (state, action) => {
      state.isSportEventLoading = false;
      state.success = true;
      state.sportsEvents = action.payload;
    },
    getSportsEventFailure: (state) => {
      state.isSportEventLoading = false;
      state.error = true;
    },
    getHomeMarketsStart: (state) => {
      state.homeMarketsLoading = true;
      state.homeMarketsError = false;
    },
    getHomeMarketsSuccess: (state, action) => {
      state.homeMarketsLoading = false;
      state.success = true;
      state.homeMarkets = action.payload;
    },
    getHomeMarketsFailure: (state) => {
      state.homeMarketsLoading = false;
      state.homeMarketsError = true;
    },
    getFeaturedSportsEventStart: (state) => {
      state.isFeaturedSportEventLoading = true;
    },
    getFeaturedSportsEventSuccess: (state, action) => {
      state.isFeaturedSportEventLoading = false;
      state.success = true;
      state.featuredSportsEvents = action.payload;
    },
    getFeaturedSportsEventFailure: (state) => {
      state.isFeaturedSportEventLoading = false;
      state.error = true;
    },
    setSelectedSport: (state, action) => {
      state.selectedSport = action.payload?.selectedSport;
    },
    getTournamentEventStart: (state, action) => {
      const id = action.payload.tournamentId;
      if (!action.payload.page) {
        state.tournamentLoading = {
          ...state.tournamentLoading,
          [id]: true,
        };
      }

      const updateTournaments = (events) =>
        events.map((event) => {
          const updatedTournaments = event.Tournaments.map((tournament) => {
            if (tournament.tournamentId === id) {
              return {
                ...tournament,
                loadMoreBtnLoading: true,
              };
            }
            return tournament;
          });

          return {
            ...event,
            Tournaments: updatedTournaments,
          };
        });
      state.sportsEvents = updateTournaments(state.sportsEvents);
      state.featuredSportsEvents = updateTournaments(state.featuredSportsEvents);
    },
    getSingleTournamentEventSuccess: (state, action) => {
      state.isSportEventLoading = false;
      state.success = true;
      state.sportsEvents = action.payload;
    },
    getTournamentEventSuccess: (state, action) => {
      const payloadMatches = action.payload?.rows;
      const payloadTournamentId = payloadMatches[0]?.tournaments?.tournamentId;
      if (!payloadTournamentId) return;

      const currentPage = Number(action?.payload?.currentPage) || 1;
      const totalPage = Number(action?.payload?.totalPage) || 0;
      const matchCount = Number(action?.payload?.count) || 0;

      state.tournamentLoading = {
        ...state.tournamentLoading,
        [payloadTournamentId]: false,
      };

      const updateTournamentsWithMatches = (events) => {
        let tournamentFound = false;
        const updatedEvents = events.map((event) => {
          const updatedTournaments = event.Tournaments.map((tournament) => {
            if (tournament.tournamentId === payloadTournamentId) {
              tournamentFound = true;
              const shouldReplace = action?.payload?.shouldReplace ?? currentPage <= 1;
              const existingMatches = tournament.matches || [];
              const nextMatches = shouldReplace
                ? payloadMatches
                : existingMatches.length
                  ? [...existingMatches, ...payloadMatches]
                  : payloadMatches;
              return {
                ...tournament,
                matches: nextMatches,
                currentPage,
                totalPage,
                matchCount,
                loadMoreBtnLoading: false,
              };
            }
            return tournament;
          });
          return {
            ...event,
            Tournaments: updatedTournaments,
          };
        });

        if (!tournamentFound && payloadMatches.length > 0) {
          const firstMatch = payloadMatches[0];
          const matchCountry = firstMatch.country || firstMatch.Country;
          const matchTournament = firstMatch.tournaments || firstMatch.Tournaments;

          const newTournament = {
            tournamentId: payloadTournamentId,
            tournamentName: matchTournament?.tournamentName || { en: 'Tournament' },
            matchCount: String(matchCount),
            matches: payloadMatches,
            currentPage,
            totalPage,
            loadMoreBtnLoading: false,
          };

          const existingCountryIndex = updatedEvents.findIndex(
            (event) => String(event.countryId) === String(matchCountry?.countryId)
          );

          if (existingCountryIndex > -1) {
            updatedEvents[existingCountryIndex] = {
              ...updatedEvents[existingCountryIndex],
              Tournaments: [...(updatedEvents[existingCountryIndex].Tournaments || []), newTournament],
            };
          } else {
            updatedEvents.push({
              countryId: matchCountry?.countryId,
              countryName: matchCountry?.countryName || { en: 'Country' },
              flagUrl:
                matchCountry?.flagUrl || firstMatch.flagUrl || firstMatch.countryFlagUrl || firstMatch.countryFlag,
              Tournaments: [newTournament],
            });
          }
        }
        return updatedEvents;
      };

      state.sportsEvents = updateTournamentsWithMatches(state.sportsEvents);
      state.featuredSportsEvents = updateTournamentsWithMatches(state.featuredSportsEvents);
    },
    getTournamentEventFailure: (state, action) => {
      const id = action.payload?.tournamentId;
      if (id) {
        state.tournamentLoading = {
          ...state.tournamentLoading,
          [id]: false,
        };
      }
    },
  },
});

export const {
  getSportsStart,
  getSportsSuccess,
  getSportsFailure,
  getSportsAllStart,
  getSportsAllSuccess,
  getSportsAllFailure,
  getSportsEventStart,
  getSportsEventSuccess,
  getSportsEventFailure,
  getFeaturedSportsEventStart,
  getFeaturedSportsEventSuccess,
  getFeaturedSportsEventFailure,
  getTournamentEventStart,
  getTournamentEventSuccess,
  getTournamentEventFailure,
  getSingleTournamentEventSuccess,
  getSportsAllSidebarFailure,
  getSportsAllSidebarSuccess,
  getHomeMarketsStart,
  getHomeMarketsSuccess,
  getHomeMarketsFailure,
  setSelectedSport,
} = sportSlice.actions;

export default sportSlice.reducer;
