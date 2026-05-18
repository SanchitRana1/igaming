import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  providers: [],
};

const casinoProvider = createSlice({
  name: 'casinoProvider',
  initialState,
  reducers: {
    getCasinoProviderStart: (state) => {
      state.loading = true;
    },
    getCasinoProviderSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.providers = action.payload?.providers || initialState.providers;
    },
    getCasinoProviderFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getCasinoProviderStart, getCasinoProviderSuccess, getCasinoProviderFailure } = casinoProvider.actions;

export default casinoProvider.reducer;
