import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  banners: [],
  isUpdateCountLoading: false,
  isUpdateCountSuccess: false,
  isUpdateCountFailure: false,
};

const bannerSlice = createSlice({
  name: 'banner',
  initialState,
  reducers: {
    getBannerListStart: (state) => {
      state.loading = true;
    },
    getBannerListSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.banners = action.payload;
    },
    getBannerListFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    updateCountStart: (state) => {
      state.isUpdateCountLoading = true;
      state.isUpdateCountSuccess = false;
    },
    updateCountSuccess: (state) => {
      state.isUpdateCountLoading = false;
      state.isUpdateCountSuccess = true;
    },
    updateCountFailure: (state) => {
      state.isUpdateCountLoading = false;
      state.isUpdateCountFailure = true;
    },
  },
});

export const {
  getBannerListStart,
  getBannerListSuccess,
  getBannerListFailure,
  updateCountStart,
  updateCountSuccess,
  updateCountFailure,
} = bannerSlice.actions;

export default bannerSlice.reducer;
