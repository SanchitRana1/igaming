import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
};

const privateProfileSlice = createSlice({
  name: 'privateProfileSetting',
  initialState,
  reducers: {
    togglePrivateProfileStart: (state) => {
      state.loading = true;
      state.success = false;
      state.error = false;
    },
    togglePrivateProfileSuccess: (state) => {
      state.loading = false;
      state.success = true;
      state.error = false;
    },
    togglePrivateProfileFailure: (state) => {
      state.loading = false;
      state.success = false;
      state.error = true;
    },
    resetPrivateProfileState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = false;
    },
  },
});

export const {
  togglePrivateProfileStart,
  togglePrivateProfileSuccess,
  togglePrivateProfileFailure,
  resetPrivateProfileState,
} = privateProfileSlice.actions;

export default privateProfileSlice.reducer;
