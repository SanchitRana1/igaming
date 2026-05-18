import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  categoryGames: [],
};

const categoryGames = createSlice({
  name: 'categoryGames',
  initialState,
  reducers: {
    getCategoryGamesStart: (state) => {
      state.loading = true;
    },
    getCategoryGamesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.categoryGames = action.payload?.categoryGames || initialState.categoryGames;
    },
    getCategoryGamesFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getCategoryGamesStart, getCategoryGamesSuccess, getCategoryGamesFailure } = categoryGames.actions;

export default categoryGames.reducer;
