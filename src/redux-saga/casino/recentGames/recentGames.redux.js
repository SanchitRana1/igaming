import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  addOrRemoveloading: false,
  success: false,
  error: false,
  games: [],
};

const recentGamesSlice = createSlice({
  name: 'recentGames',
  initialState,
  reducers: {
    getRecentGamesStart: (state) => {
      state.error = initialState.error;
      state.success = initialState.success;
      state.loading = true;
    },
    getRecentGamesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.loadMoreLoading = false;
      state.games = action.payload?.games;
      state.error = false;
      state.success = true;
    },
    getRecentGamesFailure: (state) => {
      state.loadMoreLoading = false;
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getRecentGamesStart, getRecentGamesSuccess, getRecentGamesFailure } = recentGamesSlice.actions;

export default recentGamesSlice.reducer;
