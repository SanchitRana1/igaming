import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allCurrencyTypes: [],
  allCurrenyTypesLoading: false,
  isDepositLoading: false,
  invoiceUrl: null,
};

const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    // Get all currency types
    fetchAllCurrencyStart: (state) => {
      state.allCurrenyTypesLoading = true;
    },
    fetchAllCurrencySuccess: (state, action) => {
      state.allCurrenyTypesLoading = false;
      state.allCurrencyTypes = action.payload?.allCurrencyTypes;
    },
    fetchAllCurrencyFailure: (state) => {
      state.allCurrenyTypesLoading = false;
    },
    depositStart: (state) => {
      state.isDepositLoading = true;
    },
    depositSuccess: (state, action) => {
      state.isDepositLoading = false;
      state.invoiceUrl = action?.payload?.data?.data?.invoice_url;
    },
    depositFailure: (state) => {
      state.isDepositLoading = false;
    },
  },
});
export const {
  fetchAllCurrencyStart,
  fetchAllCurrencySuccess,
  fetchAllCurrencyFailure,
  depositStart,
  depositSuccess,
  depositFailure,
} = transactionSlice.actions;

export default transactionSlice.reducer;
