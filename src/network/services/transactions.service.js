import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

/**
 * Service to do login
 * @param {object} data - object contains username and password
 */

// eslint-disable-next-line import/prefer-default-export
export const fetchAllCurrencyTypesService = () =>
  axiosInstanceService(METHOD_TYPES.get, 'payment/getAllCurrency', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getDepositService = (payload) =>
  axiosInstanceService(METHOD_TYPES.get, `payment/generateAddress?amount=${payload?.amount}`, payload, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const convertActualAmoutService = (payload) =>
  axiosInstanceService(
    METHOD_TYPES.get,
    `payment/getConvertedBalance?currencyCode=${payload?.defaultCurrency}&amount=${payload?.withdrawalAmount}&convertToCurrencyCode=${payload?.cryptoCurrencyCode}&extraCharge=${payload?.extraCharge}'`,
    payload,
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: true,
      },
    }
  );

export const getValidateWidrawal = (payload) =>
  axiosInstanceService(
    METHOD_TYPES.get,
    `payment/validateAddress?address=${payload?.withdrawalAddress}&currencyCode=${payload?.cryptoCurrencyCode}`,
    payload,
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: true,
      },
    }
  );

export const getWithdrawRequest = (payload) =>
  axiosInstanceService(METHOD_TYPES.post, 'payment/withdrawalRequest', payload, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
