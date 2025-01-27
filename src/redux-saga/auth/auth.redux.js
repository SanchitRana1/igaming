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
  metamaskLoading: false,
  metamaskAddress: '',
  phantomAddress: '',
  phantomLoading: false,
  modalContent: '',
  signupData: null,
  signupLoading: false,
  openAuthPopUp: false,
};

const authenticationSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setOpenAuthPopup: (state, action) => ({ ...state, openAuthPopUp: action.payload }),
    loginStart: (state) => ({ ...state, loading: true }),
    loginSuccess: (state, action) => ({
      ...state,
      loading: false,
      success: true,
      isLoggedIn: true,
      openAuthPopUp: false,
      loginData: action?.payload,
    }),
    loginFailure: (state, action) => ({
      ...state,
      loading: false,
      isLoggedIn: false,
      loginData: action.payload?.status === 401 ? 'INVALID_CREDNTIALS' : action?.payload,
    }),
    setLoginData: (state, action) => ({ ...state, loginData: action.payload }),

    signupStart: (state) => ({ ...state, signupLoading: true }),
    signupSuccess: (state, action) => ({
      ...state,
      signupData: action.payload,
      signupLoading: false,
    }),
    signupFailure: (state) => ({ ...state, signupLoading: false }),

    logoutStart: (state) => ({ ...state, loading: true }),
    logoutSuccess: (state) => ({ ...state, loading: false, isLoggedIn: false }),
    logoutFailure: (state) => ({ ...state, loading: false }),
    setModalContent: (state, action) => ({ ...state, modalContent: action.payload }),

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
  signupStart,
  signupSuccess,
  signupFailure,
  setOpenAuthPopup,
  setLoginData,
} = authenticationSlice.actions;

export default authenticationSlice.reducer;
