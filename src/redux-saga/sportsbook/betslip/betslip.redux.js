import {
  createSlice,
  // current
} from '@reduxjs/toolkit';
import Decimal from 'decimal.js-light';
import { ODDS_FORMAT } from '@utils/constants';
import {
  getPossibleWinTotalOddsBetamount,
  validateLimits,
  updateBetslipDataWithCurrency,
  hasSameMatchBets,
} from '../../../helpers/sportsbook-redux-saga-helper';
import isBetEqual from '../../../helpers/isBetEqual';
import { fetchUserSuccess } from '../../profile/profile.redux';

const initialState = {
  loading: false,
  success: false,
  error: false,
  bets: [],
  recentBets: [],
  stake: 0,
  comboStake: 0,
  stakeError: '',
  totalOdds: 0,
  totalWageredAmount: 0,
  potentialWin: 0,
  isCombo: false,
  // betsPresent: false,
  betPlaced: false,
  betPlacedSuccess: false,
  openBetslip: false,
  limits: {
    maxBet: 2000,
    minBet: 0,
    maxWin: 100000,
    minOdd: 0,
    maxOdd: 100,
  },
  quickBet: false,
  quickBetAmount: '10',
  applyBet: false,
  applyBetAmount: 10,
  quickBetLoading: {},
  oddFormat: ODDS_FORMAT.EU,
  oddsChangeSetting: 'none',
  betslipSettingLoading: false,
  tabValue: 0,
  currentBetInfo: [],
  currentBetInfoLoading: false,
  reuseClicked: false,
  hasSameMatchBetsError: false,
};

// Mapping between frontend radio values and API values
export const ODDS_CHANGE_MAP = {
  toApi: {
    accept_all: 'any',
    accept_higher: 'higher',
    none: 'none',
    reject_all: 'none',
  },
  toFrontend: {
    any: 'accept_all',
    higher: 'accept_higher',
    none: 'none',
  },
};

