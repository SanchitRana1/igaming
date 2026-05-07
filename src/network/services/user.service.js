import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getUserData = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-user', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const updateUserData = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/update',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );
export const updateUserProfilePicture = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/update-profile-image',
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const saveUsersMetaMaskId = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/store-metamask',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const deleteUsersMetaMaskId = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/unlink-metamask', {
    server: microServices.SERVICE_URL_1,
  });

export const getUserWallets = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-user-wallets', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const setDefaultCurrencyService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/set-default-currency',
    data,
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    },
    data
  );

export const twoFactorAuthToggleService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/is-two-factor', data, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const updatePrivateService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/update-private', data, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const fetchBetPlayerInfoService = (id) =>
  axiosInstanceService(METHOD_TYPES.get, `user/player-details?userId=${id}`, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const fetchFiatCurrencyDataService = (list) =>
  axiosInstanceService(METHOD_TYPES.get, `payment/fetch-price?currencyList=${list}`, {
    server: microServices.SERVICE_URL_1,
    params: list,
    cacheConfigs: {
      cache: true,
    },
  });

export const getBetslipSettingService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/betslip-setting', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const updateBetslipSettingService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/betslip-setting', data, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });
