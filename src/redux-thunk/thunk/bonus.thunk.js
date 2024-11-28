import { createAsyncThunk } from '@reduxjs/toolkit';
import { openSuccessToaster } from 'helpers/toaster.helpers';
import { orderBy } from 'lodash';
import {
	getAllBonusService,
	getUserBonusService,
	getBonusDetailsService,
	getLoyaltyLevelService,
	availBonusService,
	getMyBonusesService,
	cancelBonusService,
	getReferralCodeService,
} from 'network/services/bonus.service';
import {
	getReferralCodeStart,
	getLoyaltyLevelStart,
	getBonusDetails,
	getBonusDetailsFailed,
} from 'redux-thunk/redux/slices/bonus.slice';

export const getAllBonus = createAsyncThunk(
	'fetch/all-bonus',
	async (data, thunkApi) => {
		try {
			let res = await getAllBonusService(data);
			res = { ...res, bonus: orderBy(res.bonus, 'orderId') };
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const getUserBonus = createAsyncThunk(
	'fetch/user-bonus',
	async (data, thunkApi) => {
		try {
			const res = await getUserBonusService(data);
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
export const getLoyaltyLevel = createAsyncThunk(
	'fetch/loyalty-level',
	async (_, thunkApi) => {
		try {
			const res = await getLoyaltyLevelService();
			thunkApi.dispatch(getLoyaltyLevelStart(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
export const getBonusDetailsStart = createAsyncThunk(
	'fetch/user-bonus-details',
	async (data, thunkApi) => {
		try {
			const res = await getBonusDetailsService(data);
			thunkApi.dispatch(getBonusDetails(res));
			return res;
		} catch (error) {
			thunkApi.dispatch(getBonusDetailsFailed());
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const availBonus = createAsyncThunk(
	'avail-bonus',
	async (data, thunkApi) => {
		try {
			const payload = { ...data };
			delete payload.bonusType;
			const res = await availBonusService(payload);
			openSuccessToaster({ message: 'Bonus availed successfully!' });
			thunkApi.dispatch(
				getBonusDetailsStart({
					bonusId: data?.bonusId,
					bonusType: data?.bonusType,
				})
			);
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const getMyBonuses = createAsyncThunk(
	'fetch/my-bonuses',
	async (data, thunkApi) => {
		try {
			const res = await getMyBonusesService(data);
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const cancelBonus = createAsyncThunk(
	'fetch/my-bonuses',
	async ({ payload, successCallback }, thunkApi) => {
		try {
			const res = await cancelBonusService(payload);
			if (successCallback) successCallback();
			openSuccessToaster({ message: 'Bonus canceled successfully!' });
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
export const getReferralCode = createAsyncThunk(
	'fetch/referralCode',
	async (data, thunkApi) => {
		try {
			const res = await getReferralCodeService(data);
			thunkApi.dispatch(getReferralCodeStart(res));
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
