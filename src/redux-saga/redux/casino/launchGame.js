import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  casinoLaunchUrl: null,
  casinoLaunchUrlLoading: false,
  casinoLaunchUrlError: null,
  casinoLaunchUrlSuccess: false,
  launchUrlUnavailable: '',
  insufficientBalance: false
};

const casinoLaunchGameSlice = createSlice({
  name: "casinoLaunchGame",
  initialState,
  reducers: {
    getCasinoLaunchUrlStart: (state) => ({
      ...state,
      casinoLaunchUrl: null,
      casinoLaunchUrlError: null,
      casinoLaunchUrlSuccess: false,
      casinoLaunchUrlLoading: true,
      launchUrlUnavailable: '',
      insufficientBalance: false
    }),
    getCasinoLaunchUrlSuccess: (state, action) => ({
      ...state,
      casinoLaunchUrlError: null,
      casinoLaunchUrlLoading: false,
      casinoLaunchUrl: action && action.payload,
      casinoLaunchUrlSuccess: true,
      launchUrlUnavailable: 'available',
      insufficientBalance: false
    }),
    getCasinoLaunchUrlInsufficientBal: (state) => ({
      ...state,
      casinoLaunchUrlError: null,
      casinoLaunchUrlLoading: false,
      casinoLaunchUrlSuccess: false,
      launchUrlUnavailable: '',
      insufficientBalance: true
    }),
    getCasinoLaunchUrlUnavailable: (state) => ({
      ...state,
      casinoLaunchUrlError: null,
      casinoLaunchUrlLoading: false,
      casinoLaunchUrlSuccess: true,
      launchUrlUnavailable: 'unavailable',
      insufficientBalance: false
    }),
    getCasinoLaunchUrlFailure: (state, action) => ({
      ...state,
      casinoLaunchUrlError: action?.payload,
      casinoLaunchUrl: null,
      casinoLaunchUrlLoading: false,
      casinoLaunchUrlSuccess: false,
      launchUrlUnavailable: 'unavailable',
      insufficientBalance: false
    }),
    resetLaunchUrlData: () => initialState
  }
});

export const {
  getCasinoLaunchUrlStart,
  getCasinoLaunchUrlSuccess,
  getCasinoLaunchUrlFailure,
  getCasinoLaunchUrlUnavailable,
  resetLaunchUrlData,
  getCasinoLaunchUrlInsufficientBal
} = casinoLaunchGameSlice.actions;

export default casinoLaunchGameSlice.reducer;
