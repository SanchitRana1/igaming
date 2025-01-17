import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  transactions: [],
  count: 0,
};

const transactionReport = createSlice({
  name: 'transactionReport',
  initialState,
  reducers: {
    getTransactionsStart: (state) => {
      state.loading = true;
      state.transactions = [];
      state.success = false;
    },
    getTransactionsSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.transactions = action.payload?.transactions || initialState.transactions;
      state.count = action.payload?.count || initialState.count;
    },
    getTransactionsFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getTransactionsStart, getTransactionsSuccess, getTransactionsFailure } = transactionReport.actions;

export default transactionReport.reducer;
