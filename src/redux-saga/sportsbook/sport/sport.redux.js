import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  sports: [],
  selectedSport: 0,
  sportsEvents: [],
  isSportEventLoading: false,
  isSportEventError: false,
  allSports: [],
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
    getSportsAllStart: (state) => {
      state.loading = true;
    },
    getSportsAllSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.allSports = action.payload;
    },
    getSportsAllFailure: (state) => {
      state.loading = false;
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
    setSelectedSport: (state, action) => {
      state.selectedSport = action.payload?.selectedSport;
    },
    getTournamentEventStart: (state) => {
      state.getTournamentEventLoading = true;
    },
    getTournamentEventSuccess: (state, action) => {
      state.isSportEventLoading = false;
      const payloadMatches = action.payload;
      const payloadTournamentId = payloadMatches[0]?.tournaments?.tournamentId;

      if (!payloadTournamentId) {
        return;
      }

      state.sportsEvents = state.sportsEvents.map((event) => {
        const updatedTournaments = event.Tournaments.map((tournament) => {
          if (tournament.tournamentId === payloadTournamentId) {
            return {
              ...tournament,
              matches: payloadMatches,
              matchCount: String(payloadMatches.length),
            };
          }
          return tournament;
        });

        return {
          ...event,
          Tournaments: updatedTournaments,
        };
      });
    },
    getTournamentEventFailure: (state) => {
      state.isSportEventLoading = false;
    },
  },
});

export const {
  getSportsStart,
  getSportsAllSuccess,
  getSportsAllFailure,
  getSportsAllStart,
  getSportsEventStart,
  getTournamentEventStart,
  getTournamentEventSuccess,
  getTournamentEventFailure,
  getSportsEventSuccess,
  getSportsEventFailure,
  getSportsSuccess,
  getSportsFailure,
  setSelectedSport,
} = sportSlice.actions;

export default sportSlice.reducer;
