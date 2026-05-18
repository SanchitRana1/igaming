import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  transactions: [],
  count: 0,
};

const casinoTransaction = createSlice({
  name: 'casinoTransaction',
  initialState,
  reducers: {
    getCasinoTransactionsStart: (state) => {
      state.loading = true;
    },
    getCasinoTransactionsSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.transactions = action.payload?.transactions || initialState.transactions;
      state.count = action.payload?.count || initialState.count;
    },
    getCasinoTransactionsFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getCasinoTransactionsStart, getCasinoTransactionsSuccess, getCasinoTransactionsFailure } =
  casinoTransaction.actions;

export default casinoTransaction.reducer;
