import { createAsyncThunk } from '@reduxjs/toolkit'
// import { getCasinoProviderListService } from 'network/services/casino.service'
import { setCasinoProviderListData } from 'redux-thunk/redux/slices/casino.slice'


export const getCasinoProviderList = createAsyncThunk(
  '/getCasinoProviderList',
  async (data, thunkApi) => {
    try {
      // const res = await getCasinoProviderListService(data)
      const res = {}
      thunkApi.dispatch(setCasinoProviderListData(res?.provider))
      return res
    } catch (error) {
      return thunkApi.rejectWithValue(error && error[0] && error[0]?.description)
    }
  }
)
