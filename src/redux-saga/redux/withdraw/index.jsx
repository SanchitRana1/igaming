import { createSlice } from '@reduxjs/toolkit';
import { initialState } from './initialState';

const Withdraw = createSlice({
    name: 'Withdraw',
    initialState,
    reducers: {
        withdrawStart: (state) => {
            state.loading = true;
            state.success = false;
            state.error = false;
            state.withdrawData = null
        },
        withdrawSuccess: (state, action) => {
            state.loading = false;
            state.success = true;
            state.error = false;
            state.withdrawData = action.payload
        },
        withdrawFail: (state) => {
            state.loading = false;
            state.success = false;
            state.error = true;
            state.withdrawData = null
        }
    }
})

export const {withdrawStart, withdrawSuccess, withdrawFail} = Withdraw.actions
export default Withdraw.reducer