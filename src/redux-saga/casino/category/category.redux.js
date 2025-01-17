import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  categories: [],
  loadingOriginals: false,
  getOriginalsSuccess: false,
  getOriginalsError: false,
  originalSubCategories: [],
};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    getAllCategoriesStart: (state) => {
      state.loading = true;
    },
    getAllCategoriesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.categories = action.payload.categories;
    },
    getAllCategoriesFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    getAllOriginalSubCategoriesStart: (state) => {
      state.loadingOriginals = true;
    },
    getAllOriginalSubCategoriesSuccess: (state, action) => {
      state.loadingOriginals = false;
      state.getOriginalsSuccess = true;
      state.getOriginalsError = false;
      state.originalSubCategories = action.payload.categories;
    },
    getAllOriginalSubCategoriesFailure: (state) => {
      state.loadingOriginals = false;
      state.getOriginalsError = true;
    },
  },
});

export const {
  getAllCategoriesStart,
  getAllCategoriesSuccess,
  getAllCategoriesFailure,
  getAllOriginalSubCategoriesStart,
  getAllOriginalSubCategoriesSuccess,
  getAllOriginalSubCategoriesFailure,
} = categorySlice.actions;

export default categorySlice.reducer;
