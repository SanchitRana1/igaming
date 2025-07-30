import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  singleEvent: null,
  singleEventMarket: {},
  marketCategories: [],
  marketLoading: false,
  selectedMarketCategory: 0,
  marketIds: [],
  teams: null,
  // score: null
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
    // startSingleEventPolling: () => {},
    // updateSingleEvent: (state, action) => {
    //   try {
    //     const { betStatus, currentState, isLive, matchTime, score, matchScoreResultData, totalMarket, matchMarkets } =
    //       action.payload.data;
    //     const { tempMarkets, isMarketUpdated, marketIds } = updateSingleMatchMarket(
    //       state.singleEventMarket,
    //       matchMarkets,
    //       state.marketIds
    //     );

    //     if (isMarketUpdated) {
    //       state.marketIds = marketIds;
    //       state.singleEventMarket = tempMarkets;
    //     }
    //     state.singleEvent = {
    //       ...state.singleEvent,
    //       betStatus,
    //       currentState,
    //       isLive,
    //       matchTime,
    //       score,
    //       totalMarket,
    //       ...(matchScoreResultData ? { matchScoreResult: matchScoreResultData } : {}),
    //     };
    //   } catch (error) {
    //     // console.log(error)
    //   }
    // },
    // closeSingleEventSocket: () => {},'

    closeSingleEventSocket: (state) => {
      state.singleEvent = null;
      state.singleEventMarket = {};
      state.marketIds = [];
      state.teams = null;
    },

    getSingleEventMarketStart: (state) => {
      state.marketLoading = true;
      state.marketIds = initialState.marketIds;
      state.singleEventMarket = initialState.singleEventMarket;
      state.teams = initialState.teams;
    },
    getSingleEventMarketSuccess: (state, action) => {
      state.marketLoading = false;
      state.singleEventMarket = action.payload?.markets || {};
      state.marketIds = action.payload.marketIds;
      state.teams = action.payload.teams;
    },
    getSingleEventMarketFailure: (state) => {
      state.marketLoading = false;
    },
    selectMarketCategory: (state, action) => {
      state.selectedMarketCategory = action.payload?.categoryId;
    },
  },
});

export const {
  getSingleEventStart,
  getSingleEventSuccess,
  getSingleEventFailure,
  // startSingleEventPolling,
  // updateSingleEvent,
  closeSingleEventSocket,
  getSingleEventMarketStart,
  getSingleEventMarketSuccess,
  getSingleEventMarketFailure,
  selectMarketCategory,
} = singleEventSlice.actions;

export default singleEventSlice.reducer;
