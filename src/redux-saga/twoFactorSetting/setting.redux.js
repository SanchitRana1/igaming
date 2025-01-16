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
    },
    toggleTwoFactorSettingSuccess: (state) => {
      state.loading = false;
      state.success = true;
    },
    toggleTwoFactorSettingFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { toggleTwoFactorSettingStart, toggleTwoFactorSettingSuccess, toggleTwoFactorSettingFailure } =
  twoFactorAuthSlice.actions;

export default twoFactorAuthSlice.reducer;
