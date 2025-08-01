import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  singleEvent: null,
  singleEventMarket: {},
  marketCategories: [],
  marketLoading: false,
  isLoadingMoreMarkets: false,
  selectedMarketCategory: 0,
  marketTabChangeLoading: false,
  marketIds: [],
  teams: null,
  singleMarketTotalPage: 1,
  singleMarketCurrentPage: 1,
};

const singleEventSlice = createSlice({
  name: 'singleEvent',
  initialState,
  reducers: {
    getSingleEventStart: (state) => {
      state.loading = true;
    },
    getSingleEventSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.singleEvent = action.payload?.match || null;
      state.marketCategories = action.payload?.marketCategory || [];
    },
    getSingleEventFailure: (state) => {
      state.loading = false;
      state.error = true;
    },

    closeSingleEventSocket: (state) => {
      state.singleEvent = null;
      state.singleEventMarket = {};
      state.marketIds = [];
      state.teams = null;
    },

    getSingleEventMarketStart: (state) => {
      state.marketLoading = true;
      state.isLoadingMoreMarkets = false;
      state.marketIds = initialState.marketIds;
      state.singleEventMarket = initialState.singleEventMarket;
      state.teams = initialState.teams;
    },

    loadMoreMarketsStart: (state) => {
      state.isLoadingMoreMarkets = true;
      state.marketTabChangeLoading = false;
    },

    getSingleEventMarketSuccess: (state, action) => {
      state.marketLoading = false;
      state.isLoadingMoreMarkets = false;

      const markets = action?.payload?.markets || {};
      const { matchesData, currentPage, totalPage } = markets;

      if (!matchesData) return;

      const updatedMarkets = { ...state.singleEventMarket, ...matchesData };
      state.singleEventMarket = updatedMarkets;

      state.singleMarketCurrentPage = Number(currentPage);
      state.singleMarketTotalPage = Number(totalPage);
      state.marketIds = action.payload.marketIds;
      state.teams = action.payload.teams;
      state.marketTabChangeLoading = false;
    },

    getSingleEventMarketFailure: (state) => {
      state.marketLoading = false;
      state.isLoadingMoreMarkets = false;
      state.marketTabChangeLoading = false;
    },

    selectMarketCategory: (state, action) => {
      state.selectedMarketCategory = action.payload?.categoryId;
    },
    marketTabChangeLoadingStart: (state) => {
      state.marketTabChangeLoading = true;
      state.singleEventMarket = {};
    },
  },
});

export const {
  getSingleEventStart,
  getSingleEventSuccess,
  getSingleEventFailure,
  closeSingleEventSocket,
  getSingleEventMarketStart,
  getSingleEventMarketSuccess,
  getSingleEventMarketFailure,
  loadMoreMarketsStart,
  selectMarketCategory,
  marketTabChangeLoadingStart,
} = singleEventSlice.actions;

export default singleEventSlice.reducer;
