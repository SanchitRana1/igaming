/* eslint-disable no-unused-expressions */
/* eslint-disable no-param-reassign */
import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getUserInfoService,
  updateUserInfoService,
  depositRequest,
  withdrawAmountRequest,
  getUsersCasinoTransactionsService,
  getUsersTransactionsService,
  getDocumentsLabelService,
  getDocumentsInfoService,
  updateDocVerificationService,
  getLoyaltyDetailsService,
  getUserAddressesService,
  updateUserAddressService,
  addUserAddressService,
  getPaymentProviderService,
  getUsersSportsTransactionsService,
} from 'network/services/users.service';
import {
  setUsersTransactions,
  setLoyaltyDetails,
  setUserAddresses,
} from 'redux-thunk/redux/slices/user.slice';
import { openSuccessToaster } from 'helpers/toaster.helpers';
import { getTranslation } from 'helpers/translations.helpers';

/**
 * Fetch User info who is logged in
 */
export const fetchUserInformation = createAsyncThunk(
  'user/user-detail',
  async (_, thunkApi) => {
    try {
      const res = await getUserInfoService();
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);
/**
 * Update User info who is logged in
 */
export const updateUserInformation = createAsyncThunk(
  'user/update-user-details',
  async ({ callBack, params }, thunkApi) => {
    try {
      const res = await updateUserInfoService(params);
      if (callBack) {
        callBack();
      }
      thunkApi.dispatch(fetchUserInformation());

      // onSuccess()
      return res;
    } catch (error) {
      // onError()
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const withdrawRequest = createAsyncThunk(
  'wallet/deposit-amount',
  async ({ values }, thunkApi) => {
    try {
      const res = await withdrawAmountRequest(values);
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getLoyaltyDetails = createAsyncThunk(
  'user/loyalty',
  async (_, thunkApi) => {
    try {
      const res = await getLoyaltyDetailsService();
      thunkApi.dispatch(setLoyaltyDetails(res));
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const depositAmountRequest = createAsyncThunk(
  'user/deposit-amount',
  async (data, thunkApi) => {
    try {
      const res = await depositRequest(data.payload);
      if (data.callBack) {
        data.callBack();
      }
      openSuccessToaster({ message: getTranslation('amountDepositedSuccess') });
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getUserCasinoTransactions = createAsyncThunk(
  'user/casino-bet-history',
  async (params, thunkApi) => {
    try {
      const res = await getUsersCasinoTransactionsService(params);
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const getUserSportsTransactions = createAsyncThunk(
  'user/sport-bet-history',
  async (params, thunkApi) => {
    try {
      const res = await getUsersSportsTransactionsService(params);
      return res.sportsbookTransaction;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const getUserTransactions = createAsyncThunk(
  'user/casino-transactions',
  async (params, thunkApi) => {
    try {
      const res = await getUsersTransactionsService(params);
      thunkApi.dispatch(setUsersTransactions(res));
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const getDocumentsLabelRequest = createAsyncThunk(
  'account/document-label',
  async (_, thunkApi) => {
    try {
      const res = await getDocumentsLabelService();
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const getDocumentsInfoRequest = createAsyncThunk(
  'account/document-info',
  async (_, thunkApi) => {
    try {
      const res = await getDocumentsInfoService();
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const updateDocVerificationRequest = createAsyncThunk(
  'user/update-user-verification',
  async (params, thunkApi) => {
    try {
      const res = await updateDocVerificationService(params.data);
      // thunkApi.dispatch(fetchUserInformation())
      openSuccessToaster({ message: 'Image upload successfully!' });
      params.onSuccess && params.onSuccess();
      return res;
    } catch (error) {
      // onError()
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const getUserAddresses = createAsyncThunk(
  'user/get-addresses',
  async (_, thunkApi) => {
    try {
      const res = await getUserAddressesService();
      thunkApi.dispatch(setUserAddresses(res?.addresses));
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const updateUserAddress = createAsyncThunk(
  'user/update-addresses',
  async (params, thunkApi) => {
    try {
      const res = await updateUserAddressService(params);
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);

export const addUserAddress = createAsyncThunk(
  'user/add-address',
  async (params, thunkApi) => {
    try {
      const res = await addUserAddressService(params);
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);
export const getPaymentProvider = createAsyncThunk(
  'payment/provider',
  async (params, thunkApi) => {
    try {
      // const res = await getPaymentProviderService(params);
      const res = {}
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(error[0].description);
    }
  }
);
