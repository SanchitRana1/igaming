import { createSlice } from "@reduxjs/toolkit";

import {
  compareInString,
  getName,
  getUpdatedData
} from "../../../SportsBookNode/utils/common/functions";
import { statusCode } from "../../../SportsBookNode/utils/common/constants";

const initialState = {
  error: false,
  prelivematches: {
    currentPage: "1",
    matches: [],
    hasNext: false,
    totalPage: 0,
    loading: false,
    success: false,
    isEmpty: false
  },
  livematches: {
    currentPage: "1",
    matches: [],
    hasNext: false,
    totalPage: 0,
    loading: false,
    success: false,
    isEmpty: false
  },
  currentFavMatchId: "",
  toggle:true
};

const MatchesSlice = createSlice({
  name: "Matches",
  initialState,
  reducers: {
    getPreMatchesStart: (state, action) => {
      state.prelivematches.loading = !action?.payload?.loadingFalse;
      state.prelivematches.error = false;
    },
    getLiveMatchesStart: (state, action) => {
      state.livematches.loading = !action?.payload?.loadingFalse;
      state.livematches.error = false;
      state.livematches.success = false;
    },

    getMatchesSuccess: (state, action) => {
      const currentPage = parseInt(action?.payload?.data?.currentPage);
      const totalPage = parseInt(action?.payload?.data?.totalPage);

      if (action?.payload?.isLive) {
        state.livematches = {
          currentPage,
          hasNext: currentPage < totalPage,
          totalPage,
          loading: false,
          success: true,
          matches: action?.payload?.data?.matchList,
          isEmpty: !action?.payload?.data?.matchList?.length
        };
      } else {
        state.prelivematches = {
          currentPage,
          hasNext: currentPage < totalPage,
          totalPage,
          loading: false,
          success: true,
          matches: action?.payload?.data?.matchList,
          isEmpty: !action?.payload?.data?.matchList?.length
        };
      }
    },
    getMatchesFailure: (state) => {
      state.prelivematches.loading = false;
      state.prelivematches.error = true;
      state.livematches.loading = false;
      state.livematches.error = true;
      state.prelivematches.isEmpty = false;
      state.livematches.isEmpty = false;
    },
    updateMatchWithSocketData: (state, action) => {
      let match = [];

      if (action?.payload?.data?.isLive) {
        match = state?.livematches;
      } else {
        match = state?.prelivematches;
      }
      if (action?.payload?.data?.statusCode === statusCode.ended) {
        match.matches = match.matches.filter((match) => !compareInString(
            match?.matchId,
            action?.payload?.data?.matchId
          ));
      } else {
        const filteredMatch = match.matches.filter((match) => compareInString(
            match?.matchId,
            action?.payload?.data?.matchId
          ));
        const matchObj = filteredMatch?.[0];
        if (matchObj && !matchObj?.messageNumber) {
          matchObj.messageNumber = -1;
        }
        if (
          matchObj &&
          filteredMatch &&
          filteredMatch?.length &&
          action?.payload &&
          action?.payload?.data &&
          parseInt(matchObj?.messageNumber) <=
            parseInt(action?.payload?.data?.messageNumber)
        ) {
          if (matchObj.matchMarkets?.length) {
            matchObj.matchMarkets = getUpdatedData(
              matchObj.matchMarkets,
              action?.payload?.data?.matchMarkets
            );
          }

          matchObj.betStatus = action?.payload?.data?.betStatus;
          matchObj.status = action?.payload?.data?.status;
          matchObj.matchTime = action?.payload?.data?.matchTime
            ? action?.payload?.data?.matchTime
            : matchObj.matchTime;
          matchObj.score = action?.payload?.data?.score;
          matchObj.messageNumber = action?.payload?.data?.messageNumber;
          if (!matchObj?.matchScoreResult?.length) {
            matchObj.matchScoreResult = [];
          }

          action?.payload?.data?.matchScoreResult?.forEach((newScore) => {
            const updatedScoreIndex = matchObj.matchScoreResult?.findIndex(
              (oldScore) => (
                  getName(oldScore?.type, "en") ===
                  getName(newScore?.type, "en")
                )
            );

            if (updatedScoreIndex !== -1) {
              matchObj.matchScoreResult[updatedScoreIndex] = newScore;
            } else {
              matchObj.matchScoreResult.push(newScore);
            }
          });
        }
      }
    },
    resetLiveMatches: (state) => {
      state.livematches = {
        currentPage: "1",
        matches: [],
        hasNext: false,
        totalPage: 0
      };
    },
    resetPreLiveMatches: (state) => {
      state.prelivematches = {
        currentPage: "1",
        matches: [],
        hasNext: false,
        totalPage: 0
      };
    },
    getReconnectionStart: (state, action) => {
    },
    setMatchView:(state,action)=>{
      state.toggle = action.payload
    }
  }
});

export const {
  getPreMatchesStart,
  getLiveMatchesStart,
  getMatchesSuccess,
  getMatchesFailure,
  resetLiveMatches,
  resetPreLiveMatches,
  updateMatchWithSocketData,
  getReconnectionStart,
  setMatchView
} = MatchesSlice.actions;

export default MatchesSlice.reducer;
