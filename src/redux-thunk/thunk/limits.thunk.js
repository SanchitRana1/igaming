import { createAsyncThunk } from '@reduxjs/toolkit';

import {
	setDailyLimitService,
	setDepositLimitService,
	setLossLimitService,
	setDisableUntilService,
	setSessionTimeService,
	getLimitTableService,
} from 'network/services/limits.service';
import {
	setDailyLimitSuccess,
	setDepositLimitSuccess,
	setLossLimitSuccess,
	setDisableUntilSuccess,
	setSessionTimeSuccess,
	getLimitTableSuccess,
} from 'redux-thunk/redux/slices/limits.slice';

export const updateLimitsStart = createAsyncThunk(
	'user/set-daily-limit',
	async (data, thunkApi) => {
		try {
			const res = await setDailyLimitService(data);
			thunkApi.dispatch(setDailyLimitSuccess(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const setDepositLimitStart = createAsyncThunk(
	'user/set-deposit-limit',
	async (data, thunkApi) => {
		try {
			const res = await setDepositLimitService(data);
			thunkApi.dispatch(setDepositLimitSuccess(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const setLossLimitStart = createAsyncThunk(
	'user/set-loss-limit',
	async (data, thunkApi) => {
		try {
			const res = await setLossLimitService(data);
			thunkApi.dispatch(setLossLimitSuccess(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const setDisableUntilStart = createAsyncThunk(
	'user/set-disable-until',
	async (data, thunkApi) => {
		try {
			const res = await setDisableUntilService(data);
			thunkApi.dispatch(setDisableUntilSuccess(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const setSessionTimeStart = createAsyncThunk(
	'user/set-session-time',
	async (data, thunkApi) => {
		try {
			const res = await setSessionTimeService(data);
			thunkApi.dispatch(setSessionTimeSuccess(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const getLimitTableStart = createAsyncThunk(
	'user/get-limit-table',
	async (data, thunkApi) => {
		try {
			const res = await getLimitTableService();
			thunkApi.dispatch(getLimitTableSuccess(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
