import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userData: null,
  userLoader: false,

  changePasswordData: null,
  changePasswordLoader: false,

  isProfileUpdated: false,
  isUpdateProfileLoader: false,
  updateProfileLoader: {
    personalDetailsLoader: false,
    addressLoader: false,
    emailLoader: false,
    phoneNumberLoader: false,
  },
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

    updateProfileStart: (state, action) => ({
      ...state,
      isProfileUpdated: false,
      isUpdateProfileLoader: true,
      updateProfileLoader: {
        [action.payload]: true,
      },
    }),
    updateProfileSuccess: (state, action) => ({
      ...state,
      isProfileUpdated: true,
      isUpdateProfileLoader: false,
      updateProfileLoader: {
        [action.payload]: false,
      },
    }),
    updateProfileFailure: (state, action) => ({
      ...state,
      isProfileUpdated: false,
      isUpdateProfileLoader: false,
      updateProfileLoader: {
        [action.payload]: false,
      },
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
  updateProfileStart,
  updateProfileFailure,
  updateProfileSuccess,
} = profileSlice.actions;

export default profileSlice.reducer;
