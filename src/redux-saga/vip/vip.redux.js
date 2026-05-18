import { createSlice } from '@reduxjs/toolkit';
import { logoutSuccess } from '../auth/auth.redux';

const initialState = {
  // allCurrencyTypes: [],
  // allCurrenyTypesLoading: false,
  // isDepositLoading: false,
  // payAddress: null,
  // validateAddressLoading: false,
  // isAddressValidate: false,
  // withdrawRequestLoading: false,
  // withdrawRequestData: null,
  // convertAmountLoading: false,
  // convertedAmount: null,
  // userTransactionLoading: false,
  // userTransactionData: [],
  // selectedCurrency: null,
  // isDepositFiatLoading: false,
  // isDepositTipLoading: false,
  // isWithDrawFiatLoading: false,
  // paymentURL: null,
  // solutionList: [],
  // isDepositSolutionListLoading: false,
  // isTransactionLimitLoading: false,
  // transactionLimit: null,
  // convertCryptoAmountLoading: false,
  // convertedCryptoAmount: null,

  allVipRanksLoading: false,
  allVipRanks: null,
  vipUserLoading: false,
  vipUser: null,
  allVipSubcategoriesLoading: false,
  allVipSubcategories: null,
};

const vipSlice = createSlice({
  name: 'vip',
  initialState,
  reducers: {
    // Get all currency types
    // fetchAllCurrencyStart: (state) => {
    //   state.allCurrenyTypesLoading = true;
    // },
    // fetchAllCurrencySuccess: (state, action) => {
    //   state.allCurrenyTypesLoading = false;
    //   state.allCurrencyTypes = action.payload?.allCurrencyTypes;
    // },
    // fetchAllCurrencyFailure: (state) => {
    //   state.allCurrenyTypesLoading = false;
    // },
    // setSelectedCurrencyStart: (state, action) => {
    //   state.selectedCurrency = action.payload;
    // },
    // depositStart: (state) => {
    //   state.isDepositLoading = true;
    // },
    // depositSuccess: (state, action) => {
    //   state.isDepositLoading = false;
    //   state.payAddress = action?.payload?.data?.data?.pay_address;
    // },
    // depositFailure: (state) => {
    //   state.isDepositLoading = false;
    //   state.payAddress = null;
    // },
    // depositFiatStart: (state) => {
    //   state.isDepositFiatLoading = true;
    // },
    // depositFiatSuccess: (state, action) => {
    //   state.paymentURL = action?.payload?.data?.payment_url || null;
    //   state.isDepositFiatLoading = false;
    // },
    // depositFiatFailure: (state) => {
    //   state.isDepositFiatLoading = false;
    //   state.paymentURL = null;
    // },
    // withDrawFiatStart: (state) => {
    //   state.isWithDrawFiatLoading = true;
    // },
    // withDrawFiatSuccess: (state, action) => {
    //   state.isWithDrawFiatLoading = false;
    //   state.paymentURL = action?.payload?.data?.payout_url || null;
    // },
    // withDrawFiatFailure: (state) => {
    //   state.isWithDrawFiatLoading = false;
    //   state.paymentURL = null;
    // },
    // resetFiat: (state) => {
    //   state.isWithDrawFiatLoading = false;
    //   state.paymentURL = null;
    //   state.solutionList = [];
    //   state.isDepositSolutionListLoading = false;
    // },
    // depositSolutionListFiatStart: (state) => {
    //   state.isDepositSolutionListLoading = true;
    // },
    // depositSolutionListFiatSuccess: (state, action) => {
    //   state.isDepositSolutionListLoading = false;
    //   state.solutionList = action?.payload?.data?.data || [];
    // },
    // depositSolutionListFiatFailure: (state) => {
    //   state.isDepositSolutionListLoading = false;
    //   state.solutionList = null;
    // },
    // resetDeposit: (state) => {
    //   state.isDepositLoading = false;
    //   state.payAddress = null;
    //   state.selectedCurrency = null;
    //   state.transactionLimit = null;
    // },
    // validateAddressStart: (state) => {
    //   state.validateAddressLoading = true;
    // },
    // validateAddressSuccess: (state) => {
    //   state.validateAddressLoading = false;
    //   state.isAddressValidate = true;
    // },
    // validateAddressFailure: (state) => {
    //   state.validateAddressLoading = false;
    //   state.isAddressValidate = false;
    // },
    // withdrawalRequestStart: (state) => {
    //   state.withdrawRequestLoading = true;
    // },
    // withdrawalRequestSuccess: (state, action) => {
    //   state.withdrawRequestLoading = false;
    //   state.withdrawRequestData = action.payload;
    // },
    // withdrawalRequestFailure: (state) => {
    //   state.withdrawRequestLoading = false;
    //   state.withdrawRequestData = null;
    // },
    // convetActualAmountStart: (state) => {
    //   state.convertAmountLoading = true;
    // },
    // convetCryptoAmountStart: (state) => {
    //   state.convertCryptoAmountLoading = true;
    // },
    // converCryptoAmountSuccess: (state, action) => {
    //   state.convertCryptoAmountLoading = false;
    //   state.convertedCryptoAmount = action.payload;
    // },
    // convertActualAmountSuccess: (state, action) => {
    //   state.convertAmountLoading = false;
    //   state.convertedAmount = action.payload;
    // },
    // convertedActualAmountFailure: (state) => {
    //   state.convertAmountLoading = false;
    //   state.convertedAmount = null;
    // },
    // getUserTransactionStart: (state) => {
    //   state.userTransactionLoading = true;
    // },
    // getUserTransactionSuccess: (state, action) => {
    //   state.userTransactionLoading = false;
    //   state.userTransactionData = action.payload;
    // },
    // getUserTransactionFailure: (state) => {
    //   state.userTransactionLoading = false;
    // },
    // getCasinoTransactionStart: (state) => {
    //   state.userTransactionLoading = true;
    // },
    // getCasinoTransactionSuccess: (state, action) => {
    //   state.userTransactionLoading = false;
    //   state.userTransactionData = action.payload;
    // },
    // getCasinoTransactionFailure: (state) => {
    //   state.userTransactionLoading = false;
    // },
    // getTransactionLimitStart: (state) => {
    //   state.isTransactionLimitLoading = true;
    // },
    // getTransactionLimitSuccess: (state, action) => {
    //   state.isTransactionLimitLoading = false;
    //   state.transactionLimit = action?.payload?.data;
    // },
    // getTransactionLimitFailure: (state) => {
    //   state.isTransactionLimitLoading = false;
    //   state.transactionLimit = null;
    // },
    // depositTipStart: (state) => {
    //   state.isDepositTipLoading = true;
    // },
    // depositTipSuccess: (state) => {
    //   // console.log("Action",action)
    //   state.isDepositTipLoading = false;
    // },
    // depositTipFailure: (state) => {
    //   state.isDepositTipLoading = false;
    //   state.paymentURL = null;
    // },

    // Get all VIP ranks
    fetchAllVipRanksStart: (state) => {
      state.allVipRanksLoading = true;
    },
    fetchAllVipRanksSuccess: (state, action) => {
      state.allVipRanksLoading = false;
      state.allVipRanks = action.payload?.allVipRanks;
    },
    fetchAllVipRanksFailure: (state) => {
      state.allVipRanksLoading = false;
    },

    // Get all VIP subcategories
    fetchAllVipSubcategoriesStart: (state) => {
      state.allVipSubcategoriesLoading = true;
    },
    fetchAllVipSubcategoriesSuccess: (state, action) => {
      state.allVipSubcategoriesLoading = false;
      state.allVipSubcategories = action.payload?.allVipSubcategories;
    },
    fetchAllVipSubcategoriesFailure: (state) => {
      state.allVipSubcategoriesLoading = false;
    },

    // Get all VIP user info
    fetchVipUserStart: (state) => {
      state.vipUserLoading = true;
    },
    fetchVipUserSuccess: (state, action) => {
      state.vipUserLoading = false;
      state.vipUser = action.payload?.vipUser;
    },
    fetchVipUserFail: (state) => {
      state.vipUserLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutSuccess, () => initialState);
  },
});
export const {
  // fetchAllCurrencyStart,
  // fetchAllCurrencySuccess,
  // fetchAllCurrencyFailure,
  // depositFiatStart,
  // depositSolutionListFiatStart,
  // depositSolutionListFiatSuccess,
  // depositSolutionListFiatFailure,
  // depositStart,
  // depositFiatSuccess,
  // depositFiatFailure,
  // withDrawFiatSuccess,
  // withDrawFiatFailure,
  // withDrawFiatStart,
  // depositSuccess,
  // depositFailure,
  // validateAddressStart,
  // validateAddressSuccess,
  // validateAddressFailure,
  // withdrawalRequestStart,
  // withdrawalRequestSuccess,
  // withdrawalRequestFailure,
  // convetActualAmountStart,
  // converCryptoAmountSuccess,
  // convetCryptoAmountStart,
  // convertActualAmountSuccess,
  // convertedActualAmountFailure,
  // getUserTransactionSuccess,
  // getUserTransactionStart,
  // getUserTransactionFailure,
  // getCasinoTransactionFailure,
  // getCasinoTransactionSuccess,
  // getCasinoTransactionStart,
  // setSelectedCurrencyStart,
  // resetDeposit,
  // resetFiat,
  // getTransactionLimitFailure,
  // getTransactionLimitSuccess,
  // getTransactionLimitStart,
  // depositTipStart,
  // depositTipSuccess,
  // depositTipFailure,

  fetchAllVipRanksStart,
  fetchAllVipRanksSuccess,
  fetchAllVipRanksFailure,
  fetchAllVipSubcategoriesStart,
  fetchAllVipSubcategoriesSuccess,
  fetchAllVipSubcategoriesFailure,
  fetchVipUserStart,
  fetchVipUserSuccess,
  fetchVipUserFail,
} = vipSlice.actions;

export default vipSlice.reducer;
