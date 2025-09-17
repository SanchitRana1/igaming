import { createSlice } from '@reduxjs/toolkit';
import { getItem } from '../../../helpers/cookie.helpers';

const initialState = {
  loading: false,
  success: false,
  error: false,
  settings: null,
  isLiveMatches: false,
  isConnectionActive: true,
  gridView: false,
  selectedMarketView: null,
  selectedOddFormate: getItem('selectedOddFormate') ? getItem('selectedOddFormate') : 'decimal',
};

const settingSlice = createSlice({
  name: 'setting',
  initialState,
  reducers: {
    getSettingtart: (state) => {
      state.loading = true;
    },
    getSettingSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.settings = action.payload?.settings || initialState.settings;
    },
    getSettingFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    setLiveMatches: (state, action) => {
      state.isLiveMatches = action.payload?.isLiveMatches;
    },
    setGridView: (state, action) => {
      state.gridView = action.payload;
    },
    setSelectMarketView: (state, action) => {
      state.selectedMarketView = action.payload;
    },
    setSelectedOddFormate: (state, action) => {
      state.selectedOddFormate = action.payload;
    },
    setConnectionStatus: (state, action) => {
      state.isConnectionActive = action.payload;
    },
    resetSettings: () => initialState,
  },
});

export const {
  getSettingtart,
  getSettingSuccess,
  getSettingFailure,
  setLiveMatches,
  setConnectionStatus,
  resetSettings,
  setGridView,
  setSelectMarketView,
  setSelectedOddFormate,
} = settingSlice.actions;

export default settingSlice.reducer;
