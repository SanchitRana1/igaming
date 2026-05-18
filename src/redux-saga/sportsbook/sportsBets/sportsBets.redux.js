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
};

const sportsBets = createSlice({
  name: 'sportsBets',
  initialState,
  reducers: {
    getAllSportsBetsStart: (state) => {
      state.loading = true;
      state.highrollerBetsValuesChanged = false;
      state.luckyBetsValuesChanged = false;
      state.myBetsValuesChanged = false;
    },
    getAllSportsBetsSuccess: (state, action) => {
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
          break;
        }
        default: {
          state.bets = action.payload?.data || initialState.bets;
          break;
        }
      }
    },
    getAllSportsBetsFailure: (state) => ({
      ...state,
      loading: false,
      error: true,
    }),
    removeNewBetBtWS: (state, action) => {
      const { betSlipId } = action.payload;
      state.bets = state.bets.filter((bet) => String(bet.betslipId) !== String(betSlipId));
    },

    // eslint-disable-next-line consistent-return
    addNewBetByWS: (state, action) => {
      const betItem = action.payload;
      // Filter out zero stake bets
      if (!betItem || betItem.stake === 0) {
        return state; // skip adding this
      }
      state.myBetsValuesChanged = false;
      state.newMsgByWS = betItem;
      // state.bets = [betItem, ...state.bets.slice(0, 9)];
      const betActionType = betItem?.type || 'bets'; // Default to 'bet' if actionType is not defined
      switch (betActionType) {
        case 'bets': {
          state.myBetsValuesChanged = true;
          state.bets = [betItem, ...state.bets.slice(0, 9)];
          break;
        }
        case 'highroller': {
          state.highrollerBetsValuesChanged = true;
          state.bets = [betItem, ...state.bets.slice(0, 9)];
          state.highrollerBets = [betItem, ...state.highrollerBets.slice(0, 9)];
          break;
        }
        case 'win': {
          state.luckyBetsValuesChanged = true;
          state.luckyBets = [betItem, ...state.luckyBets.slice(0, 9)];
          break;
        }
        default:
          break;
      }
    },
    addNewWSBetInMyBets: (state, action) => ({
      ...state,
      myBetsValuesChanged: true,
      myBets: [action.payload, ...state.myBets.slice(0, 9)],
    }),
    startLiveSportsBetsPoll: () => {},
  },
});

export const {
  getAllSportsBetsStart,
  getAllSportsBetsSuccess,
  getAllSportsBetsFailure,
  addNewBetByWS,
  removeNewBetBtWS,
  addNewWSBetInMyBets,
  startLiveSportsBetsPoll,
} = sportsBets.actions;

export default sportsBets.reducer;
