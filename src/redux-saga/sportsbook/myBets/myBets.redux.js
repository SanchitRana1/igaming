import { createSlice } from '@reduxjs/toolkit';
import { BET_FILTER, DATE_FILTER } from '@utils/constants';

const initialState = {
  loading: false,
  success: false,
  error: false,
  transactions: [],
  betFilter: BET_FILTER.IN_GAME,
  notFound: false,
  count: 0,
  cashoutData: null,
  cashoutLoading: false,
  getCashoutLoading: '',
  page: 0,
  totalPage: 0,
  dateFilter: DATE_FILTER.ALL.val,
  openBets: [],
  openBetsLoading: false,
  openBetsCount: -1,
  loadMoreLoading: false,
  clearedOpenBets: false,
};

const myBetsSlice = createSlice({
  name: 'myBets',
  initialState,
  reducers: {
    getMyBetsStart: (state, action) => {
      state.error = initialState.error;
      if (!action.payload?.openBets) {
        state.loading = true;
        state.notFound = false;
        if (action.payload?.settlementStatus) {
          state.betFilter = action.payload?.settlementStatus;
        }
        if (action.payload?.dateFilter) {
          state.dateFilter = action.payload?.dateFilter;
        }
      } else {
        if (action.payload?.initialLoading) {
          state.openBets = initialState.openBets;
        }
        if (action.payload?.loadMoreBets) {
          state.loadMoreLoading = true;
        } else {
          state.openBetsLoading = true;
        }
      }
    },
    getMyBetsSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      if (!action.payload?.openBets) {
        state.transactions = action.payload?.transactions;
        state.page = action.payload?.page;
        state.totalPage = action.payload?.totalPage;
        state.count = action.payload?.count;
        if (action.payload?.page === 1 && !state.transactions?.length) {
          state.notFound = true;
        }
      } else {
        state.openBets = [...state.openBets, ...action.payload.transactions];
        state.openBetsCount = action.payload?.count;
        state.openBetsLoading = false;
        state.loadMoreLoading = false;
      }
    },
    // eslint-disable-next-line no-unused-vars
    startPoll: (state, action) => {},
    updateBets: (state, action) => {
      const newOutcome = action.payload?.data || null;
      const matchId = action.payload?.matchId || null;

      for (let betIndex = 0; betIndex < state.openBets.length; betIndex += 1) {
        const bet = { ...state.openBets[betIndex] };

        if (
          newOutcome &&
          newOutcome.matchId === bet.matchId &&
          newOutcome.matchMarketId === bet.matchMarketId &&
          // eslint-disable-next-line eqeqeq
          newOutcome.marketId == bet.marketId &&
          newOutcome.outcomeId === bet.outcomeId &&
          newOutcome.providerOutcomeId === bet.providerOutcomeId &&
          newOutcome.specialBetValue === bet.specialBetValue
        ) {
          bet.odds = newOutcome?.odd;
          bet.status = newOutcome?.active;
          bet.betStatus = newOutcome?.betStatus;
          bet.marketStatus = newOutcome?.marketStatus;
          state.openBets[betIndex] = bet;
          break;
        }

        if (matchId && matchId === bet?.matchId) {
          bet.betStatus = action.payload?.betStatus;
          bet.marketStatus = action.payload?.marketStatus;
          state.openBets[betIndex] = bet;
          break;
        }
      }
    },
    getMyBetsFailure: (state) => {
      state.loading = false;
      state.error = 'API_FAIL';
    },
    setCashOutData: (state, action) => {
      state.cashoutData = action.payload?.cashoutData || initialState.cashoutData;
    },
    cashoutStart: (state) => {
      state.cashoutLoading = true;
    },
    cashoutSuccess: (state) => {
      state.cashoutLoading = false;
      state.cashoutData = initialState.cashoutData;
    },
    cashoutFailure: (state) => {
      state.cashoutLoading = false;
    },
    getCashoutStart: (state, action) => {
      state.getCashoutLoading = action.payload?.betslipId;
    },
    getCashoutSuccess: (state, action) => {
      state.getCashoutLoading = initialState.getCashoutLoading;
      state.cashoutData = action.payload?.cashoutData;
    },
    getCashoutFailure: (state) => {
      state.getCashoutLoading = initialState.getCashoutLoading;
    },
    clearMyBets: (state) => {
      state.loading = initialState.loading;
      state.success = initialState.success;
      state.notFound = initialState.notFound;

      state.transactions = initialState.transactions;
      state.page = initialState.page;
      state.totalPage = initialState.totalPage;
      state.count = initialState.count;

      state.openBets = initialState.openBets;
      state.openBetsLoading = initialState.openBetsLoading;
      state.openBetsCount = initialState.openBetsCount;
      state.loadMoreLoading = initialState.loadMoreLoading;
      state.clearedOpenBets = true;
    },
    // startPoll: () => { },
  },
});

export const {
  startPoll,
  getMyBetsStart,
  getMyBetsSuccess,
  getMyBetsFailure,
  setCashOutData,
  cashoutStart,
  cashoutSuccess,
  cashoutFailure,
  getCashoutStart,
  getCashoutSuccess,
  getCashoutFailure,
  updateBets,
  clearMyBets,
} = myBetsSlice.actions;

export default myBetsSlice.reducer;
