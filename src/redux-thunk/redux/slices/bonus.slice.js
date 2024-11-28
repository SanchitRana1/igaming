import { createSlice } from '@reduxjs/toolkit';
import {
	getAllBonus,
	getMyBonuses,
	getUserBonus,
	getReferralCode,
} from 'redux-thunk/thunk/bonus.thunk';

const initialState = {
	allBonus: null,
	userBonus: null,
	loyaltyLevel: null,
	referralCodeData: null,
	bonusDetails: null,
	myBonuses: null,
	myBonusesLoading: false,
};

const {
	actions: {
		setUserBonus,
		getLoyaltyLevelStart,
		getReferralCodeStart,
		getBonusDetails,
		getBonusDetailsFailed,
	},
	reducer,
} = createSlice({
	name: 'bonus',
	initialState,
	reducers: {
		setUserBonus: (state, action) => ({
			...state,
			userBonus: action.payload,
		}),
		getBonusDetails: (state, action) => ({
			...state,
			bonusDetails: action.payload,
		}),
		getBonusDetailsFailed: (state) => ({
			...state,
			bonusDetails: null,
		}),
		getLoyaltyLevelStart: (state, action) => ({
			...state,
			loyaltyLevel: action.payload,
		}),
		getReferralCodeStart: (state, action) => ({
			...state,
			referralCodeData: action.payload,
		}),
	},
	extraReducers: (builder) => {
		builder
			.addCase(getAllBonus.fulfilled, (state, action) => ({
				...state,
				allBonus: action.payload,
			}))
			.addCase(getUserBonus.fulfilled, (state, action) => ({
				...state,
				userBonus: action.payload,
			}))
			.addCase(getMyBonuses.pending, (state) => ({
				...state,
				myBonusesLoading: true,
			}))
			.addCase(getMyBonuses.fulfilled, (state, action) => ({
				...state,
				myBonuses: action.payload,
				myBonusesLoading: false,
			}))
			.addCase(getReferralCode.fulfilled, (state, action) => ({
				...state,
				referralCodeData: action.payload,
				myBonusesLoading: false,
			}));
	},
});

export default reducer;
export {
	setUserBonus,
	getLoyaltyLevelStart,
	getReferralCodeStart,
	getBonusDetails,
	getBonusDetailsFailed,
};
