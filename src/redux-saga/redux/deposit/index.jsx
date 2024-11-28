import { createSlice } from '@reduxjs/toolkit';
import { initialState } from './initialState';

const Deposit = createSlice({
	name: 'Deposit',
	initialState,
	reducers: {
		depositStart: (state) => {
			state.loading = true;
			state.success = false;
			state.error = false;
			state.depositData = null;
		},
		depositSuccess: (state, action) => {
			state.loading = false;
			state.success = true;
			state.error = false;
			state.depositData = action.payload?.result;
		},
		depositFailure: (state, action) => {
			state.loading = false;
			state.success = false;
			state.error = true;
			state.depositData = action.payload.error;
		},
        getPymentResponseStart: (state, action) => {
            state.loading = true
            state.success = false
            state.error = false
            state.paymentResponse = action?.payload
        },
        getPymentResponseSuccess: (state, action) => {
            state.loading = false
            state.success = true
            state.error = false
            state.paymentResponse = action?.payload
        },
        getPymentResponseFailure: (state, action) => {
            state.loading = false
            state.success = false
            state.error = true
            state.paymentResponse = action?.payload?.error
        }
	},
});

export const { depositStart, depositSuccess, depositFailure, getPymentResponseStart, getPymentResponseSuccess, getPymentResponseFailure } = Deposit.actions;

export default Deposit.reducer;
