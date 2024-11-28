import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userInfo: null,
  userInfoLoading: false,
  userInfoError: false,
  userInfoSuccess: false,
  timerDelay: null,
  userSetting: null,
  userSettingLOading: false,
  settinData: []
};

const userSlice = createSlice({
  name: "userInfo",
  initialState,
  reducers: {
    getUserInfoStart: () => ({
      ...initialState,
      userInfoLoading: true
    }),
    getUserInfoSuccess: (state, action) => ({
      ...initialState,
      userInfoLoading: false,
      userInfo: action && action.payload,
      userInfoSuccess: true,
      timerDelay: action && (action.payload.bettingDelay * 1000)
    }),
    getUserInfoFailure: () => ({
      ...initialState,
      userInfoError: true
    }),
    updateUserBalance: (state, action) => ({
      ...state,
      userInfo: { ...state.userInfo, Wallet: { ...state.userInfo.Wallet, amount: action.payload.balance } }
    }),
    getUserSettingStart: (state) => ({
      ...state,
      userSettingLOading: true
    }),
    getUserSettingSuccess: (state, action) => ({
      ...state,
      userSettingLOading: false,
      settinData: action.payload
    }),
    getUserSettingFailure: (state) => ({
      ...state,
      userSettingLOading: false
    })


    // updateUserBalance: (state, action) => {
    //   console.log(action)
    //   return {
    //   ...state,
    //   userInfo: {
    //     ...state.userInfo,
    //     Wallet: {
    //       ...state.userInfo.Wallet,
    //       amount: action?.payload?.balance?.balance || action?.payload?.balance?.payload?.balance,
    //       limit: action?.payload?.balance
    //     }}
    //   }}
  }
});

export const {
  getUserInfoStart,
  getUserInfoSuccess,
  getUserInfoFailure,
  updateUserBalance,
  getUserSettingStart,
  getUserSettingSuccess,
  getUserSettingFailure
} = userSlice.actions;

export default userSlice.reducer;
