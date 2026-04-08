import { createSlice } from '@reduxjs/toolkit';
import { logoutSuccess } from '../auth/auth.redux';

const initialState = {
  weeklyRacesLoading: false,
  weeklyRaces: null,

  monthlyRacesLoading: false,
  monthlyRaces: null,
  activeRacesConfigsLoading: false,
  activeRacesConfigs: null,
};

const racesSlice = createSlice({
  name: 'races',
  initialState,
  reducers: {
    // ================= WEEKLY RACES =================
    fetchWeeklyRacesStart: (state) => {
      state.weeklyRacesLoading = true;
      state.weeklyRaces = null;
    },
    fetchWeeklyRacesSuccess: (state, action) => {
      state.weeklyRacesLoading = false;
      state.weeklyRaces = action.payload?.weeklyRaces;
    },
    fetchWeeklyRacesFailure: (state) => {
      state.weeklyRacesLoading = false;
      state.weeklyRaces = [];
    },
    // ================= MONTHLY RACES =================
    fetchMonthlyRacesStart: (state) => {
      state.monthlyRacesLoading = true;
      state.monthlyRaces = null;
    },
    fetchMonthlyRacesSuccess: (state, action) => {
      state.monthlyRacesLoading = false;
      state.monthlyRaces = action.payload?.monthlyRaces;
    },
    fetchMonthlyRacesFailure: (state) => {
      state.monthlyRacesLoading = false;
      state.monthlyRaces = [];
    },
    fetchActiveRacesConfigsStart: (state) => {
      state.activeRacesConfigsLoading = true;
      state.activeRacesConfigs = null;
    },
    fetchActiveRacesConfigsSuccess: (state, action) => {
      state.activeRacesConfigsLoading = false;
      state.activeRacesConfigs = action.payload?.activeRacesConfigs;
    },
    fetchActiveRacesConfigsFailure: (state) => {
      state.activeRacesConfigsLoading = false;
      state.activeRacesConfigs = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutSuccess, () => initialState);
  },
});
export const {
  fetchWeeklyRacesStart,
  fetchWeeklyRacesSuccess,
  fetchWeeklyRacesFailure,

  fetchMonthlyRacesStart,
  fetchMonthlyRacesSuccess,
  fetchMonthlyRacesFailure,

  fetchActiveRacesConfigsStart,
  fetchActiveRacesConfigsSuccess,
  fetchActiveRacesConfigsFailure,
} = racesSlice.actions;

export default racesSlice.reducer;
