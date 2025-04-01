import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  gameLimit: [],
  updateLimitLoading: false,
  updateLimit: [],
  selfExecutionL: [],
  selfExecutionLoading: false,
  limitLoading: false,
};

const gameLimitSlice = createSlice({
  name: 'responsibleGambling',
  initialState,
  reducers: {
    gameLimitStart: (state) => {
      state.loading = true;
      state.error = false;
    },
    gameLimitSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.gameLimit = action.payload.limits || [];
      state.error = false;
    },
    gameLimitFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload?.error;
    },
    getUpdateLimitStart: (state) => {
      state.updateLimitLoading = true;
    },
    getUpdateLimitSuccess: (state, action) => {
      state.updateLimitLoading = false;
      state.updateLimit = action.payload;
      state.limitLoading = true;
    },
    getUpdateLimitFailure: (state) => {
      state.updateLimitLoading = false;
    },
    getUpdateSelfExecuionStart: (state) => {
      state.selfExecutionLoading = true;
    },
    getUpdateSelfExecutionSuccess: (state, action) => {
      state.selfExecution = action.payload;
      state.selfExecutionLoading = false;
    },
    getUpdateSelfExecuionFailure: (state) => {
      state.selfExecutionLoading = false;
    },
    resetgameLimitLimit: (state) => {
      state.loading = false;
      state.gameLimit = null;
      state.error = false;
    },
  },
});

export const {
  gameLimitStart,
  gameLimitSuccess,
  gameLimitFailure,
  resetgameLimitLimit,
  getUpdateLimitSuccess,
  getUpdateLimitStart,
  getUpdateLimitFailure,
  getUpdateSelfExecuionStart,
  getUpdateSelfExecutionSuccess,
  getUpdateSelfExecuionFailure,
} = gameLimitSlice.actions;

export default gameLimitSlice.reducer;
