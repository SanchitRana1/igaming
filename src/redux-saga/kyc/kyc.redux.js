import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  fetchStatusLoading: false,
  success: false,
  error: false,
  kycCompleted: false,
  kycData: {
    firstName: '',
    lastName: '',
    residentialAddress: '',
    postCode: '',
    country: '',
    city: '',
    dateOfBirth: '',
    gender: '',
    accountNumber: '',
  },
  levels: {
    LEVEL1: false,
    LEVEL2: false,
    LEVEL3: false,
    LEVEL4: false,
    LEVEL5: false,
  },
  activeLevel: null,
  kycIdStatus: {
    1: '',
    2: '',
    3: '',
    4: '',
    5: '',
  },
  kycId: {
    2: '',
    4: '',
    5: '',
  },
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
      state.fetchStatusLoading = true;
    },
    getKycDataSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.kycData = action.payload.userData || initialState.kycData;
      state.kycIdStatus = { ...state.kycIdStatus, ...action.payload.kycIdStatus };
      state.kycId = { ...state.kycId, ...action.payload.kycId };
      state.levels = { ...state.levels, ...action.payload.levels };
      state.fetchStatusLoading = false;
    },
    getKycDataFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    updateKycDataStart: (state) => {
      state.loading = true;
    },
    updateKycDataSuccess: (state) => {
      state.loading = false;
      state.success = true;
    },
    updateKycDataFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    addKycIdStart: (state) => {
      state.loading = true;
    },
    addKycIdSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.kycIdStatus = { ...state.kycIdStatus, ...action.payload.kycIdStatus };
      state.kycId = { ...state.kycId, ...action.payload.kycId };
    },
    addKycIdFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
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
  updateKycDataStart,
  updateKycDataSuccess,
  updateKycDataFailure,
  addKycIdStart,
  addKycIdSuccess,
  addKycIdFailure,
  resetKycData,
} = kycSlice.actions;

export default kycSlice.reducer;
