import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedBetDisplayType: 'Decimal',
}

const betDisplayTypeSlice = createSlice({
  name: 'betDisplayType',
  initialState,
  reducers: {
    setBetDisplayType: (state, action) => ({
      selectedBetDisplayType: action && action.payload
    }),
  }
})

export const {
  setBetDisplayType
} = betDisplayTypeSlice.actions

export default betDisplayTypeSlice.reducer;
