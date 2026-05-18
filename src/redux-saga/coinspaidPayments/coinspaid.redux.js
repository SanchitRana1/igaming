import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  depositIssue: false,
  gatewayUrl: '',
  getAllCurrenciesloading: true,
  getAllCurrenciesIssue: false,
  getAllCurrenciesSuccess: false,
  generatedQrCode: '',
  currencies: null,
  generateWithdrawalReqloading: false,
  generateWithdrawalReqSuccess: false,
  generateWithdrawalReqFailure: false,
  depositValidationDetails: null,
  withdrawalValidationDetails: null,
  validationDetailsloading: false,
  validationDetailsSuccess: false,
  depositFees: 0,
  withdrawalFees: 0,
};

const coinsPaidSlice = createSlice({
  name: 'coinsPaid',
  initialState,
  reducers: {
    getAllCurrenciesStart: (state) => {
      state.getAllCurrenciesloading = true;
      state.getAllCurrenciesIssue = false;
      state.getAllCurrenciesSuccess = false;
    },
    getAllCurrenciesSuccess: (state, action) => {
      state.getAllCurrenciesloading = false;
      state.getAllCurrenciesIssue = false;
      state.getAllCurrenciesSuccess = true;
      state.currencies = action.payload;
    },
    getAllCurrenciesFailure: (state) => {
      state.getAllCurrenciesloading = false;
      state.getAllCurrenciesIssue = true;
      state.getAllCurrenciesSuccess = false;
    },
    generateDepositCodeStart: (state) => {
      state.loading = true;
      state.depositIssue = false;
      state.success = false;
      state.gatewayUrl = '';
      state.generatedQrCode = '';
    },
    generateDepositCodeSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.generatedQrCode = action.payload;
    },
    generateDepositCodeFailure: (state) => {
      state.loading = false;
      state.depositIssue = true;
      state.generatedQrCode = initialState?.generatedQrCode;
    },
    resetGeneratedCode: (state) => {
      state.generatedQrCode = initialState?.generatedQrCode;
    },
    generateWithdrawalRequestStart: (state) => {
      state.generateWithdrawalReqloading = true;
      state.generateWithdrawalReqSuccess = false;
      state.generateWithdrawalReqFailure = false;
    },
    generateWithdrawalRequestSuccess: (state) => {
      state.generateWithdrawalReqloading = false;
      state.generateWithdrawalReqSuccess = true;
      state.generateWithdrawalReqFailure = false;
    },
    generateWithdrawalRequestFailure: (state) => {
      state.generateWithdrawalReqloading = false;
      state.generateWithdrawalReqSuccess = false;
      state.generateWithdrawalReqFailure = true;
    },
    getValidationDetailsStart: (state) => {
      state.validationDetailsloading = true;
      state.validationDetailsSuccess = false;
    },
    getValidationDetailsSuccess: (state, action) => {
      state.validationDetailsloading = false;
      state.validationDetailsSuccess = true;
      state.depositValidationDetails = action?.payload?.COINSPAID_DEPOSIT_LIMIT;
      state.withdrawalValidationDetails = action?.payload?.COINSPAID_WITHDRAWAL_LIMIT;
      state.depositFees = action?.payload?.DEPOSIT_FEES?.cryptoToFiat || 0;
      state.withdrawalFees = action?.payload?.WITHDRAWAL_FEES?.crypto || 0;
    },
    getValidationDetailsFailure: (state) => {
      state.validationDetailsloading = false;
      state.validationDetailsSuccess = false;
    },
  },
});

export const {
  generateDepositCodeStart,
  generateDepositCodeSuccess,
  generateDepositCodeFailure,
  resetGeneratedCode,
  getAllCurrenciesStart,
  getAllCurrenciesSuccess,
  getAllCurrenciesFailure,
  generateWithdrawalRequestStart,
  generateWithdrawalRequestSuccess,
  generateWithdrawalRequestFailure,
  getValidationDetailsStart,
  getValidationDetailsSuccess,
  getValidationDetailsFailure,
} = coinsPaidSlice.actions;

export default coinsPaidSlice.reducer;
