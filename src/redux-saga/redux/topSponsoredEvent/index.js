import { createSlice } from "@reduxjs/toolkit";

import {
  compareInString,
  getName,
  getUpdatedData
} from "../../../SportsBookNode/utils/common/functions";
import { statusCode } from "../../../SportsBookNode/utils/common/constants";

const initialState = {
  loading: false,
  sponsoredEvents: {
    matchList: [],
    currentPage: 1,
    totalPage: 1,
     lobbyBannerList: {},
  bannerloading: false,
  loading: true,
  bannererror: null
  },
  clearSponserBets: false
};

const topSponsoredEventSlice = createSlice({
  name: "topSponsoredEvent",
  initialState,
  reducers: {
    getTopSponsoredEventStart: (state, action) => {
      state.loading = true;
    },
    getTopSponsoredEventSuccess: (state, action) => {
      state.loading = false;
      if (parseInt(action.payload?.currentPage) > 1) {
        state.sponsoredEvents?.matchList?.push(...action.payload.matchList);
      } else {
        state.sponsoredEvents = action?.payload;
      }
    },
    getTopSponsoredEventFailure: (state, action) => {
      state.loading = false;
    },
    updateSponseredMatchesWithSocketData: (state, action) => {
      if (action?.payload?.statusCode === statusCode.ended) {
        state.sponsoredEvents.matchList =
          state?.sponsoredEvents?.matchList?.filter((match) => !compareInString(match?.matchId, action?.payload?.matchId));
      } else {
        const filteredMatch = state?.sponsoredEvents?.matchList?.filter(
          (match) => compareInString(match?.matchId, action?.payload?.matchId)
        );
        const matchObj = filteredMatch[0];
        if (matchObj && !matchObj?.messageNumber) matchObj.messageNumber = -1;

        if (
          matchObj &&
          filteredMatch &&
          filteredMatch?.length &&
          action?.payload &&
          parseInt(matchObj?.messageNumber) <=
            parseInt(action?.payload?.messageNumber)
        ) {
          const matchObj = filteredMatch[0];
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
              return matchObj.matchScoreResult.push(newScore);
            }
          });
        }
      }
    },
    resetSponseredMatches: (state, action) => {
      state.sponsoredEvents = initialState.sponsoredEvents;
      state.loading = initialState.loading;
    },
    clearSponserBetOnMatchEnd: (state, action) => {
      state.clearSponserBets = action.payload;
    },
    getLobbyBannersStart: (state, action) => {
      state.bannererror = null;
      state.bannerloading = false;
      state.loading = true;
    },
      getLobbyBannersSuccess: (state, action) => {
      state.bannerloading = false;
      state.loading = false;
      state.success = true;
      state.lobbyBannerList = { ...state.lobbyBannerList, ...action.payload };
    },
    getLobbyBannersFailure: (state, action) => {
      state.bannererror = action.payload;
      state.bannerloading = false;
      state.loading = false;
      state.error = true;
    }
  }
});

export const {
  resetSponseredMatches,
  getTopSponsoredEventStart,
  getTopSponsoredEventSuccess,
  getTopSponsoredEventFailure,
  updateSponseredMatchesWithSocketData,
  clearSponserBetOnMatchEnd,
  getLobbyBannersStart,
  getLobbyBannersSuccess,
  getLobbyBannersFailure
} = topSponsoredEventSlice.actions;

export default topSponsoredEventSlice.reducer;
