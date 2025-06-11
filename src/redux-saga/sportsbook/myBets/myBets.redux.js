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
  },
});

export const {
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
} = myBetsSlice.actions;

export default myBetsSlice.reducer;
