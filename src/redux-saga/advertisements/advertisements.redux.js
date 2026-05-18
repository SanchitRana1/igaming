import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  advertisements: [],
};

const advertisementSlice = createSlice({
  name: 'advertisements',
  initialState,
  reducers: {
    getAdvertisementsStart: (state) => {
      state.loading = true;
    },
    getAdvertisementsSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.advertisements = action.payload;
    },
    getAdvertisementsFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getAdvertisementsStart, getAdvertisementsSuccess, getAdvertisementsFailure } =
  advertisementSlice.actions;

export default advertisementSlice.reducer;
