import { createSlice } from '@reduxjs/toolkit';
import { getAuthToken } from '../../utils/tokenOps';

const initialState = {
  loading: false,
  isLoggedIn: !!getAuthToken(),
  success: false,
  loginData: null,
  forgotPasswordLoading: false,
  forgotPassword: null,
  tokenSent: false,
  showUserLoginPopup: false,
  showUserSignupPopup: false,
  metamaskLoading: false,
  metamaskAddress: '',
  phantomAddress: '',
  phantomLoading: false,
  modalContent: '',
};

const authenticationSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => ({ ...state, loading: true }),
    loginSuccess: (state, action) => ({
      ...state,
      loading: false,
      success: true,
      isLoggedIn: true,
      loginData: action.payload,
    }),
    loginFailure: (state) => ({ ...state, loading: false, isLoggedIn: false }),

    logoutStart: (state) => ({ ...state, loading: true }),
    logoutSuccess: (state) => ({ ...state, loading: false, isLoggedIn: false }),
    logoutFailure: (state) => ({ ...state, loading: false }),
    setModalContent: (state, action) => ({ ...state, modalContent: action.payload }),
    setUserLoginPopup: (state, action) => ({ ...state, showUserLoginPopup: action.payload }),
    setUserSignupPopup: (state, action) => ({ ...state, showUserSignupPopup: action.payload }),

    forgotPasswordStart: (state) => ({ ...state, forgotPasswordLoading: true }),
    forgotPasswordSuccess: (state, action) => ({
      ...state,
      forgotPassword: action.payload,
      forgotPasswordLoading: false,
    }),
    forgotPasswordFailure: (state) => ({ ...state, forgotPasswordLoading: false }),

    setTokenSentStatus: (state, action) => ({ ...state, tokenSent: action.payload.status }),

    verifyPasswordTokenStart: (state) => ({ ...state, verifyPasswordLoading: true }),
    verifyPasswordTokenSuccess: (state) => ({ ...state, verifyPasswordLoading: false }),
    verifyPasswordTokenFailure: (state) => ({ ...state, verifyPasswordLoading: false }),

    metamaskLoginStart: (state) => ({ ...state, metamaskLoading: true }),
    metamaskLoginSuccess: (state, action) => ({
      ...state,
      metamaskLoading: false,
      metamaskLoggedIn: true,
      metamaskAddress: action.payload,
    }),
    metamaskLoginFailure: (state) => ({
      ...state,
      metamaskLoading: false,
      metamaskLoggedIn: false,
      metamaskAddress: '',
    }),

    phantomLoginStart: (state) => ({ ...state, phantomLoading: true }),
    phantomLoginSuccess: (state, action) => ({
      ...state,
      phantomLoading: false,
      phantomLoggedIn: true,
      phantomAddress: action.payload,
    }),
    phantomLoginFailure: (state) => ({
      ...state,
      phantomLoading: false,
      phantomLoggedIn: false,
      phantomAddress: '',
    }),
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  setUserLoginPopup,
  setUserSignupPopup,
  forgotPasswordStart,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  setTokenSentStatus,
  verifyPasswordTokenStart,
  verifyPasswordTokenSuccess,
  verifyPasswordTokenFailure,
  metamaskLoginStart,
  metamaskLoginSuccess,
  metamaskLoginFailure,
  phantomLoginStart,
  phantomLoginSuccess,
  phantomLoginFailure,
  setModalContent,
} = authenticationSlice.actions;

export default authenticationSlice.reducer;
