import { createSlice } from '@reduxjs/toolkit';
import { depositAmountRequest } from 'redux-thunk/thunk/user.thunk';

const initialState = {
	depositLoading: false,
	depositError: '',
};
const {
	actions: { setDepositData, setShowWalletPopup },
	reducer,
} = createSlice({
	name: 'payment',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(depositAmountRequest.pending, (state) => ({
				...state,
				depositLoading: true,
			}))
			.addCase(depositAmountRequest.fulfilled, (state) => ({
				...state,
				depositLoading: false,
			}))
			.addCase(depositAmountRequest.rejected, (state, action) => ({
				...state,
				depositLoading: false,
				depositError: action.payload,
			}));
	},
});

export default reducer;
export { setDepositData, setShowWalletPopup };
