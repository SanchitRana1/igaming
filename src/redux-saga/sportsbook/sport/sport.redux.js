import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  sports: [],
  selectedSport: 0,
};

const sportSlice = createSlice({
  name: 'sport',
  initialState,
  reducers: {
    getSportsStart: (state) => {
      state.loading = true;
    },
    getSportsSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.sports = action.payload;
    },
    getSportsFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    setSelectedSport: (state, action) => {
      state.selectedSport = action.payload?.selectedSport;
    },
  },
});

export const { getSportsStart, getSportsSuccess, getSportsFailure, setSelectedSport } = sportSlice.actions;

export default sportSlice.reducer;
