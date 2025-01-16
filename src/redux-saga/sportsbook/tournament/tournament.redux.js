import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  tournaments: [],
  selectedTournaments: {},
  selectedSportId: null,
  isTournamentSelected: false,
  tournamentMatchLoading: false,
};

const tournamentSlice = createSlice({
  name: 'tournament',
  initialState,
  reducers: {
    getTournamentStart: (state, action) => {
      state.loading = true;
      state.selectedSportId = action.payload?.sportId;
    },
    getTournamentSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.tournaments = action.payload?.tournaments || initialState.tournaments;
      state.count = action.payload?.count || initialState.count;
    },
    getTournamentFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    selectRemoveTournaments: (state, action) => {
      const { tournament, removeTournament } = action.payload;
      const selectedTournament = `${ tournament?.tournamentId }^${ tournament?.selectedSportId }`;

      if (removeTournament && state.selectedTournaments?.[ selectedTournament ]) {
        delete state.selectedTournaments?.[ selectedTournament ];
        state.isTournamentSelected = !!Object.keys(state.selectedTournaments).length;
      } else {
        state.selectedTournaments[ selectedTournament ] = tournament;
      }
      if (!removeTournament) {
        let loading = false;
        const tournaments = Object.values(state.selectedTournaments);
        tournaments.forEach((item) => {
          if (item.loading) loading = true;
        });
        state.tournamentMatchLoading = loading;
      }
    },
    setTournamentSelected: (state, action) => {
      state.isTournamentSelected = action.payload;
    },
    resetTournament: (state) => {
      state.isTournamentSelected = initialState.isTournamentSelected;
      state.selectedTournaments = initialState.selectedTournaments;
      state.selectedSportId = initialState.selectedSportId;
      state.tournamentMatchLoading = initialState.tournamentMatchLoading;
    },
  },
});

export const {
  getTournamentStart,
  getTournamentSuccess,
  getTournamentFailure,
  selectRemoveTournaments,
  setTournamentSelected,
  resetTournament,
} = tournamentSlice.actions;

export default tournamentSlice.reducer;
