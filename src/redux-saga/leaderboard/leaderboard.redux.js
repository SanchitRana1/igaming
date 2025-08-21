import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // allVipRanksLoading: false,
  // allVipRanks: null,
  // vipUserLoading: false,
  // vipUser: null,
  // allVipSubcategoriesLoading: false,
  // allVipSubcategories: null,
  leaderboardDataLoading: false,
  leaderboardData: null,
};

const leaderboardSlice = createSlice({
  name: 'leaderboard',
  initialState,
  reducers: {
    // Get all VIP user info
    fetchLeaderboardDataStart: (state) => {
      state.leaderboardDataLoading = true;
      state.leaderboardData = null;
    },
    fetchLeaderboardDataSuccess: (state, action) => {
      state.leaderboardDataLoading = false;
      state.leaderboardData = action.payload;
    },
    fetchLeaderboardDataFail: (state) => {
      state.leaderboardDataLoading = false;
      state.leaderboardData = null;
    },
  },
});
export const { fetchLeaderboardDataStart, fetchLeaderboardDataSuccess, fetchLeaderboardDataFail } =
  leaderboardSlice.actions;

export default leaderboardSlice.reducer;
