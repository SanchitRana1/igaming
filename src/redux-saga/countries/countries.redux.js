import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  countriesList: [],
};

const countries = createSlice({
  name: 'countries',
  initialState,
  reducers: {
    getCountriesStart: (state) => {
      state.loading = true;
    },
    getCountriesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.countriesList = action.payload?.countriesList || initialState.countriesList;
    },
    getCountriesFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
  },
});

export const { getCountriesStart, getCountriesSuccess, getCountriesFailure } = countries.actions;

export default countries.reducer;
