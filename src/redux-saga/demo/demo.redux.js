import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  demoData: [],
};

const demoSlice = createSlice({
  name: 'demo',
  initialState,
  reducers: {
    getDemoDataStart: (state) => {
      state.loading = true;
    },
    getDemoDataSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.demoData = action.payload;
    },
    getDemoDataFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getDemoDataStart, getDemoDataSuccess, getDemoDataFailure } = demoSlice.actions;

export default demoSlice.reducer;
