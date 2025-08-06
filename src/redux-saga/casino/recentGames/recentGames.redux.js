import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  addOrRemoveloading: false,
  success: false,
  error: false,
  games: [],
  totalCount: 0,
  count: 0,
  // pageNo: 1,
  loadMoreLoading: false,
};

const recentGamesSlice = createSlice({
  name: 'recentGames',
  initialState,
  reducers: {
    getRecentGamesStart: (state, action) => {
      state.error = initialState.error;
      state.success = initialState.success;
      state.loading = true;
      if (action.payload.loadMoreGames) {
        state.loadMoreLoading = action.payload.loadMoreGames;
      } else {
        state.loading = true;
      }
    },
    getRecentGamesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.loadMoreLoading = false;
      state.games = action.payload?.games;
      state.totalCount = action.payload?.count;
      // eslint-disable-next-line no-debugger
      debugger;
      const countToAdd = action.payload?.games?.length || 0;
      state.count += countToAdd;
      state.error = false;
      state.success = true;
    },
    resetRecentGames: (state) => {
      state.games = initialState.games;
      state.count = initialState.count;
      state.success = initialState.success;
      state.error = initialState.error;
      state.pageNo = initialState.pageNo;
    },
    getRecentGamesFailure: (state) => {
      state.loadMoreLoading = false;
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getRecentGamesStart, getRecentGamesSuccess, getRecentGamesFailure, resetRecentGames } =
  recentGamesSlice.actions;

export default recentGamesSlice.reducer;
