import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allCurrencyTypes: [],
  allCurrenyTypesLoading: false,
  isDepositLoading: false,
  payAddress: null,
  validateAddressLoading: false,
  isAddressValidate: false,
  withdrawRequestLoading: false,
  withdrawRequestData: null,
  convertAmountLoading: false,
  convertedAmount: null,
  userTransactionLoading: false,
  userTransactionData: [],
  selectedCurrency: null,
  isDepositFiatLoading: false,
  isDepositTipLoading: false,
  isWithDrawFiatLoading: false,
  paymentURL: null,
  solutionList: [],
  isDepositSolutionListLoading: false,
  isTransactionLimitLoading: false,
  transactionLimit: null,
  convertCryptoAmountLoading: false,
  convertedCryptoAmount: null,
  estimationFees: null,
  isEstimationFeesLoading: false,
  availableAmountConveted: null,
  isAvailableAmountConvetedLoading: false,
  isWithdrawalAmountConvetedLoading: false,
  WithdrawalAmountConveted: null,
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
    setSelectedCurrencyStart: (state, action) => {
      state.selectedCurrency = action.payload;
    },
    depositStart: (state) => {
      state.isDepositLoading = true;
    },
    depositSuccess: (state, action) => {
      state.isDepositLoading = false;
      state.payAddress = action?.payload?.data?.data?.pay_address;
    },
    depositFailure: (state) => {
      state.isDepositLoading = false;
      state.payAddress = null;
    },
    depositFiatStart: (state) => {
      state.isDepositFiatLoading = true;
    },
    depositFiatSuccess: (state, action) => {
      state.paymentURL = action?.payload?.data?.payment_url || null;
      state.isDepositFiatLoading = false;
    },
    depositFiatFailure: (state) => {
      state.isDepositFiatLoading = false;
      state.paymentURL = null;
    },
    withDrawFiatStart: (state) => {
      state.isWithDrawFiatLoading = true;
    },
    withDrawFiatSuccess: (state, action) => {
      state.isWithDrawFiatLoading = false;
      state.paymentURL = action?.payload?.data?.payout_url || null;
    },
    withDrawFiatFailure: (state) => {
      state.isWithDrawFiatLoading = false;
      state.paymentURL = null;
    },
    resetFiat: (state) => {
      state.isWithDrawFiatLoading = false;
      state.paymentURL = null;
      state.solutionList = [];
      state.isDepositSolutionListLoading = false;
    },
    depositSolutionListFiatStart: (state) => {
      state.isDepositSolutionListLoading = true;
    },
    depositSolutionListFiatSuccess: (state, action) => {
      state.isDepositSolutionListLoading = false;
      state.solutionList = action?.payload?.data?.data || [];
    },
    depositSolutionListFiatFailure: (state) => {
      state.isDepositSolutionListLoading = false;
      state.solutionList = null;
    },
    resetDeposit: (state) => {
      state.isDepositLoading = false;
      state.payAddress = null;
      state.selectedCurrency = null;
      state.transactionLimit = null;
      state.estimationFees = null;
      state.isEstimationFeesLoading = false;
      state.availableAmountConveted = null;
      state.isAvailableAmountConvetedLoading = false;
      state.isWithdrawalAmountConvetedLoading = false;
      state.WithdrawalAmountConveted = null;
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
    convetCryptoAmountStart: (state) => {
      state.convertCryptoAmountLoading = true;
    },
    converCryptoAmountSuccess: (state, action) => {
      state.convertCryptoAmountLoading = false;
      state.convertedCryptoAmount = action.payload;
    },
    convertActualAmountSuccess: (state, action) => {
      state.convertAmountLoading = false;
      state.convertedAmount = action.payload;
    },
    convertedActualAmountFailure: (state) => {
      state.convertAmountLoading = false;
      state.convertedAmount = null;
    },
    getUserTransactionStart: (state) => {
      state.userTransactionLoading = true;
    },
    getUserTransactionSuccess: (state, action) => {
      state.userTransactionLoading = false;
      state.userTransactionData = action.payload;
    },
    getUserTransactionFailure: (state) => {
      state.userTransactionLoading = false;
    },
    getCasinoTransactionStart: (state) => {
      state.userTransactionLoading = true;
    },
    getCasinoTransactionSuccess: (state, action) => {
      state.userTransactionLoading = false;
      state.userTransactionData = action.payload;
    },
    getCasinoTransactionFailure: (state) => {
      state.userTransactionLoading = false;
    },
    getSportsbookTransactionStart: (state) => {
      state.userTransactionLoading = true;
    },
    getSportsbookTransactionSuccess: (state, action) => {
      state.userTransactionLoading = false;
      state.userTransactionData = action.payload;
    },
    getSportsbookTransactionFailure: (state) => {
      state.userTransactionLoading = false;
    },
    getTransactionLimitStart: (state) => {
      state.isTransactionLimitLoading = true;
    },
    getTransactionLimitSuccess: (state, action) => {
      state.isTransactionLimitLoading = false;
      state.transactionLimit = action?.payload?.data;
    },
    getTransactionLimitFailure: (state) => {
      state.isTransactionLimitLoading = false;
      state.transactionLimit = null;
    },
    depositTipStart: (state) => {
      state.isDepositTipLoading = true;
    },
    depositTipSuccess: (state) => {
      // console.log("Action",action)
      state.isDepositTipLoading = false;
    },
    depositTipFailure: (state) => {
      state.isDepositTipLoading = false;
      state.paymentURL = null;
    },
    getEstimationFeesStart: (state) => {
      state.isEstimationFeesLoading = true;
    },
    getEstimationFeesSuccess: (state, action) => {
      state.isEstimationFeesLoading = false;
      state.estimationFees = action?.payload?.data;
    },
    getEstimationFeesFailure: (state) => {
      state.isEstimationFeesLoading = false;
      state.availableAmountConveted = null;
    },
    getAvailableAmountConvetedStart: (state) => {
      state.isAvailableAmountConvetedLoading = true;
    },
    getAvailableAmountConvetedSuccess: (state, action) => {
      state.isAvailableAmountConvetedLoading = false;
      state.availableAmountConveted = action?.payload?.data;
    },
    getAvailableAmountConvetedFailure: (state) => {
      state.isAvailableAmountConvetedLoading = false;
      state.availableAmountConveted = null;
    },
    getWithdrawalAmountConvetedStart: (state) => {
      state.isWithdrawalAmountConvetedLoading = true;
    },
    getWithdrawalAmountConvetedSuccess: (state, action) => {
      state.isWithdrawalAmountConvetedLoading = false;
      state.WithdrawalAmountConveted = action?.payload?.data;
    },
    getWithdrawalAmountConvetedFailure: (state) => {
      state.isWithdrawalAmountConvetedLoading = false;
      state.WithdrawalAmountConveted = null;
    },

    getBonusTransactionStart: (state) => {
      state.userTransactionLoading = true;
      state.userTransactionData = null;
    },
    getBonusTransactionSuccess: (state, action) => {
      state.userTransactionLoading = false;
      state.userTransactionData = action.payload;
    },
    getBonusTransactionFailure: (state) => {
      state.userTransactionLoading = false;
      state.userTransactionData = null;
    },
    getBonusWageringTransactionStart: (state) => {
      state.userTransactionLoading = true;
      state.userTransactionData = null;
    },
    getBonusWageringTransactionSuccess: (state, action) => {
      state.userTransactionLoading = false;
      state.userTransactionData = action.payload;
    },
    getBonusWageringTransactionFailure: (state) => {
      state.userTransactionLoading = false;
      state.userTransactionData = null;
    },
  },
});
export const {
  fetchAllCurrencyStart,
  fetchAllCurrencySuccess,
  fetchAllCurrencyFailure,
  depositFiatStart,
  depositSolutionListFiatStart,
  depositSolutionListFiatSuccess,
  depositSolutionListFiatFailure,
  depositStart,
  depositFiatSuccess,
  depositFiatFailure,
  withDrawFiatSuccess,
  withDrawFiatFailure,
  withDrawFiatStart,
  depositSuccess,
  depositFailure,
  validateAddressStart,
  validateAddressSuccess,
  validateAddressFailure,
  withdrawalRequestStart,
  withdrawalRequestSuccess,
  withdrawalRequestFailure,
  convetActualAmountStart,
  converCryptoAmountSuccess,
  convetCryptoAmountStart,
  convertActualAmountSuccess,
  convertedActualAmountFailure,
  getUserTransactionSuccess,
  getUserTransactionStart,
  getUserTransactionFailure,
  getCasinoTransactionFailure,
  getCasinoTransactionSuccess,
  getCasinoTransactionStart,
  getSportsbookTransactionFailure,
  getSportsbookTransactionSuccess,
  getSportsbookTransactionStart,
  setSelectedCurrencyStart,
  resetDeposit,
  resetFiat,
  getTransactionLimitFailure,
  getTransactionLimitSuccess,
  getTransactionLimitStart,
  depositTipStart,
  depositTipSuccess,
  depositTipFailure,
  getEstimationFeesStart,
  getEstimationFeesFailure,
  getEstimationFeesSuccess,
  getAvailableAmountConvetedStart,
  getAvailableAmountConvetedSuccess,
  getAvailableAmountConvetedFailure,
  getWithdrawalAmountConvetedStart,
  getWithdrawalAmountConvetedSuccess,
  getWithdrawalAmountConvetedFailure,
  getBonusTransactionStart,
  getBonusTransactionSuccess,
  getBonusTransactionFailure,
  getBonusWageringTransactionStart,
  getBonusWageringTransactionSuccess,
  getBonusWageringTransactionFailure,
} = transactionSlice.actions;

export default transactionSlice.reducer;