const betslipSlice = createSlice({
  name: 'betslip',
  initialState,
  reducers: {
    addOddToBetslip: (state, action) => {
      state.betPlaced = false;
      const bet = action.payload.betDetails;
      // const tempBets = current(state).bets;
      const minBet = Number(state?.limits?.minBet || 0);
      // state.bets = tempBets.filter(
      //   (item) => !(item?.matchMarketId === bet.matchMarketId) && item.matchId !== bet.matchId
      // );
      const { winAmount, betAmount, totalOdds } = getPossibleWinTotalOddsBetamount(
        [{ ...bet, stake: minBet.toFixed(1), error: '' }, ...state.bets],
        state.isCombo,
        state.comboStake
      );
      state.potentialWin = winAmount;
      state.totalWageredAmount = betAmount;
      state.totalOdds = totalOdds;
      const error = validateLimits(
        {
          betStake: minBet.toFixed(1),
          oddValue: bet?.odds,
          winAmount: new Decimal(minBet).times(Number(bet?.odds)).toFixed(9),
        },
        state.limits,
        state.oddFormat
      );
      state.bets.push({ ...bet, stake: minBet > 0 ? minBet.toFixed(1) : '', error });
      if (state.isCombo) {
        state.hasSameMatchBetsError = hasSameMatchBets(state.bets);
      }
      if (state.tabValue === 2) {
        if (state.isCombo) {
          state.tabValue = 1;
        } else {
          state.tabValue = 0;
        }
      }
      if (state.bets.length === 2) {
        state.tabValue = 1;
        state.isCombo = true;
        state.hasSameMatchBetsError = hasSameMatchBets(state.bets);
      }
      // commented for not opening betslip on click on outcomes
      if (!action?.payload?.isMobile) {
        state.openBetslip = !!state.bets.length;
      }
    },
    removeOddfromBetslip: (state, action) => {
      // If payload indicates recent bet, remove from recentBets
      if (action.payload?.isRecent) {
        if (action.payload.index || action.payload.index === 0) {
          state.recentBets.splice(action.payload.index, 1);
        } else {
          const recentIndex = state.recentBets.findIndex((item) => isBetEqual(item, action.payload.betDetails));
          if (recentIndex !== -1) {
            state.recentBets.splice(recentIndex, 1);
          }
        }
      } else {
        if (action.payload.index || action.payload.index === 0) {
          state.bets.splice(action.payload.index, 1);
        }
        const betIndex = state.bets.findIndex((item) => isBetEqual(item, action.payload.betDetails));
        if (betIndex !== -1) {
          state.bets.splice(betIndex, 1);
        }

        // commented for not opening betslip on click on outcomes
        if (!action?.payload?.isMobile) {
          state.openBetslip = !!state.bets.length;
        }
      }
      const { winAmount, betAmount, totalOdds } = getPossibleWinTotalOddsBetamount(
        state.bets,
        state.isCombo,
        state.comboStake
      );
      if (state.tabValue === 2) {
        if (state.isCombo) {
          state.tabValue = 1;
        } else {
          state.tabValue = 0;
        }
      }
      if (state.isCombo) {
        state.hasSameMatchBetsError = hasSameMatchBets(state.bets);
      }
      state.potentialWin = winAmount;
      state.totalWageredAmount = betAmount;
      state.totalOdds = totalOdds;
    },
    clearOdds: (state) => {
      state.bets = initialState.bets;
      state.potentialWin = initialState.potentialWin;
      state.totalOdds = initialState.totalOdds;
      state.comboStake = Number(state?.limits?.minBet || 0).toFixed(9);
      state.totalWageredAmount = Number(state?.limits?.minBet || 0).toFixed(9);
      state.error = initialState.error;
      state.success = initialState.success;
      state.hasSameMatchBetsError = false;
    },
    clearRecentBets: (state) => {
      state.recentBets = [];
    },
    updateRecentBetsFromMts: (state, action) => {
      const { oddsChanged, updatedSelections, newMultiPrice } = action.payload || {};
      if (!oddsChanged || !Array.isArray(updatedSelections) || updatedSelections.length === 0) return;

      let hasUpdatedOdds = false;
      state.recentBets = state.recentBets.map((bet) => {
        const matchedSelection = updatedSelections.find(
          (selection) =>
            String(selection?.providerOutcomeId) === String(bet?.providerOutcomeId) ||
            String(selection?.providerOutcomeId) === String(bet?.outcomeId) ||
            String(selection?.betId) === String(bet?.betId)
        );

        if (!matchedSelection) return bet;

        const nextOdds = Number(matchedSelection?.newOdds);
        if (!Number.isFinite(nextOdds)) return bet;

        hasUpdatedOdds = true;
        return { ...bet, odds: nextOdds };
      });

      // Fallback for cases where MTS returns only aggregate multi price.
      if (!hasUpdatedOdds && state.recentBets.length === 1) {
        const nextOdds = Number(newMultiPrice);
        if (Number.isFinite(nextOdds)) {
          state.recentBets[0] = { ...state.recentBets[0], odds: nextOdds };
        }
      }
    },
    setReuseClicked: (state, action) => {
      state.reuseClicked = !!action.payload;
    },
    addStakeInBet: (state, action) => {
      state.bets[action.payload.index].stake = action.payload?.stake;
      // state.bets[ action.payload.index ].error = validateBetAmountStake(action.payload?.stake);
      const { winAmount, betAmount, totalOdds } = getPossibleWinTotalOddsBetamount(
        state.bets,
        state.isCombo,
        state.comboStake
      );
      state.potentialWin = winAmount;
      state.totalWageredAmount = betAmount;
      state.totalOdds = totalOdds;
      state.bets[action.payload.index].error = validateLimits(
        {
          betStake: action.payload?.stake,
          oddValue: state.bets[action.payload.index]?.odds,
          winAmount: new Decimal(Number(state.bets[action.payload.index]?.odds)).times(Number(action.payload?.stake)),
        },
        state.limits,
        state.oddFormat
      );
    },
    placeBetStart: (state) => {
      state.loading = true;
    },
    placeBetSuccess: (state, action) => {
      const currencyCode = action.payload?.currencyCode || '';
      state.recentBets = state.bets.map((bet) => ({ ...bet, currencyCode }));
      state.bets = initialState.bets;
      state.totalOdds = initialState.totalOdds;
      state.potentialWin = initialState.potentialWin;
      state.error = initialState.error;
      state.stake = initialState.stake;
      state.loading = false;
      state.betPlacedSuccess = true;
      state.betPlaced = true;
      state.comboStake = Number(state?.limits?.minBet || 0).toFixed(9);
      state.totalWageredAmount = Number(state?.limits?.minBet || 0).toFixed(9);
      state.hasSameMatchBetsError = false;
    },
    placeBetFailure: (state) => {
      state.loading = false;
    },
    setBetType: (state, action) => {
      state.isCombo = action.payload?.isCombo;
      if (state.isCombo) {
        state.hasSameMatchBetsError = hasSameMatchBets(state.bets);
      } else {
        state.hasSameMatchBetsError = false;
      }
      const { winAmount, betAmount, totalOdds } = getPossibleWinTotalOddsBetamount(
        state.bets,
        state.isCombo,
        state.comboStake
      );
      state.potentialWin = winAmount;
      state.totalWageredAmount = betAmount;
      state.totalOdds = totalOdds;
      state.stakeError = validateLimits(
        {
          betStake: state.comboStake,
          oddValue: null,
          winAmount: state.potentialWin,
        },
        state.limits,
        state.oddFormat
      );
      state.bets.forEach((bet) => {
        const validationError = validateLimits(
          {
            betStake: null,
            oddValue: bet?.odds,
            winAmount: null,
          },
          state.limits,
          state.oddFormat
        );
        if (validationError) {
          state.stakeError = validationError;
        }
      });
    },
    setComboStake: (state, action) => {
      state.comboStake = action.payload?.stake;
      // state.stakeError = validateBetAmountStake(action.payload?.stake);
      const { winAmount, betAmount, totalOdds } = getPossibleWinTotalOddsBetamount(
        state.bets,
        state.isCombo,
        state.comboStake
      );
      state.potentialWin = winAmount;
      state.totalWageredAmount = betAmount || 0;
      state.totalOdds = totalOdds;
      state.stakeError = validateLimits(
        {
          betStake: action.payload?.stake,
          oddValue: null,
          winAmount: state.potentialWin,
        },
        state.limits,
        state.oddFormat
      );
      state.bets.forEach((bet) => {
        const validationError = validateLimits(
          {
            betStake: null,
            oddValue: bet?.odds,
            winAmount: null,
          },
          state.limits,
          state.oddFormat
        );
        if (validationError) {
          state.stakeError = validationError;
        }
      });
    },
    setBetPlaced: (state, action) => {
      state.betPlaced = action.payload;
    },
    setOpenBetSlip: (state, action) => {
      state.openBetslip = action.payload;
    },
    setLimits: (state, action) => {
      state.limits = action.payload?.limits;
      state.comboStake = (Number(state.comboStake) || Number(state?.limits?.minBet || 0)).toFixed(9);
      state.totalWageredAmount = (Number(state.comboStake) || Number(state?.limits?.minBet || 0)).toFixed(9);
      state.stakeError = validateLimits(
        {
          betStake: state.comboStake,
          oddValue: null,
          winAmount: state.potentialWin,
        },
        state.limits,
        state.oddFormat
      );
      state.bets = state.bets.map((bet) => {
        const error = validateLimits(
          {
            betStake: bet.stake,
            oddValue: bet?.odds,
            winAmount: new Decimal(Number(bet?.odds)).times(Number(bet.stake)),
          },
          state.limits,
          state.oddFormat
        );
        let stakeError = '';
        stakeError = validateLimits(
          {
            betStake: null,
            oddValue: bet?.odds,
            winAmount: null,
          },
          state.limits,
          state.oddFormat
        );
        if (stakeError) {
          state.stakeError = stakeError;
        }
        return { ...bet, error };
      });
    },
    updateBets: (state, action) => {
      // try {
      //   const { bets, betUpdated } = updateBetslipOdds(state.bets, action.payload.data);
      //   if (betUpdated) {
      //     state.bets = bets;
      //   }
      // } catch (error) {
      //   console.log(error, 'error');
      // }
      const newOutcome = action.payload?.data || null;
      const matchId = action.payload?.matchId || null;
      for (let betIndex = 0; betIndex < state.bets.length; betIndex += 1) {
        const bet = { ...state.bets[betIndex] };

        if (matchId === bet?.matchId) {
          bet.betStatus = action.payload?.betStatus;
          bet.marketStatus = action.payload?.marketStatus;
          state.bets[betIndex] = bet;
          break;
        }
        if (
          newOutcome &&
          newOutcome.matchId === bet.matchId &&
          // eslint-disable-next-line eqeqeq
          newOutcome.matchMarketId == bet.matchMarketId &&
          // eslint-disable-next-line eqeqeq
          newOutcome.marketId == bet.marketId &&
          Number(newOutcome.outcomeId) === Number(bet.outcomeId)
          // newOutcome.providerOutcomeId === bet.providerOutcomeId &&
          // newOutcome.specialBetValue === bet.specialBetValue
        ) {
          bet.odds = newOutcome?.odd;
          bet.status = newOutcome?.active;
          bet.betStatus = newOutcome?.betStatus;
          bet.marketStatus = newOutcome?.marketStatus;
          state.bets[betIndex] = bet;
          const { winAmount, betAmount, totalOdds } = getPossibleWinTotalOddsBetamount(
            state.bets,
            state.isCombo,
            state.comboStake
          );
          state.potentialWin = winAmount;
          state.totalWageredAmount = betAmount;
          state.totalOdds = totalOdds;
          break;
        }
      }
    },
    setQuickBet: (state, action) => {
      state.quickBet = action.payload;
      state.bets = initialState.bets;
      state.potentialWin = initialState.potentialWin;
      state.totalOdds = initialState.totalOdds;
      state.totalWageredAmount = initialState.totalWageredAmount;
      state.comboStake = initialState.comboStake;
      state.error = initialState.error;
      state.success = initialState.success;
    },
    setQuickBetAmount: (state, action) => {
      if (state.quickBetAmount !== action.payload?.amount) {
        state.quickBetAmount = action.payload?.amount;
        state.applyBet = true;
      }
    },
    setOddsChangeSetting: (state, action) => {
      state.oddsChangeSetting = action.payload;
    },
    setApplyBet: (state, action) => {
      state.applyBetAmount = action.payload;
      state.applyBet = initialState.applyBet;
    },
    placeQuickBetStart: (state, action) => {
      const bet = action.payload.bet;
      state.quickBetLoading = {
        ...state.quickBetLoading,
        [`${bet.sportId}^${bet.matchId}^${bet.matchMarketId}^${bet.outcomeId}`]: {
          loading: true,
          error: false,
        },
      };
    },
    placeQuickBetSuccess: (state, action) => {
      const bet = action.payload.bet;
      delete state.quickBetLoading[`${bet.sportId}^${bet.matchId}^${bet.matchMarketId}^${bet.outcomeId}`];
    },
    placeQuickBetFailure: (state, action) => {
      const bet = action.payload?.bet;
      state.quickBetLoading = {
        ...state.quickBetLoading,
        [`${bet.sportId}^${bet.matchId}^${bet.matchMarketId}^${bet.outcomeId}`]: {
          loading: false,
          error: true,
        },
      };
    },
    removeQuickBetLoadingState: (state, action) => {
      delete state.quickBetLoading[action.payload?.loadingKey];
    },
    updateCurrencyAmount: (state, action) => {
      const { displayInFiat, activeWallet, activeFiatWallet } = action.payload;
      const { totalWageredAmount, potentialWin, comboStake, bets } = updateBetslipDataWithCurrency({
        activeWallet,
        activeFiatWallet,
        displayInFiat,
        totalWageredAmountState: state.totalWageredAmount,
        potentialWinState: state.potentialWin,
        comboStakeState: state.comboStake,
        betsState: state.bets,
        limitsState: state.limits,
      });
      state.totalWageredAmount = totalWageredAmount;
      state.potentialWin = potentialWin;
      state.comboStake = comboStake;
      state.bets = bets;
    },
    setBetslipOddFormat: (state, action) => {
      state.oddFormat = action.payload.oddFormat;
    },
    disableBets: (state) => {
      state.bets = state.bets.map((bet) => ({ ...bet, status: false }));
    },
    setTabValue: (state, action) => {
      state.tabValue = action.payload;
    },
    getBetInfoStart: (state) => {
      state.currentBetInfoLoading = true;
      state.currentBetInfo = [];
    },
    getBetInfoSuccess: (state, action) => {
      state.currentBetInfoLoading = false;
      state.currentBetInfo = action.payload?.betInfo || [];
    },
    getBetInfoFailure: (state) => {
      state.currentBetInfoLoading = false;
      state.currentBetInfo = [];
    },
    clearBetPlacedSuccess: (state, action) => {
      state.betPlacedSuccess = action.payload;
    },
    fetchBetslipSettingStart: (state) => {
      state.betslipSettingLoading = true;
    },
    fetchBetslipSettingSuccess: (state, action) => {
      state.betslipSettingLoading = false;
      const apiValue = action.payload?.acceptOddsChange;
      const mappedValue = ODDS_CHANGE_MAP.toFrontend[apiValue] || apiValue;
      state.oddsChangeSetting =
        mappedValue === 'reject_all'
          ? 'none'
          : Object.prototype.hasOwnProperty.call(ODDS_CHANGE_MAP.toApi, mappedValue)
            ? mappedValue
            : 'none';
    },
    fetchBetslipSettingFailure: (state) => {
      state.betslipSettingLoading = false;
    },
    updateBetslipSettingStart: (state) => {
      state.betslipSettingLoading = true;
    },
    updateBetslipSettingSuccess: (state, action) => {
      state.betslipSettingLoading = false;
      state.oddsChangeSetting = action.payload;
    },
    updateBetslipSettingFailure: (state) => {
      state.betslipSettingLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUserSuccess, (state, action) => {
      // When user data is loaded, apply the user's maximum bet limit if it exists
      const maximumBetLimit = action.payload?.maximumBetLimit;
      if (maximumBetLimit) {
        state.limits.maxBet = maximumBetLimit;
      }
    });
  },
});

export const {
  addOddToBetslip,
  removeOddfromBetslip,
  clearOdds,
  addStakeInBet,
  placeBetStart,
  placeBetSuccess,
  placeBetFailure,
  setBetType,
  setComboStake,
  setBetPlaced,
  setOpenBetSlip,
  setLimits,
  updateBets,
  setQuickBet,
  setQuickBetAmount,
  setOddsChangeSetting,
  setApplyBet,
  placeQuickBetStart,
  placeQuickBetSuccess,
  placeQuickBetFailure,
  removeQuickBetLoadingState,
  updateCurrencyAmount,
  setBetslipOddFormat,
  disableBets,
  setTabValue,
  getBetInfoStart,
  getBetInfoSuccess,
  getBetInfoFailure,
  clearBetPlacedSuccess,
  clearRecentBets,
  updateRecentBetsFromMts,
  setReuseClicked,
  fetchBetslipSettingStart,
  fetchBetslipSettingSuccess,
  fetchBetslipSettingFailure,
  updateBetslipSettingStart,
  updateBetslipSettingSuccess,
  updateBetslipSettingFailure,
} = betslipSlice.actions;

export default betslipSlice.reducer;
