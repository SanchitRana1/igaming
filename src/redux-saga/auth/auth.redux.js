import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  signupLoading: false,
  loginLoading: false,
  logoutLoading: false,
  forgotLoading: false,
  success: '',
  error: '',
  codeVerificationLoading: false,
  codeVerificationSuccess: false,
  verificationDetails: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signUpStart: (state) => {
      state.signupLoading = true;
      // state.success = initialState.success;
      // state.error = initialState.error;
    },
    signUpSuccess: (state) => {
      state.signupLoading = false;
      // state.codeVerificationLoading = false;
      // state.userData = action.payl oad;
      // state.success = true;
      // state.error = false;
    },
    signUpFailure: (state) => {
      state.signupLoading = false;
      // state.success = false;
      // state.error = true;
    },
    loginStart: (state) => {
      state.loginLoading = true;
      // state.success = initialState.success;
    },
    loginSuccess: (state) => {
      state.loginLoading = false;
      state.codeVerificationLoading = false;
      // state.success = true;
    },
    loginFailure: (state) => {
      // state.success = false;
      state.loginLoading = false;
    },
    logoutWithoutApiCallStart: () => {},
    logoutStart: (state) => {
      state.logoutLoading = true;
      state.success = initialState.success;
      state.error = initialState.error;
    },
    logoutSuccess: (state) => {
      state.logoutLoading = false;
      state.success = 'LOGOUT_SUCCESS';
      // state.error = false;
    },
    logoutFailure: (state) => {
      state.logoutLoading = false;
      // state.success = false;
      // state.error = true;
    },
    forgotPasswordStart: (state) => {
      state.forgotLoading = true;
      state.success = initialState.success;
      state.error = initialState.error;
    },
    forgotPasswordSuccess: (state) => {
      state.forgotLoading = false;
      state.success = 'FORGOT_PASSWORD';
      state.error = initialState.error;
    },
    forgotPasswordFailure: (state) => {
      state.forgotLoading = false;
      state.success = initialState.success;
      state.error = 'FORGOT_PASSWORD';
    },
    resetAuthErrorSuccess: (state) => {
      state.success = initialState.success;
      state.error = initialState.error;
    },
    codeVerificationStart: (state) => {
      state.codeVerificationLoading = true;
      state.success = initialState.success;
      state.error = initialState.error;
    },
    codeVerificationSuccess: (state) => {
      state.codeVerificationLoading = false;
      state.success = 'VERIFICATION_SUCCESS';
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
  },
});

export const {
  signUpStart,
  signUpSuccess,
  signUpFailure,
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  forgotPasswordStart,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  resetAuthErrorSuccess,
  codeVerificationStart,
  codeVerificationSuccess,
  codeVerificationFailure,
  setVerificationDetails,
  resendOTPStart,
  resendOTPFailure,
  resendOTPSuccess,
  logoutWithoutApiCallStart,
} = authSlice.actions;

export default authSlice.reducer;
