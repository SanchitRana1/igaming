import { createSlice } from '@reduxjs/toolkit';
import session from '../../../utils/session';

const initialState = {
  loading: false,
  addOrRemoveloading: false,
  success: false,
  error: false,
  gameStatus: { casinoGameId: '', favStatus: '' },
  favGames: [],
  count: 0,
  totalCount: 0,
  loadMoreLoading: false,
  // pageNo: 0
};

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {
    addOrRemoveGameStart: (state) => {
      state.addOrRemoveloading = true;
    },
    addOrRemoveGameSuccess: (state, action) => {
      state.addOrRemoveloading = false;
      state.success = true;
      state.gameStatus.casinoGameId = action.payload?.casinoGameId;
      state.gameStatus.favStatus = action.payload?.favStatus;
      session.addCasinoFavGame(action.payload?.casinoGameId, action.payload?.favStatus);
      state.favGames = state.favGames?.length
        ? state.favGames.filter((game) => game?.casinoGameId !== action.payload?.casinoGameId)
        : [];
    },
    addOrRemoveGameFailure: (state) => {
      state.addOrRemoveloading = false;
      state.error = true;
    },
    getFavGamesStart: (state, action) => {
      state.pageNo = action.payload?.pageNo;
      state.error = initialState.error;
      state.success = initialState.success;
      if (action.payload.loadMoreGames) {
        state.loadMoreLoading = action.payload.loadMoreGames;
      } else {
        state.loading = true;
      }
    },
    getFavGamesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.loadMoreLoading = false;
      state.favGames = action.payload?.loadMoreGames
        ? [...state.favGames, ...action.payload.games]
        : action.payload?.games;
      // state.favGames = [...action.payload?.games;
      state.totalCount = action.payload?.count;
      const countToAdd = action.payload?.games?.length || 0;
      state.count += countToAdd;

      state.error = false;
      state.success = true;
    },
    getFavGamesFailure: (state) => {
      state.loadMoreLoading = false;
      state.loading = false;
      state.error = true;
    },
    resetFavGames: (state) => {
      state.favGames = initialState.favGames;
      state.count = initialState.count;
      state.success = initialState.success;
      state.error = initialState.error;
      state.pageNo = initialState.pageNo;
    },
    resetFavGameState: (state) => {
      state.gameStatus = initialState.gameStatus;
    },
  },
});

export const {
  addOrRemoveGameStart,
  addOrRemoveGameSuccess,
  addOrRemoveGameFailure,
  getFavGamesStart,
  getFavGamesSuccess,
  getFavGamesFailure,
  resetFavGameState,
  resetFavGames,
} = favoriteSlice.actions;

export default favoriteSlice.reducer;
