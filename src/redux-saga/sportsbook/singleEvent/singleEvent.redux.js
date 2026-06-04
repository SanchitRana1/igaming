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
  cbOdds: null,
  cbOddsLoading: false,
  cbOddsError: false,
};

const singleEventSlice = createSlice({
  name: 'singleEvent',
  initialState,
  reducers: {
    // getSingleEventStart: (state) => {
    //   state.loading = true;
    //   state.success = false;
    // },
    getSingleEventStart: (state) => {
      state.loading = true;
      state.success = false;
      state.error = false;
      state.singleEvent = null;
      state.singleEventMarket = {};
      state.marketCategories = [];
      state.selectedMarketCategory = 0;

      state.marketIds = [];
      state.teams = null;
      state.singleMarketTotalPage = 1;
      state.singleMarketCurrentPage = 1;
      state.cbOdds = null;
      state.cbOddsLoading = false;
      state.cbOddsError = false;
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

    // closeSingleEventSocket: (state) => {
    //   state.singleEvent = null;
    //   state.singleEventMarket = {};
    //   state.marketIds = [];
    //   state.teams = null;
    //   state.cbOdds = initialState.cbOdds;
    //   state.cbOddsLoading = initialState.cbOddsLoading;
    //   state.cbOddsError = initialState.cbOddsError;
    // },

    closeSingleEventSocket: (state) => {
      state.singleEvent = null;
      state.singleEventMarket = {};
      state.marketCategories = [];
      state.selectedMarketCategory = 0;
      state.marketIds = [];
      state.teams = null;
      state.cbOdds = initialState.cbOdds;
      state.cbOddsLoading = initialState.cbOddsLoading;
      state.cbOddsError = initialState.cbOddsError;
    },

    getSingleEventMarketStart: (state) => {
      state.marketLoading = true;
      state.isLoadingMoreMarkets = false;
      state.marketIds = initialState.marketIds;
      state.singleEventMarket = initialState.singleEventMarket;
      state.teams = initialState.teams;
      state.cbOdds = initialState.cbOdds;
      state.cbOddsLoading = initialState.cbOddsLoading;
      state.cbOddsError = initialState.cbOddsError;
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
    getCbOddsStart: (state) => {
      state.cbOddsLoading = true;
      state.cbOddsError = false;
    },
    getCbOddsSuccess: (state, action) => {
      state.cbOddsLoading = false;
      state.cbOdds = action.payload || null;
    },
    getCbOddsFailure: (state) => {
      state.cbOddsLoading = false;
      state.cbOdds = null;
      state.cbOddsError = true;
    },
    resetCbOdds: (state) => {
      state.cbOddsLoading = false;
      state.cbOddsError = false;
      state.cbOdds = null;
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
  getCbOddsStart,
  getCbOddsSuccess,
  getCbOddsFailure,
  resetCbOdds,
} = singleEventSlice.actions;

export default singleEventSlice.reducer;
