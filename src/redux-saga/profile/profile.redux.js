import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userData: null,
  userLoader: false,
  selectedCurrency: 'ETH',
  changePasswordData: null,
  changePasswordLoader: false,

  isProfileUpdated: false,
  isUpdateProfileLoader: false,
  updateProfileLoader: {
    personalDetailsLoader: false,
    addressLoader: false,
    emailLoader: false,
    phoneNumberLoader: false,
    currencyCodeLoader: false,
  },

  countryData: null,
  countryLoader: false,

  profilePicData: null,
  profilePicLoader: false,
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
    updateUserBalance: (state, action) => ({
      ...state,
      userData: { ...state.userData, Wallet: { ...state.userData.Wallet, amount: action.payload.balance } },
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
        ...state.updateProfileLoader,
        [action.payload.type]: true,
      },
    }),
    updateProfileSuccess: (state, action) => ({
      ...state,
      isProfileUpdated: true,
      isUpdateProfileLoader: false,
      updateProfileLoader: {
        ...state.updateProfileLoader,
        [action.payload.type]: false,
      },
      userData: { ...state.userData, ...action.payload.result },
    }),
    updateProfileFailure: (state, action) => ({
      ...state,
      isProfileUpdated: false,
      isUpdateProfileLoader: false,
      updateProfileLoader: {
        ...state.updateProfileLoader,
        [action.payload.type]: false,
      },
    }),

    fetchCountryStart: (state) => ({ ...state, countryLoader: true }),
    fetchCountrySuccess: (state, action) => ({
      ...state,
      countryData: action.payload,
      countryLoader: false,
    }),

    fetchCoutryFailure: (state, action) => ({
      ...state,
      countryData: action.payload,
      countryLoader: false,
    }),

    uploadProfilePicStart: (state) => ({ ...state, profilePicLoader: true }),
    uploadProfilePicSuccess: (state, action) => ({
      ...state,
      userData: { ...state?.userData, profileImage: action?.payload?.profileImage },
      profilePicData: action.payload,
      profilePicLoader: false,
    }),
    uploadProfilePicFailure: (state, action) => ({
      ...state,

      profilePicData: action.payload,
      profilePicLoader: false,
    }),

    deleteProfilePicStart: (state) => ({ ...state, profilePicLoader: true }),
    deleteProfilePicSuccess: (state, action) => ({
      ...state,
      profilePicData: action.payload,
      profilePicLoader: false,
    }),
    deleteProfilePicFailure: (state, action) => ({
      ...state,

      profilePicData: action.payload,
      profilePicLoader: false,
    }),
    setSelectedCurrency: (state, action) => ({
      ...state,
      selectedCurrency: action.payload,
    }),
    updateUserClaimBonus: (state, action) => {
      state.userData = { ...state.userData, bonusClaimed: action.payload };
    },
  },
});

export const {
  selectedCurrency,
  fetchUserStart,
  fetchUserSuccess,
  fetchUserFailure,

  changePasswordStart,
  changePasswordSuccess,
  changePasswordFailure,

  updateProfileStart,
  updateProfileFailure,
  updateProfileSuccess,

  fetchCountryStart,
  fetchCountrySuccess,
  fetchCoutryFailure,

  uploadProfilePicStart,
  uploadProfilePicSuccess,
  uploadProfilePicFailure,
  updateUserBalance,

  deleteProfilePicStart,
  deleteProfilePicSuccess,
  deleteProfilePicFailure,
  setSelectedCurrency,

  updateUserClaimBonus,
} = profileSlice.actions;

export default profileSlice.reducer;
