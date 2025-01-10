import { createSlice } from '@reduxjs/toolkit';
import { getAuthToken } from 'helpers/cookie.helpers';

const initialState = {
	loading: false,
	isLoggedIn: !!getAuthToken(),
	success: false,
	userId: null,
	forgotPasswordLoading: false,
	forgotPassword: null,
	tokenSent: false,
	showUserLoginPopup: false,
	metamaskLoading: false,
	metamaskAddress: '',
	phantomAddress: '',
	phantomLoading: false
};

const authenticationSlice = createSlice({
	name: 'authentication',
	initialState,
	reducers: {
		loginStart: (state) => {
			state.loading = true;
		},
		loginSuccess: (state, action) => {
			state.loading = false;
			state.success = true;
			state.isLoggedIn = true;
			state.userId = action.payload;
		},
		loginFailure: (state) => {
			state.loading = false;
			state.isLoggedIn = false;
		},
		logoutStart: (state) => {
			state.loading = true;
		},
		logoutSuccess: (state) => {
			state.isLoggedIn = false;
			state.loading = false;
		},
		logoutFailure: (state) => {
			state.loading = false;
		},
		setUserLoginPopup: (state, action) => {
			state.showUserLoginPopup = action.payload;
		},
		forgotPasswordStart: (state) => {
			state.forgotPasswordLoading = true;
		},
		forgotPasswordSuccess: (state, action) => {
			state.forgotPassword = action.payload;
			state.forgotPasswordLoading = false;
		},
		forgotPasswordFailure: (state) => {
			state.forgotPasswordLoading = false;
		},
		setTokenSentStatus: (state, action) => {
			state.tokenSent = action.payload.status;
		},
		verifyPasswordTokenStart: (state) => {
			state.verifyPasswordLoading = true;
		},
		verifyPasswordTokenSuccess: (state) => {
			state.verifyPasswordLoading = false;
		},
		verifyPasswordTokenFailure: (state) => {
			state.verifyPasswordLoading = false;
		},
		metamaskLoginStart: (state) => {
			state.metamaskLoading = true;
		},
		metamaskLoginSuccess: (state, action) => {
			state.metamaskLoading = false;
			state.metamaskLoggedIn = true;
			state.metamaskAddress = action.payload;
		},
		metamaskLoginFailure: (state) => {
			state.metamaskLoading = false;
			state.metamaskLoggedIn = false;
			state.metamaskAddress = '';
		},
		phantomLoginStart: (state) => {
			state.phantomLoading = true;
		},
		phantomLoginSuccess: (state, action) => {
			state.phantomLoading = false;
			state.phantomLoggedIn = true;
			state.phantomAddress = action.payload;
		},
		phantomLoginFailure: (state) => {
			state.phantomLoading = false;
			state.phantomLoggedIn = false;
			state.phantomAddress = '';
		},
	},
});

export const {
	loginStart,
	loginFailure,
	loginSuccess,
	logoutStart,
	logoutSuccess,
	logoutFailure,
	forgotPasswordStart,
	forgotPasswordSuccess,
	forgotPasswordFailure,
	setTokenSentStatus,
	setUserLoginPopup,
	verifyPasswordTokenStart,
	verifyPasswordTokenSuccess,
	verifyPasswordTokenFailure,
	metamaskLoginStart,
	metamaskLoginSuccess,
	metamaskLoginFailure,
	phantomLoginStart,
	phantomLoginSuccess,
	phantomLoginFailure
} = authenticationSlice.actions;

export default authenticationSlice.reducer;
