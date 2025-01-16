import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: null,
  loadMoreLoading: false,
  success: false,
  error: null,
  count: -1,
  games: [],
  categoriesGames: [],
};

const allGamesSlice = createSlice({
  name: 'allGames',
  initialState,
  reducers: {
    getAllGamesStart: (state, action) => {
      state.error = initialState.error;
      state.success = initialState.success;
      if (action.payload.loadMoreGames) {
        state.loadMoreLoading = action.payload.loadMoreGames;
      } else {
        state.loading = true;
      }
    },
    getAllGamesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.loadMoreLoading = false;
      if (action.payload?.categoriesGames) {
        state.categoriesGames = action.payload?.loadMoreGames
          ? [ ...state.categoriesGames, ...action.payload.games ]
          : action.payload?.games;
      }
      if (!action.payload?.categoriesGames) {
        state.games = action.payload?.games;
      }
      state.count = action.payload.count;
      state.error = false;
      state.success = true;
    },
    getAllGamesFailure: (state) => {
      state.loading = false;
      state.loadMoreLoading = false;
      state.error = 'API_FAIL';
      state.success = false;
    },
    resetGames: (state) => {
      state.error = initialState.error;
      state.success = initialState.success;
      state.games = initialState.games;
      state.categoriesGames = initialState.categoriesGames;
      state.count = initialState.count;
    },
  },
});

export const { getAllGamesStart, getAllGamesSuccess, getAllGamesFailure, resetGames } = allGamesSlice.actions;

export default allGamesSlice.reducer;
