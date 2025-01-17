import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  fetchCodesLoading: false,
  fetchCodesSuccess: false,
  fetchCodesError: false,
  codes: {},
  createCodeLoading: false,
  createCodeSuccess: false,
  createCodeError: false,
  fetchUsersLoading: false,
  fetchUsersSuccess: false,
  fetchUsersError: false,
  refferedUsers: {},
  claimLoading: false,
  claimSuccess: true,
  claimError: false,
  referralReport: {},
  fetchReferralReportLoading: false,
  fetchReferralReportSuccess: true,
  fetchReferralReportError: false,
};

const affiliateSlice = createSlice({
  name: 'affiliate',
  initialState,
  reducers: {
    fetchCreatedCodesStart: (state) => {
      state.fetchCodesLoading = true;
    },
    fetchCreatedCodesSuccess: (state, action) => {
      state.codes = action?.payload;
      state.fetchCodesLoading = false;
      state.fetchCodesSuccess = true;
      state.fetchCodesError = false;
    },
    fetchCreatedCodesFailure: (state) => {
      state.codes = initialState.codes;
      state.fetchCodesLoading = false;
      state.fetchCodesSuccess = true;
      state.fetchCodesError = true;
    },
    // eslint-disable-next-line no-unused-vars
    createNewCodeStart: (state) => {
      state.createCodeLoading = true;
      state.createCodeSuccess = false;
    },
    createNewCodeSuccess: (state) => {
      state.createCodeLoading = false;
      state.createCodeError = false;
      state.createCodeSuccess = true;
    },
    createNewCodeFailure: (state) => {
      state.createCodeLoading = false;
      state.createCodeError = true;
      state.createCodeSuccess = false;
    },
    fetchRefferedUsersStart: (state) => {
      state.fetchUsersLoading = true;
    },
    fetchRefferedUsersSuccess: (state, action) => {
      state.refferedUsers = action?.payload;
      state.fetchUsersLoading = false;
      state.fetchUsersSuccess = true;
      state.fetchUsersError = false;
    },
    fetchRefferedUsersFailure: (state) => {
      state.refferedUsers = initialState.refferedUsers;
      state.fetchUsersLoading = false;
      state.fetchUsersSuccess = true;
      state.fetchUsersError = true;
    },
    getUserRefferalReportStart: (state) => {
      state.fetchReferralReportLoading = true;
    },
    getUserRefferalReportSuccess: (state, action) => {
      state.referralReport = action?.payload;
      state.fetchReferralReportLoading = false;
      state.fetchReferralReportSuccess = true;
      state.fetchReferralReportError = false;
    },
    getUserRefferalReportFailure: (state) => {
      state.referralReport = initialState.referralReport;
      state.fetchReferralReportLoading = false;
      state.fetchReferralReportSuccess = true;
      state.fetchReferralReportError = true;
    },
    claimEarningsStart: (state) => {
      state.claimLoading = true;
      state.claimSuccess = false;
    },
    claimEarningsSuccess: (state) => {
      state.claimLoading = false;
      state.claimSuccess = true;
      state.claimError = false;
    },
    claimEarningsFailure: (state) => {
      state.claimLoading = false;
      state.claimSuccess = false;
      state.claimError = true;
    },
    resetAffiliateState: () => initialState,
  },
});

export const {
  fetchCreatedCodesStart,
  fetchCreatedCodesSuccess,
  fetchCreatedCodesFailure,
  createNewCodeStart,
  createNewCodeSuccess,
  createNewCodeFailure,
  fetchRefferedUsersStart,
  fetchRefferedUsersSuccess,
  fetchRefferedUsersFailure,
  claimEarningsStart,
  claimEarningsSuccess,
  claimEarningsFailure,
  getUserRefferalReportStart,
  getUserRefferalReportSuccess,
  getUserRefferalReportFailure,
  resetAffiliateState,
} = affiliateSlice.actions;

export default affiliateSlice.reducer;
