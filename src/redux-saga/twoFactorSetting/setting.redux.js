import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
};

const twoFactorAuthSlice = createSlice({
  name: 'twoFactorAuthSetting',
  initialState,
  reducers: {
    toggleTwoFactorSettingStart: (state) => {
      state.loading = true;
      state.success = false;
      state.error = false;
    },
    toggleTwoFactorSettingSuccess: (state) => {
      state.loading = false;
      state.success = true;
      state.error = false;
    },
    toggleTwoFactorSettingFailure: (state) => {
      state.loading = false;
      state.success = false;
      state.error = true;
    },
    resetTwoFactorState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = false;
    },
  },
});

export const {
  toggleTwoFactorSettingStart,
  toggleTwoFactorSettingSuccess,
  toggleTwoFactorSettingFailure,
  resetTwoFactorState,
} = twoFactorAuthSlice.actions;

export default twoFactorAuthSlice.reducer;
