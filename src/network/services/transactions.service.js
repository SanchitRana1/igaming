import { METHOD_TYPES } from '@constants';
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
