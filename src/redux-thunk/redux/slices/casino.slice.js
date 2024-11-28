import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	casinoProviderList: null,
};

const {
	actions: { setLiveData, setCasinoProviderListData },
	reducer,
} = createSlice({
	name: 'casino',
	initialState,
	reducers: {
		setCasinoProviderListData: (state, action) => ({
			...state,
			casinoProviderList: action.payload,
		}),
	},
	// extraReducers: (builder) => {

	// },
});

export { setLiveData, setCasinoProviderListData };
export default reducer;
