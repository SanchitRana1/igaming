import { createSlice } from '@reduxjs/toolkit';
import { getAuthToken } from '../../utils/tokenOps';
import { signOut } from '../../helpers/cookie.helpers';

const initialState = {
  loading: false,
  isLoggedIn: !!getAuthToken(),
  isLoggedOut: false,
  success: false,
  loginData: null,
  forgotPasswordLoading: false,
  forgotPasswordData: null,
  tokenSent: false,
  metamaskLoading: false,
  metamaskAddress: '',
  phantomAddress: '',
  phantomLoading: false,
  modalContent: '',
  signupData: null,
  signupLoading: false,
  openAuthPopUp: false,
  basicFormData: {},
  googleLoading: false,
  twitchLoading: false,
  verifyEmailLoader: false,
  verifyEmailData: null,
  sendVerifyEmailLoader: false,
  sendVerifyEmailSuccess: false,
  resetForgetPasswordData: null,
  resetForgetPasswordLoader: false,
  codeVerificationLoading: false,
  codeVerificationSuccess: false,
  verificationDetails: null,
  verificationContext: 'login',
  waitlistUserDetails: null,
  waitlistUserDetailsLoading: false,
  isVerifyEmailOpen: false,
  isWaitlist: null,
  isWaitlistLoading: false,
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
      codeVerificationLoading: false,
      loginData: action?.payload,
    }),
    loginFailure: (state, action) => ({
      ...state,
      loading: false,
      isLoggedIn: false,
      loginData: action.payload?.status === 401 ? 'INVALID_CREDNTIALS' : action?.payload,
    }),
    setLoginData: (state, action) => ({ ...state, loginData: action.payload }),

    setVerifyEmailOpen: (state, action) => ({ ...state, isVerifyEmailOpen: action.payload }),
    signupStart: (state) => ({
      ...state,
      signupLoading: true,
      waitlistUserDetailsLoading: true,
      verifyEmailData: null,
    }),
    registrationCountStart: () => {},
    resetSignUp: (state) => ({ ...state, signupData: null }),
    signupSuccess: (state, action) => ({
      ...state,
      signupData: { isUserSignup: true },
      signupLoading: false,
      loginData: action?.payload,
      waitlistUserDetailsLoading: false,
    }),
    signupFailure: (state, action) => ({
      ...state,
      signupLoading: false,
      signupData: action.payload,
      waitlistUserDetailsLoading: false,
    }),
    setLogout: (state, action) => ({ ...state, isLoggedOut: action.payload }),
    logoutStart: (state) => ({ ...state, loading: true, isLoggedOut: false }),
    logoutSuccess: (state) => {
      signOut();
      return {
        ...state,
        loading: false,
        isLoggedIn: false,
        loginData: null,
        isLoggedOut: true,
        waitlistUserDetails: null,
      };
    },
    logoutFailure: (state) => ({ ...state, loading: false, isLoggedOut: false }),
    setModalContent: (state, action) => ({ ...state, modalContent: action.payload }),

    forgotPasswordStart: (state) => ({
      ...state,
      forgotPasswordLoading: true,
    }),
    forgotPasswordSuccess: (state, action) => ({
      ...state,
      forgotPasswordData: action.payload,
      forgotPasswordLoading: false,
    }),
    forgotPasswordFailure: (state, action) => ({
      ...state,
      forgotPasswordLoading: false,
      forgotPasswordData: { error: action.payload === 'User Not Found' ? 'EMAIL_NOT_REGISTERED' : action.payload },
    }),

    setForgotPasswordData: (state, action) => ({ ...state, forgotPasswordData: action.payload }),

    setTokenSentStatus: (state, action) => ({ ...state, tokenSent: action.payload.status }),

    metamaskLoginStart: (state) => ({ ...state, metamaskLoading: true }),
    metamaskLoginSuccess: (state, action) => ({
      ...state,
      metamaskLoading: false,
      isLoggedIn: true,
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
      isLoggedIn: true,
      phantomAddress: action.payload,
    }),
    phantomLoginFailure: (state) => ({
      ...state,
      phantomLoading: false,
      phantomLoggedIn: false,
      phantomAddress: '',
    }),

    setBasicFormData: (state, action) => ({ ...state, basicFormData: action.payload }),
    googleLoginStart: (state) => ({
      ...state,
      googleLoading: false,
    }),
    googleLoginSuccess: (state) => ({
      ...state,
      googleLoading: true,
    }),
    googleLoginFailure: (state) => ({
      ...state,
      googleLoading: false,
    }),
    twitchAuthStart: (state) => ({
      ...state,
      twitchLoading: true,
    }),
    twitchAuthSuccess: (state) => ({
      ...state,
      twitchLoading: false,
    }),
    twitchAuthFailure: (state) => ({
      ...state,
      twitchLoading: false,
    }),
    verifyEmailStart: (state) => ({ ...state, verifyEmailLoader: true, verifyEmailData: null }),
    verifyEmailSuccess: (state, action) => ({
      ...state,
      verifyEmailLoader: false,
      verifyEmailData: action.payload,
      isVerifyEmailOpen: false,
    }),
    verifyEmailFailure: (state, action) => ({ ...state, verifyEmailLoader: false, verifyEmailData: action.payload }),

    sendVerifyEmailStart: (state) => ({ ...state, sendVerifyEmailLoader: true, sendVerifyEmailSuccess: false }),
    sendVerifyEmailSuccess: (state, action) => ({
      ...state,
      sendVerifyEmailLoader: false,
      sendVerifyEmailSuccess: action.payload?.resendEmail,
    }),
    sendVerifyEmailFailure: (state) => ({ ...state, sendVerifyEmailLoader: false, sendVerifyEmailSuccess: false }),

    resetForgetPasswordStart: (state) => ({ ...state, resetForgetPasswordLoader: true, resetForgetPasswordData: null }),
    resetForgetPasswordSuccess: (state, action) => ({
      ...state,
      resetForgetPasswordLoader: false,
      resetForgetPasswordData: action.payload,
    }),
    resetForgetPasswordFailure: (state, action) => ({
      ...state,
      resetForgetPasswordLoader: false,
      resetForgetPasswordData: action.payload,
    }),
    codeVerificationStart: (state, action) => {
      state.codeVerificationLoading = true;
      state.success = initialState.success;
      state.error = initialState.error;
      state.verificationContext = action.payload?.context || 'login';
    },
    codeVerificationSuccess: (state, action) => {
      // sessionStorage.setItem('pin_form_active', '2');
      state.codeVerificationLoading = false;
      state.success = 'VERIFICATION_SUCCESS';
      state.isLoggedIn = true;
      state.openAuthPopUp = false;
      if (action?.payload) {
        state.loginData = action.payload;
      }
    },
    codeVerificationFailure: (state) => {
      state.codeVerificationLoading = false;
    },
    resendOTPStart: (state) => {
      state.loginLoading = false;
      state.signupLoading = false;
      state.codeVerificationLoading = false;
      state.resendOTPLoading = true;
      state.resendOTPSuccess = false;
      state.success = initialState.success;
      state.error = initialState.error;
    },
    resendOTPSuccess: (state) => {
      state.resendOTPLoading = false;
      state.resendOTPSuccess = true;
      state.success = 'RESEND_OTP_SUCCESS';
    },
    resendOTPFailure: (state) => {
      state.resendOTPLoading = false;
      state.resendOTPSuccess = false;
    },
    setVerificationDetails: (state, action) => {
      state.verificationMessage = action?.payload?.message;
      state.verificationDetails = action?.payload?.verificationDetails;
    },
    resetAuthSuccess: (state) => {
      state.success = initialState.success;
    },
    getWaitlistStart: (state) => {
      // state.isWaitlist = null;
      state.isWaitlistLoading = true;
    },
    getWaitlistSuccess: (state, action) => {
      state.isWaitlist = action?.payload?.isWaitList;
      state.isWaitlistLoading = false;
    },
    getWaitlistFail: (state) => {
      state.isWaitlist = false;
      state.isWaitlistLoading = false;
    },
    setChangeWaitlistStatus: (state, action) => {
      state.isWaitlist = action.payload;
    },
    getWaitlistDetailsStart: (state) => {
      state.waitlistUserDetails = null;
      state.waitlistUserDetailsLoading = true;
    },
    getWaitlistDetailsSuccess: (state, action) => {
      state.waitlistUserDetails = action?.payload;
      state.waitlistUserDetailsLoading = false;
    },
    getWaitlistDetailsFail: (state) => {
      state.waitlistUserDetails = null;
      state.waitlistUserDetailsLoading = false;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  setLogout,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  forgotPasswordStart,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  setTokenSentStatus,
  metamaskLoginStart,
  metamaskLoginSuccess,
  metamaskLoginFailure,
  phantomLoginStart,
  phantomLoginSuccess,
  phantomLoginFailure,
  setModalContent,
  signupStart,
  registrationCountStart,
  signupSuccess,
  resetSignUp,
  signupFailure,
  setOpenAuthPopup,
  setLoginData,
  setForgotPasswordData,
  setBasicFormData,

  googleLoginStart,
  googleLoginSuccess,
  googleLoginFailure,

  twitchAuthStart,
  twitchAuthSuccess,
  twitchAuthFailure,

  verifyEmailStart,
  verifyEmailSuccess,
  verifyEmailFailure,

  sendVerifyEmailStart,
  sendVerifyEmailSuccess,
  sendVerifyEmailFailure,

  resetForgetPasswordStart,
  resetForgetPasswordSuccess,
  resetForgetPasswordFailure,

  codeVerificationStart,
  codeVerificationSuccess,
  codeVerificationFailure,
  setVerificationDetails,
  resendOTPStart,
  resendOTPFailure,
  resendOTPSuccess,
  resetAuthSuccess,

  getWaitlistStart,
  getWaitlistSuccess,
  getWaitlistFail,
  setChangeWaitlistStatus,

  getWaitlistDetailsStart,
  getWaitlistDetailsSuccess,
  getWaitlistDetailsFail,
  setVerifyEmailOpen,
} = authenticationSlice.actions;

export default authenticationSlice.reducer;
