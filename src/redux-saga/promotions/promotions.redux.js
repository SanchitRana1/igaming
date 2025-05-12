import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  contentLoading: false,
  promotionsContent: null,
  success: false,
  error: false,
  allpromotions: [],
  count: 0,
  aboutUs: null,
};

const promotionsSlice = createSlice({
  name: 'promotions',
  initialState,
  reducers: {
    getpromotionsListStart: (state) => {
      state.loading = true;
    },
    getpromotionsListSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.count = action.payload?.count;
      state.allpromotions = action.payload?.rows;
    },
    getpromotionsListFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    getpromotionsContentStart: (state) => {
      state.contentLoading = true;
    },
    getpromotionsContentSuccess: (state, action) => {
      state.contentLoading = false;
      state.promotionsContent = action.payload;
    },
    getpromotionsContentFailure: (state) => {
      state.contentLoading = false;
    },
  },
});

export const {
  getpromotionsListStart,
  getpromotionsListSuccess,
  getpromotionsListFailure,
  getpromotionsContentStart,
  getpromotionsContentSuccess,
  getpromotionsContentFailure,
} = promotionsSlice.actions;

export default promotionsSlice.reducer;
