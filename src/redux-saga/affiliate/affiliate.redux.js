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
  createCampaignLoading: false,
  createCampaignSuccess: false,
  createCampaignError: false,
  fetchCampaignsLoading: false,
  fetchCampaignsSuccess: false,
  fetchCampaignsError: false,
  campaigns: [],
  commissionRate: 0,
  fetchReferredUsersLoading: false,
  fetchReferredUsersSuccess: false,
  fetchReferredUsersError: false,
  referredUsers: [],
  fetchAffiliateDetailsLoading: false,
  fetchAffiliateDetailsSuccess: false,
  fetchAffiliateDetailsError: false,
  affiliateDetails: null,
  fetchEarningsLoading: false,
  fetchEarningsSuccess: false,
  fetchEarningsError: false,
  earnings: null,
  fetchCryptoAmountLoading: false,
  fetchCryptoAmountSuccess: false,
  fetchCryptoAmountError: false,
  cryptoAmount: null,
  claimAffiliateEarningsLoading: false,
  claimAffiliateEarningsSuccess: false,
  claimAffiliateEarningsError: false,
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
    createCampaignStart: (state) => {
      state.createCampaignLoading = true;
      state.createCampaignSuccess = false;
      state.createCampaignError = false;
    },
    createCampaignSuccess: (state) => {
      state.createCampaignLoading = false;
      state.createCampaignSuccess = true;
      state.createCampaignError = false;
    },
    createCampaignFailure: (state) => {
      state.createCampaignLoading = false;
      state.createCampaignSuccess = false;
      state.createCampaignError = true;
    },
    fetchCampaignsStart: (state) => {
      state.fetchCampaignsLoading = true;
      state.fetchCampaignsSuccess = false;
      state.fetchCampaignsError = false;
    },
    fetchCampaignsSuccess: (state, action) => {
      state.campaigns = action?.payload?.campaigns || [];
      state.commissionRate = action?.payload?.commissionRate || 0;
      state.fetchCampaignsLoading = false;
      state.fetchCampaignsSuccess = true;
      state.fetchCampaignsError = false;
    },
    fetchCampaignsFailure: (state) => {
      state.campaigns = initialState.campaigns;
      state.commissionRate = initialState.commissionRate;
      state.fetchCampaignsLoading = false;
      state.fetchCampaignsSuccess = false;
      state.fetchCampaignsError = true;
    },
    fetchReferredUsersStart: (state) => {
      state.fetchReferredUsersLoading = true;
      state.fetchReferredUsersSuccess = false;
      state.fetchReferredUsersError = false;
    },
    fetchReferredUsersSuccess: (state, action) => {
      state.referredUsers = action?.payload || [];
      state.fetchReferredUsersLoading = false;
      state.fetchReferredUsersSuccess = true;
      state.fetchReferredUsersError = false;
    },
    fetchReferredUsersFailure: (state) => {
      state.referredUsers = initialState.referredUsers;
      state.fetchReferredUsersLoading = false;
      state.fetchReferredUsersSuccess = false;
      state.fetchReferredUsersError = true;
    },
    fetchAffiliateDetailsStart: (state) => {
      state.fetchAffiliateDetailsLoading = true;
      state.fetchAffiliateDetailsSuccess = false;
      state.fetchAffiliateDetailsError = false;
    },
    fetchAffiliateDetailsSuccess: (state, action) => {
      state.affiliateDetails = action?.payload || null;
      state.fetchAffiliateDetailsLoading = false;
      state.fetchAffiliateDetailsSuccess = true;
      state.fetchAffiliateDetailsError = false;
    },
    fetchAffiliateDetailsFailure: (state) => {
      state.affiliateDetails = initialState.affiliateDetails;
      state.fetchAffiliateDetailsLoading = false;
      state.fetchAffiliateDetailsSuccess = false;
      state.fetchAffiliateDetailsError = true;
    },
    fetchEarningsStart: (state) => {
      state.fetchEarningsLoading = true;
      state.fetchEarningsSuccess = false;
      state.fetchEarningsError = false;
    },
    fetchEarningsSuccess: (state, action) => {
      state.earnings = action?.payload || null;
      state.fetchEarningsLoading = false;
      state.fetchEarningsSuccess = true;
      state.fetchEarningsError = false;
    },
    fetchEarningsFailure: (state) => {
      state.earnings = initialState.earnings;
      state.fetchEarningsLoading = false;
      state.fetchEarningsSuccess = false;
      state.fetchEarningsError = true;
    },
    fetchCryptoAmountStart: (state) => {
      state.fetchCryptoAmountLoading = true;
      state.fetchCryptoAmountSuccess = false;
      state.fetchCryptoAmountError = false;
    },
    fetchCryptoAmountSuccess: (state, action) => {
      state.cryptoAmount = action?.payload || null;
      state.fetchCryptoAmountLoading = false;
      state.fetchCryptoAmountSuccess = true;
      state.fetchCryptoAmountError = false;
    },
    fetchCryptoAmountFailure: (state) => {
      state.cryptoAmount = initialState.cryptoAmount;
      state.fetchCryptoAmountLoading = false;
      state.fetchCryptoAmountSuccess = false;
      state.fetchCryptoAmountError = true;
    },
    claimAffiliateEarningsStart: (state) => {
      state.claimAffiliateEarningsLoading = true;
      state.claimAffiliateEarningsSuccess = false;
      state.claimAffiliateEarningsError = false;
    },
    claimAffiliateEarningsSuccess: (state) => {
      state.claimAffiliateEarningsLoading = false;
      state.claimAffiliateEarningsSuccess = true;
      state.claimAffiliateEarningsError = false;
    },
    claimAffiliateEarningsFailure: (state) => {
      state.claimAffiliateEarningsLoading = false;
      state.claimAffiliateEarningsSuccess = false;
      state.claimAffiliateEarningsError = true;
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
  createCampaignStart,
  createCampaignSuccess,
  createCampaignFailure,
  fetchCampaignsStart,
  fetchCampaignsSuccess,
  fetchCampaignsFailure,
  fetchReferredUsersStart,
  fetchReferredUsersSuccess,
  fetchReferredUsersFailure,
  fetchAffiliateDetailsStart,
  fetchAffiliateDetailsSuccess,
  fetchAffiliateDetailsFailure,
  fetchEarningsStart,
  fetchEarningsSuccess,
  fetchEarningsFailure,
  fetchCryptoAmountStart,
  fetchCryptoAmountSuccess,
  fetchCryptoAmountFailure,
  claimAffiliateEarningsStart,
  claimAffiliateEarningsSuccess,
  claimAffiliateEarningsFailure,
  resetAffiliateState,
} = affiliateSlice.actions;

export default affiliateSlice.reducer;
