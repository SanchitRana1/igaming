import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sportsbookTransactions: null,
  sportsbookTransactionsLoading: false,
  sportsbookTransactionsError: false,
  sportsbookTransactionsSuccess: false
};

const sportsbookTransactionsSlice = createSlice({
  name: "sportsbookTransactions",
  initialState,
  reducers: {
    getSportsbookTransactionsStart: () => ({
      ...initialState,
      sportsbookTransactionsLoading: true
    }),
    getSportsbookTransactionsSuccess: (state, action) => ({
      ...initialState,
      sportsbookTransactionsLoading: false,
      sportsbookTransactions: action && action.payload,
      sportsbookTransactionsSuccess: true
    }),
    getSportsbookTransactionsFailure: () => ({
      ...initialState,
      sportsbookTransactionsError: true
    }),
  }
});

export const {
  getSportsbookTransactionsStart,
  getSportsbookTransactionsSuccess,
  getSportsbookTransactionsFailure
} = sportsbookTransactionsSlice.actions;

export default sportsbookTransactionsSlice.reducer;
