import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allCurrencyTypes: [],
  allCurrenyTypesLoading: false,
  isDepositLoading: false,
  invoiceUrl: null,
  validateAddressLoading: false,
  isAddressValidate: false,
  withdrawRequestLoading: false,
  withdrawRequestData: null,
  convertAmountLoading: false,
  convertedAmount: null,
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
    validateAddressStart: (state) => {
      state.validateAddressLoading = true;
    },
    validateAddressSuccess: (state) => {
      state.validateAddressLoading = false;
      state.isAddressValidate = true;
    },
    validateAddressFailure: (state) => {
      state.validateAddressLoading = false;
      state.isAddressValidate = false;
    },
    withdrawalRequestStart: (state) => {
      state.withdrawRequestLoading = true;
    },
    withdrawalRequestSuccess: (state, action) => {
      state.withdrawRequestLoading = false;
      state.withdrawRequestData = action.payload;
    },
    withdrawalRequestFailure: (state) => {
      state.withdrawRequestLoading = false;
      state.withdrawRequestData = null;
    },
    convetActualAmountStart: (state) => {
      state.convertAmountLoading = true;
    },
    convertActualAmountSuccess: (state, action) => {
      state.convertAmountLoading = false;
      state.convertedAmount = action.payload;
    },
    convertedActualAmountFailure: (state) => {
      state.convertAmountLoading = false;
      state.convertedAmount = null;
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
  validateAddressStart,
  validateAddressSuccess,
  validateAddressFailure,
  withdrawalRequestStart,
  withdrawalRequestSuccess,
  withdrawalRequestFailure,
  convetActualAmountStart,
  convertActualAmountSuccess,
  convertedActualAmountFailure,
} = transactionSlice.actions;

export default transactionSlice.reducer;
