import { createSlice } from "@reduxjs/toolkit";

import {
  compareInString,
  isBetEqualToOutcome
} from "../../../SportsBookNode/utils/common/functions";

const initialState = {
  loading: "false",
  betsDetails: [],
  stake: 0,
  possibleWinAmount: 0.0
};

const betslipSponsoredSlice = createSlice({
  initialState,
  name: "betslipSponsored",
  reducers: {
    addSponsoredBets: (state, action) => {
      state.betsDetails = [action.payload];
    },
    removeSponsoredBet: (state, action) => {
      state.betsDetails = state.betsDetails.filter(
        (bet) =>
          !(
            compareInString(bet.matchMarketId, action.payload?.matchMarketId) &&
            isBetEqualToOutcome(bet, action?.payload?.outcome)
          )
      );
      state.totalOdds = state.betsDetails
        ?.reduce((prev, curr) => prev * curr.odds, 1)
        .toFixed(2);
      state.possibleWinAmount = (state.totalOdds * state.stake).toFixed(2);

      if (state.betsDetails.length === 0) {
        state.stake = 0.0;
      }
    },
    updateSponsoredBetsWithSocketData: (state, action) => {
      state.betsDetails = state.betsDetails.map((bet) => {
        if (bet && bet?.messageNumber) bet.messageNumber = -1;
        if (
          bet &&
          action?.payload &&
          action?.payload?.matchMarkets &&
          action?.payload?.matchMarkets?.length &&
          parseInt(bet?.messageNumber) <=
            parseInt(action?.payload?.messageNumber)
        ) {
          const filteredMarketdata = action?.payload?.matchMarkets?.filter(
            ({ matchMarketId }) =>
              compareInString(bet.matchMarketId, matchMarketId) &&
              compareInString(action?.payload?.matchId, bet.matchId)
          );
          if (filteredMarketdata && filteredMarketdata?.length) {
            const filteredBet = filteredMarketdata[0]?.outcomes?.filter(
              (outcome) => isBetEqualToOutcome(bet, outcome)
            );
            const isFilterBetExist = filteredBet && filteredBet?.length;
            return {
              ...bet,

              odds: isFilterBetExist ? filteredBet[0]?.odd : bet.odds,

              betStatus: action?.payload?.betStatus
                ? action?.payload?.betStatus
                : bet?.betStatus,

              isSettled: filteredMarketdata[0]?.isSettled,
              active: filteredBet[0]?.active,
              messageNumber: action?.payload?.messageNumber
            };
          }
          return bet;
        }
        return bet;
      });

      state.totalOdds = state.bets
        ?.reduce((prev, curr) => prev * curr.odds, 1)
        .toFixed(2);
      state.possibleWinAmount = (state.totalOdds * state.stake).toFixed(2);
    },
    updateSponsoredStake: (state, action) => {
      state.stake = action.payload;
    },
    ClearSponsoredAllBet: (state) => {
      state.loading = false;
      state.success = false;
      state.error = false;
      state.betsDetails = [];
      state.stake = 0;
    }
  }
});

export const {
  addSponsoredBets,
  updateSponsoredStake,
  ClearSponsoredAllBet,
  removeSponsoredBet,
  updateSponsoredBetsWithSocketData
} = betslipSponsoredSlice.actions;

export default betslipSponsoredSlice.reducer;
