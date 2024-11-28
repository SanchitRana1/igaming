import { createAsyncThunk } from '@reduxjs/toolkit';
import { getNotificationService } from 'network/services/notification.service';
import { setRecentDataSuccess } from 'redux-thunk/redux/slices/notification.slice';

export const getNotificationData = createAsyncThunk(
  '/getNotification',
  async (data, thunkApi) => {
    try {
      const res = {}
      // const res = await getNotificationService(data);
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const setNotificationData = createAsyncThunk(
  '/setNotification',
  async (data, thunkApi) => {
    try {
      // const res = await getNotificationService();
      thunkApi.dispatch(setRecentDataSuccess(data));
      return '';
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);
