import { createSlice } from '@reduxjs/toolkit';
import { logoutSuccess } from '../auth/auth.redux';

const initialState = {
  loading: false,
  success: false,
  error: false,
  bonuses: [],
  count: 0,
  claimLoading: false,
  claimSuccess: false,
  claimError: false,
  claimingBonus: null,
  redeemCodeLoading: false,
  redeemCodeSuccess: false,
  redeemCodeError: false,
};

const bonuses = createSlice({
  name: 'bonuses',
  initialState,
  reducers: {
    getBonusesStart: (state) => {
      state.loading = true;
      state.error = false;
    },
    getBonusesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.bonuses = action.payload?.bonuses || initialState.bonuses;
      state.count = action.payload?.count || initialState.count;
    },
    getBonusesFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    claimBonusStart: (state, action) => {
      state.claimLoading = true;
      state.claimSuccess = false;
      state.claimingBonus = action?.payload?.bonusId;
    },
    claimBonusSuccess: (state) => {
      state.claimLoading = false;
      state.claimSuccess = true;
      state.claimingBonus = null;
    },
    claimBonusFailure: (state) => {
      state.claimLoading = false;
      state.claimError = true;
      state.claimingBonus = null;
      state.claimSuccess = false;
    },
    resetClaimState: (state) => {
      state.claimLoading = false;
      state.claimSuccess = false;
      state.claimError = false;
      state.claimingBonus = null;
    },
    redeemCodeStart: (state) => {
      state.redeemCodeLoading = true;
      state.redeemCodeSuccess = false;
      state.redeemCodeError = false;
    },
    redeemCodeSuccess: (state) => {
      state.redeemCodeLoading = false;
      state.redeemCodeSuccess = true;
      state.redeemCodeError = false;
    },
    redeemCodeFailure: (state) => {
      state.redeemCodeLoading = false;
      state.redeemCodeSuccess = false;
      state.redeemCodeError = true;
    },
    resetRedeemCodeState: (state) => {
      state.redeemCodeLoading = false;
      state.redeemCodeSuccess = false;
      state.redeemCodeError = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutSuccess, () => initialState);
  },
});

export const {
  getBonusesStart,
  getBonusesSuccess,
  getBonusesFailure,
  claimBonusStart,
  claimBonusSuccess,
  claimBonusFailure,
  resetClaimState,
  redeemCodeStart,
  redeemCodeSuccess,
  redeemCodeFailure,
  resetRedeemCodeState,
} = bonuses.actions;

export default bonuses.reducer;
