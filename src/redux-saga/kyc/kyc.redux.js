import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  fetchStatusLoading: false,
  success: false,
  error: false,
  kycCompleted: -1,
  kycData: {},
  // levels: {
  //   LEVEL1: false,
  //   LEVEL2: false,
  //   LEVEL3: false,
  //   LEVEL4: false,
  //   LEVEL5: false,
  // },
  // activeLevel: null,
  // kycIdStatus: {
  //   1: '',
  //   2: '',
  //   3: '',
  //   4: '',
  //   5: '',
  // },
  // kycId: {
  //   2: '',
  //   4: '',
  //   5: '',
  // },
  kycVerificationData: null,
};

const kycSlice = createSlice({
  name: 'kyc',
  initialState,
  reducers: {
    setKycData: (state, action) => {
      state.kycData = { ...state.kycData, ...action.payload.kycData };
      state.levels = { ...state.levels, ...action.payload.level };
    },
    toggleCheckIn: (state, action) => {
      state.activeLevel = action.payload?.level;
    },
    setLevels: (state, action) => {
      state.levels = { ...state.levels, ...action.payload };
    },
    getKycDataStart: (state) => {
      state.loading = true;
      state.kycCompleted = initialState.kycCompleted;
      state.kycData = initialState.kycData;
    },
    getKycDataSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.kycData = action.payload || initialState.kycData;
      state.kycCompleted = !!Number(action.payload?.kycStatus);
      // state.kycIdStatus = { ...state.kycIdStatus, ...action.payload.kycIdStatus };
      // state.kycId = { ...state.kycId, ...action.payload.kycId };
      // state.levels = { ...state.levels, ...action.payload.levels };
      // state.fetchStatusLoading = false;
    },
    getKycURLStart: (state) => {
      state.loading = true;
    },
    getKycURLSuccess: (state, action) => {
      state.loading = false;
      state.kycVerificationData = action.payload || initialState.kycVerificationData;
    },
    getKycURLFailure: (state) => {
      state.loading = false;
    },
    getKycDataFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    // updateKycDataStart: (state) => {
    //   state.loading = true;
    // },
    // updateKycDataSuccess: (state) => {
    //   state.loading = false;
    //   state.success = true;
    // },
    // updateKycDataFailure: (state) => {
    //   state.loading = false;
    //   state.error = true;
    // },
    // addKycIdStart: (state) => {
    //   state.loading = true;
    // },
    // addKycIdSuccess: (state, action) => {
    //   state.loading = false;
    //   state.success = true;
    //   state.kycIdStatus = { ...state.kycIdStatus, ...action.payload.kycIdStatus };
    //   state.kycId = { ...state.kycId, ...action.payload.kycId };
    // },
    // addKycIdFailure: (state) => {
    //   state.loading = false;
    //   state.error = true;
    // },
    resetKycData: () => initialState,
  },
});

export const {
  setKycData,
  toggleCheckIn,
  setLevels,
  getKycDataStart,
  getKycDataSuccess,
  getKycDataFailure,
  // updateKycDataStart,
  // updateKycDataSuccess,
  // updateKycDataFailure,
  // addKycIdStart,
  // addKycIdSuccess,
  // addKycIdFailure,
  resetKycData,
  getKycURLStart,
  getKycURLSuccess,
  getKycURLFailure,
} = kycSlice.actions;

export default kycSlice.reducer;
