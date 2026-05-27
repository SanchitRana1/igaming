import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  tournaments: [],
  page: 1,
  count: 0,
  totalPages: 0,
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
      const count = action.payload?.data?.count || initialState.count;
      const totalPages = action.payload?.data?.totalPage || initialState.totalPages;
      state.totalPages = totalPages;
      const rows =
        action.payload && action.payload.data && Array.isArray(action.payload.data.rows)
          ? action.payload.data.rows
          : [];
      state.tournaments = action.payload.page === 1 ? rows : [...state.tournaments, ...rows];
      state.count = count;
      state.page = action.payload.page;
    },
    getTournamentFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    selectRemoveTournaments: (state, action) => {
      const { tournament, removeTournament } = action.payload;
      const selectedTournament = `${tournament?.tournamentId}^${tournament?.selectedSportId}`;

      if (removeTournament && state.selectedTournaments?.[selectedTournament]) {
        delete state.selectedTournaments?.[selectedTournament];
        state.isTournamentSelected = !!Object.keys(state.selectedTournaments).length;
      } else {
        state.selectedTournaments[selectedTournament] = tournament;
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
