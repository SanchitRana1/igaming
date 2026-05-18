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
  currentPage: 1,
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
        state.openBets = action.payload?.transactions;
        state.page = action.payload?.page;
        state.totalPage = action.payload?.totalPage;
        state.count = action.payload?.count;
        state.openBetsLoading = false;
        state.loadMoreLoading = false;
        if (action.payload?.page === 1 && !state.transactions?.length) {
          state.notFound = true;
        }
      } else {
        state.openBets = action.payload.transactions;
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
        for (let betInd = 0; betInd < bet?.Bets?.length; betInd += 1) {
          if (
            newOutcome &&
            newOutcome.matchId === bet?.Bets?.[betInd]?.matchId &&
            newOutcome.matchMarketId === bet?.Bets?.[betInd]?.matchMarketId &&
            // eslint-disable-next-line eqeqeq
            newOutcome.marketId == bet?.Bets?.[betInd]?.marketId &&
            newOutcome.outcomeId === bet?.Bets?.[betInd]?.outcomeId
            // newOutcome.providerOutcomeId === bet?.Bets?.[betInd]?.providerOutcomeId &&
            // newOutcome.specialBetValue === bet?.Bets?.[betInd]?.specialBetValue
          ) {
            // bet.Bets[betInd].outcome.odd = newOutcome?.odd;
            bet.Bets[betInd].outcome.active = newOutcome?.active;
            bet.Bets[betInd].betStatus = newOutcome?.betStatus;
            bet.Bets[betInd].outcome.isSettled = newOutcome?.isSettled;
            bet.Bets[betInd].matchMarket.status = newOutcome?.marketStatus;
            bet.Bets[betInd].outcome.odd = newOutcome?.odd || null;
            state.openBets[betIndex] = bet;
            break;
          }

          if (matchId && matchId === bet?.Bets?.[betInd]?.matchId) {
            bet.betStatus = action.payload?.betStatus;
            bet.marketStatus = action.payload?.marketStatus;
            state.openBets[betIndex] = bet;
            break;
          }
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
      state.cashoutData = initialState.cashoutData;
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
    updatePage: (state, action) => {
      state.currentPage = action.payload;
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
  updatePage,
} = myBetsSlice.actions;

export default myBetsSlice.reducer;
