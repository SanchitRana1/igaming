import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  result: [],
  searchFieldText: '',
};

const globalSearchSlice = createSlice({
  name: 'globalSearch',
  initialState,
  reducers: {
    searchStart: (state) => {
      state.loading = true;
      state.result = initialState.result;
      state.success = initialState.success;
    },
    searchSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.result = action.payload.games;
    },
    searchFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    resetSearch: () => ({
      ...initialState,
    }),
    setSearchFieldText: (state, action) => {
      state.searchFieldText = action?.payload;
    },
  },
});

export const { searchStart, searchSuccess, searchFailure, resetSearch, setSearchFieldText } = globalSearchSlice.actions;

export default globalSearchSlice.reducer;
