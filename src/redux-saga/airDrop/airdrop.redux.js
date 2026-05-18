import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userListLoading: false,
  userListingsuccess: false,
  userListingFailure: false,
  topUsers: [],
  userInfo: null,
  userInfoFetchLoading: false,
  userInfoFetchFailure: false,
  userInfoFetchsuccess: false,
  howToEarnDetails: null,
  howToEarnDetailsLoading: false,
  howToEarnDetailsSuccess: false,
};

const airDropSlice = createSlice({
  name: 'airDrop',
  initialState,
  reducers: {
    getTopUserList: (state) => {
      state.userListLoading = true;
    },
    getTopUserListSuccess: (state, action) => {
      state.userListLoading = false;
      state.userListingsuccess = true;
      state.topUsers = action.payload;
    },
    getTopUserListFailure: (state) => {
      state.userListLoading = false;
      state.userListingFailure = true;
    },
    getUsersTierInfo: (state) => {
      state.userInfoLoading = true;
    },
    getUsersTierInfoSuccess: (state, action) => {
      state.userInfoFetchLoading = false;
      state.userInfoFetchsuccess = true;
      state.userInfo = action.payload;
    },
    getUsersTierInfoFailure: (state) => {
      state.userInfoFetchLoading = false;
      state.userInfoFetchFailure = true;
    },
    getHowToEarnInfo: (state) => {
      state.howToEarnDetailsLoading = false;
      state.howToEarnDetailsSuccess = false;
    },
    getHowToEarnInfoSuccess: (state, action) => {
      state.howToEarnDetails = action?.payload;
      state.howToEarnDetailsLoading = false;
      state.howToEarnDetailsSuccess = false;
    },
    getHowToEarnInfoFailure: (state) => {
      state.howToEarnDetails = null;
      state.howToEarnDetailsLoading = false;
      state.howToEarnDetailsSuccess = false;
    },
  },
});

export const {
  getTopUserList,
  getTopUserListSuccess,
  getTopUserListFailure,
  getUsersTierInfo,
  getUsersTierInfoSuccess,
  getUsersTierInfoFailure,
  getHowToEarnInfo,
  getHowToEarnInfoSuccess,
  getHowToEarnInfoFailure,
} = airDropSlice.actions;

export default airDropSlice.reducer;
