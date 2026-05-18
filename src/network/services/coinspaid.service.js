import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const generateDepositCodeService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/payment/deposit',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const generateWithdrawalRequestService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/payment/create-withdraw',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const fetchCurrenciesService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/common/get-user-wallets', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const fetchCoinspaidValidationService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/payment/limit', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
