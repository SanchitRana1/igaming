import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  favMatches: [],
  matchFavStatus: { matchId: '', favStatus: false },
  matchLoading: false,
};

const demoSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {
    favoriteMatchStart: (state) => {
      state.loading = true;
    },
    favoriteMatchSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.matchFavStatus = action.payload;
      if (!state.matchFavStatus.favStatus) {
        const matchIndex = state.favMatches.findIndex((match) => `${ match?.matchId }` === `${ action.payload?.matchId }`);
        if (matchIndex !== -1) {
          state.favMatches.splice(matchIndex, 1);
        }
      }
    },
    favoriteMatchFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    getFavoriteMatchesStart: (state) => {
      state.matchLoading = true;
    },
    getFavoriteMatchesSuccess: (state, action) => {
      state.matchLoading = false;
      state.favMatches = action.payload.matches;
    },
    getFavoriteMatchesFailure: (state) => {
      state.matchLoading = false;
    },
    removeFavoriteMatch: (state, action) => {
      const matchIndex = state.favMatches.findIndex((match) => match.matchId === action.payload.matchId);
      state.favMatches.splice(matchIndex, 1);
    },
  },
});

export const {
  favoriteMatchStart,
  favoriteMatchSuccess,
  favoriteMatchFailure,
  getFavoriteMatchesStart,
  getFavoriteMatchesSuccess,
  getFavoriteMatchesFailure,
  removeFavoriteMatch,
} = demoSlice.actions;

export default demoSlice.reducer;
