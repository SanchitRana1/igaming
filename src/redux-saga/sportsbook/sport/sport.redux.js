import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  sports: [],
  selectedSport: 0,
  topSportsLoading: false,
  topSportsSuccess: false,
  topSportsFailure: false,
  topSportsData: [],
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
    getTopSportStart: (state) => {
      state.topSportsLoading = true;
    },
    getTopSportSuccess: (state, action) => {
      state.topSportsLoading = false;
      state.topSportsSuccess = true;
      state.topSportsFailure = false;
      state.topSportsData = action.payload;
    },
    getTopSportFailure: (state) => {
      state.topSportsLoading = false;
      state.topSportsSuccess = false;
      state.topSportsFailure = true;
      state.topSportsData = [];
    },
  },
});

export const {
  getSportsStart,
  getSportsSuccess,
  getSportsFailure,
  setSelectedSport,
  getTopSportStart,
  getTopSportSuccess,
  getTopSportFailure,
} = sportSlice.actions;

export default sportSlice.reducer;
