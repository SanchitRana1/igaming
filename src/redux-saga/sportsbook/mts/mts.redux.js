import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  mtsMsg: '',
};

const mtsSlice = createSlice({
  name: 'mts',
  initialState,
  reducers: {
    startMtsPolling: () => {},
    stopMtsPolling: () => {},
    setMtsMsg: (state, action) => {
      state.mtsMsg = action.payload.msg;
    },
    resetMtsMsg: (state) => {
      state.mtsMsg = initialState.mtsMsg;
    },
  },
});

export const { startMtsPolling, stopMtsPolling, setMtsMsg, resetMtsMsg } = mtsSlice.actions;

export default mtsSlice.reducer;
