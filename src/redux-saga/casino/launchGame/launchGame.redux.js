import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  gameData: {},
};

const launchGameSlice = createSlice({
  name: 'launchGame',
  initialState,
  reducers: {
    launchGameStart: (state) => {
      state.loading = true;
      state.error = false;
    },
    launchGameSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.gameData = action.payload;
      state.error = false;
    },
    launchGameFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload?.error;
    },
    resetLaunchGameData: (state) => {
      state.loading = false;
      state.gameData = null;
      state.error = false;
    },
  },
});

export const { launchGameStart, launchGameSuccess, launchGameFailure, resetLaunchGameData } = launchGameSlice.actions;

export default launchGameSlice.reducer;
