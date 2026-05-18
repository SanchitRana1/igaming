/* eslint-disable array-bracket-spacing */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  success: false,
  error: false,
  bets: [],
  minAmountLimit: {
    luckybet: 50,
    highroller: 50,
  },
  highrollerBets: [],
  luckyBets: [],
  myBets: [],
  transactions: [],
  newMsgByWS: null,
  highrollerBetsValuesChanged: false,
  luckyBetsValuesChanged: false,
  myBetsValuesChanged: false,
  myBetsTotalPages: 0,
  recentCasinoWins: [],
  recentCasinoWinsLoading: false,
};

const casinoBets = createSlice({
  name: 'casinoBets',
  initialState,
  reducers: {
    getAllCasinoBetsStart: (state) => {
      state.loading = true;
      state.highrollerBetsValuesChanged = false;
      state.luckyBetsValuesChanged = false;
      state.myBetsValuesChanged = false;
    },
    getAllCasinoBetsSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.minAmountLimit.highroller = action?.payload?.amountSetting?.value?.highroller;
      state.minAmountLimit.luckybet = action?.payload?.amountSetting?.value?.luckybet;
      state.bets = action.payload?.data || initialState.bets;
      switch (action?.payload?.type) {
        case 'luckybet': {
          state.luckyBets = action.payload?.data || initialState.bets;
          break;
        }
        case 'highroller': {
          state.highrollerBets = action.payload?.data || initialState.bets;
          break;
        }
        case 'mybet': {
          state.myBets = action.payload?.data || initialState.bets;
          state.myBetsTotalPages = action?.payload?.totalPages;
          break;
        }
        default: {
          state.bets = action.payload?.data || initialState.bets;
          break;
        }
      }
    },
    getAllCasinoBetsFailure: (state) => ({
      ...state,
      loading: false,
      error: true,
    }),
    getRecentCasinoWinsStart: (state) => {
      state.recentCasinoWinsLoading = true;
    },
    getRecentCasinoWinsSuccess: (state, action) => {
      state.recentCasinoWinsLoading = false;
      state.success = true;
      state.recentCasinoWins = action.payload?.data || [];
    },
    getRecentCasinoWinsFailure: (state) => ({
      ...state,
      recentCasinoWinsLoading: false,
      error: true,
    }),
    addNewBetByWS: (state, action) => {
      state.highrollerBetsValuesChanged = false;
      state.luckyBetsValuesChanged = false;
      state.myBetsValuesChanged = false;
      state.newMsgByWS = action.payload;
      // state.bets = [action.payload, ...state.bets.slice(0, 9)];
      // state.bets = [action.payload, ...state.bets];
      switch (action?.payload?.betInfo[0]?.actionType) {
        // case 'bet': {
        //   // if (
        //   //   action?.payload?.amount > (state?.minAmountLimit?.highroller || initialState?.minAmountLimit?.highroller)
        //   // ) {
        //   // state.highrollerBetsValuesChanged = true;
        //   state.bets = [action?.payload, ...state.bets.slice(0, 9)];
        //   // }
        //   break;
        // }
        case 'highroller': {
          state.highrollerBetsValuesChanged = true;
          state.highrollerBets = [action?.payload, ...state.highrollerBets.slice(0, 9)];
          break;
        }
        case 'win': {
          // if (
          //   action?.payload?.amount > (state?.minAmountLimit?.highroller || initialState?.minAmountLimit?.highroller)
          // ) {
          state.luckyBetsValuesChanged = true;
          state.bets = [action?.payload, ...state.bets.slice(0, 9)];
          if (Number(action?.payload?.betInfo[1]?.amount) >= 100) {
            state.highrollerBets = [action?.payload, ...state.highrollerBets.slice(0, 9)];
          }
          break;
        }
        default: {
          break;
        }
      }
    },
    addNewWSBetInMyBets: (state, action) => ({
      ...state,
      myBetsValuesChanged: true,
      myBets: [action.payload, ...state.myBets.slice(0, 9)],
    }),
    startLiveBetsPoll: () => {},
  },
});

export const {
  getAllCasinoBetsStart,
  getAllCasinoBetsSuccess,
  getAllCasinoBetsFailure,
  addNewBetByWS,
  addNewWSBetInMyBets,
  startLiveBetsPoll,
  getRecentCasinoWinsStart,
  getRecentCasinoWinsSuccess,
  getRecentCasinoWinsFailure,
} = casinoBets.actions;

export default casinoBets.reducer;
