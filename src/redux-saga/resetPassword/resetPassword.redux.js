import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
};

const resetPasswordSlice = createSlice({
  name: 'resetPassword',
  initialState,
  reducers: {
    resetPasswordStart: (state) => {
      state.loading = true;
    },
    resetPasswordSuccess: (state) => {
      state.loading = false;
      state.success = true;
    },
    resetPasswordFailure: (state) => {
      state.loading = false;
      state.success = false;
    },
    changePasswordStart: (state) => {
      state.loading = true;
    },
    changePasswordSuccess: (state) => {
      state.loading = false;
    },
    changePasswordFailure: (state) => {
      state.loading = false;
    },
    resetPasswordState: (state) => {
      state.success = initialState.success;
      state.loading = initialState.loading;
    },
  },
});

export const {
  resetPasswordStart,
  resetPasswordSuccess,
  resetPasswordFailure,
  changePasswordStart,
  changePasswordSuccess,
  changePasswordFailure,
  resetPasswordState,
} = resetPasswordSlice.actions;

export default resetPasswordSlice.reducer;
