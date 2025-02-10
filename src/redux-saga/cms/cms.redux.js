import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  contentLoading: false,
  cmsContent: null,
  success: false,
  error: false,
  allCms: [],
  aboutUs: null,
};

const cmsSlice = createSlice({
  name: 'cms',
  initialState,
  reducers: {
    getCmsListStart: (state) => {
      state.loading = true;
    },
    getCmsListSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.allCms = action.payload;
    },
    getCmsListFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    getCmsContentStart: (state) => {
      state.contentLoading = true;
    },
    getCmsContentSuccess: (state, action) => {
      state.contentLoading = false;
      state.cmsContent = action.payload;
    },
    getCmsContentFailure: (state) => {
      state.contentLoading = false;
    },
  },
});

export const {
  getCmsListStart,
  getCmsListSuccess,
  getCmsListFailure,
  getCmsContentStart,
  getCmsContentSuccess,
  getCmsContentFailure,
} = cmsSlice.actions;

export default cmsSlice.reducer;
