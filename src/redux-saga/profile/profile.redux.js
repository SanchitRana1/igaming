import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userData: null,
  userLoader: false,

  changePasswordData: null,
  changePasswordLoader: false,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    fetchUserStart: (state) => ({ ...state, userLoader: true }),
    fetchUserSuccess: (state, action) => ({
      ...state,
      userLoader: false,
      userData: action?.payload,
    }),
    fetchUserFailure: (state, action) => ({
      ...state,
      userLoader: false,
      userData: action.payload,
    }),

    changePasswordStart: (state) => ({ ...state, changePasswordLoader: true }),
    changePasswordSuccess: (state, action) => ({
      ...state,
      changePasswordData: action.payload,
      changePasswordLoader: false,
    }),
    changePasswordFailure: (state, action) => ({
      ...state,
      changePasswordData: action.payload,
      changePasswordLoader: false,
    }),
  },
});

export const {
  fetchUserStart,
  fetchUserSuccess,
  fetchUserFailure,
  changePasswordStart,
  changePasswordSuccess,
  changePasswordFailure,
} = profileSlice.actions;

export default profileSlice.reducer;
