import { createSlice } from "@reduxjs/toolkit";

import {
  compareInString,
  getName,
  getUpdatedData
} from "../../../SportsBookNode/utils/common/functions";
import { statusCode } from "../../../SportsBookNode/utils/common/constants";

const initialState = {
  error: false,
  currentPage: "1",
  matches: [],
  hasNext: false,
  totalPage: 0,
  loading: true,
  success: false,
  currentFavMatchId: "",
  isEmpty: false
};

const TopMatchesSlice = createSlice({
  name: "topMatches",
  initialState,
  reducers: {
    getTopMatchesStart: (state, action) => {
      state.loading = !action?.payload?.loadingFalse;
      state.error = false;
      state.success = false;

    },
    getTopMatchesSuccess: (state, action) => {
      const currentPage = parseInt(action?.payload?.data?.currentPage);
      const totalPage = parseInt(action?.payload?.data?.totalPage);

      state.currentPage = currentPage;
      state.hasNext = currentPage < totalPage;
      state.totalPage = totalPage;
      state.loading = false;
      state.success = true;
      state.isEmpty = !action?.payload?.data?.matchList?.length;
      state.matches = action?.payload?.data?.matchList;
    },
    getTopMatchesFailure: (state) => {
      state.loading = false;
      state.error = true;
      state.loading = false;
      state.error = true;
      state.isEmpty = false;
    },

    resetTopMatches: (state) => {
      state.currentPage = "1";
      state.matches = [];
      state.hasNext = false;
      state.totalPage = 0;
      state.isEmpty = false;
    },
    updateTopMatchesWithSocketData: (state, action) => {
      if (action?.payload?.statusCode === statusCode.ended) {
        state.matches = state.matches.filter((match) => !compareInString(match?.matchId, action?.payload?.matchId));
      } else {
        const filteredMatch = state.matches.filter((match) => compareInString(match?.matchId, action?.payload?.matchId));
        const matchObj = filteredMatch[0];
        if (matchObj && !matchObj?.messageNumber) {
          matchObj.messageNumber = -1;
        }
        if (
          matchObj &&
          filteredMatch &&
          filteredMatch?.length &&
          action?.payload &&
          parseInt(matchObj?.messageNumber) <=
            parseInt(action?.payload?.messageNumber)
        ) {
          if (matchObj.matchMarkets?.length) {
            matchObj.matchMarkets = getUpdatedData(
              matchObj.matchMarkets,
              action?.payload?.matchMarkets
            );
          }
          matchObj.betStatus = action?.payload?.betStatus;
          matchObj.status = action?.payload?.status;
          matchObj.matchTime = action?.payload?.matchTime
            ? action?.payload?.matchTime
            : matchObj.matchTime;
          matchObj.score = action?.payload?.score;
          matchObj.messageNumber = action?.payload?.messageNumber;
          action?.payload?.matchScoreResult?.forEach((newScore) => {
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
    }
  }
});

export const {
  getTopMatchesStart,
  getTopMatchesSuccess,
  getTopMatchesFailure,
  resetTopMatches,
  updateTopMatchesWithSocketData
} = TopMatchesSlice.actions;

export default TopMatchesSlice.reducer;
