import { createSlice } from '@reduxjs/toolkit';
import { logoutSuccess } from '../auth/auth.redux';

const initialState = {
  loading: false,
  success: false,
  error: false,
  tiers: [],
  userReportloading: false,
  userReportsuccess: true,
  userReport: null,
  isClaimLoading: false,
  isclaimSuccess: false,
  isclaimFailure: false,
  claimedRewards: null,
  isClaimRewardsLoading: false,
};

const rewardsSlice = createSlice({
  name: 'rewards',
  initialState,
  reducers: {
    getTiersStart: (state) => {
      state.loading = true;
    },
    getTiersSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.tiers = action.payload;
    },
    getTiersFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    getUserTierReportStart: (state) => {
      state.userReportloading = true;
    },
    getUserTierReportSuccess: (state, action) => {
      state.userReportloading = false;
      state.userReportsuccess = true;
      state.userReport = action.payload;
    },
    getUserTierReportFailure: (state) => {
      state.userReportloading = false;
      state.userReportError = true;
    },
    claimStart: (state) => {
      state.isClaimLoading = true;
      state.isclaimSuccess = false;
    },
    claimSuccess: (state) => {
      state.isClaimLoading = false;
      state.isclaimSuccess = true;
    },
    claimFailure: (state) => {
      state.isClaimLoading = false;
      state.isclaimFailure = true;
    },

    getClaimedRewardsStart: (state) => {
      state.claimedRewards = null;
      state.isClaimRewardsLoading = true;
    },
    getClaimedRewardsSuccess: (state, action) => {
      state.claimedRewards = action.payload;
      state.isClaimRewardsLoading = false;
    },
    getClaimedRewardsFailure: (state) => {
      state.claimedRewards = [];
      state.isClaimRewardsLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutSuccess, () => initialState);
  },
});

export const {
  getTiersStart,
  getTiersSuccess,
  getTiersFailure,
  claimStart,
  claimSuccess,
  claimFailure,
  getUserTierReportStart,
  getUserTierReportFailure,
  getUserTierReportSuccess,
  getClaimedRewardsStart,
  getClaimedRewardsSuccess,
  getClaimedRewardsFailure,
} = rewardsSlice.actions;

export default rewardsSlice.reducer;
