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
  axiosInstanceService(
    METHOD_TYPES.get,
    `payment/generateAddress?&currencyCode=${payload?.currencyCode}&mainCurrency=${payload?.mainCurrency}&bonusType=${payload?.bonusType || ''}&code=${payload?.code || ''}`,
    payload,
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    }
  );
export const getTransactionLimitService = (payload) =>
  axiosInstanceService(METHOD_TYPES.get, `payment/getWithdrawMinAmount`, payload, {
    server: microServices.SERVICE_URL_1,
    params: payload,
    cacheConfigs: {
      cache: false,
    },
  });
export const getEstimationFeesService = (payload) =>
  axiosInstanceService(METHOD_TYPES.get, `payment/estimateFee`, payload, {
    server: microServices.SERVICE_URL_1,
    params: payload,
    cacheConfigs: {
      cache: false,
    },
  });
export const getAvailableAmountConvetedService = (payload) =>
  axiosInstanceService(METHOD_TYPES.get, `payment/fait-equivalent`, payload, {
    server: microServices.SERVICE_URL_1,
    params: payload,
    cacheConfigs: {
      cache: false,
    },
  });

export const getDepositFiatService = (payload) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    'payment/tangoindiaDeposit',
    {
      amount: payload?.amount,
      currencyCode: payload?.currencyCode,
      cardNumber: payload?.cardNumber,
      cvv: payload?.cvv,
      expiryMonth: payload?.expiryMonth,
      expiryYear: payload?.expiryYear,
      holderName: payload?.holderName,
      solutionId: payload?.solutionId,
    },
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    }
  );

export const getDepositTipService = (payload) =>
  axiosInstanceService(METHOD_TYPES.post, 'tip', payload, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getwithdrawFiatService = (payload) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    'payment/monetixPayoutRequest',
    {
      amount: payload?.amount,
      currencyCode: payload?.currencyCode,
      cardPan: payload?.cardPan,
      solutionId: payload?.solutionId,
    },
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    }
  );

export const getDepositSolutionListFiatService = (payload) =>
  axiosInstanceService(METHOD_TYPES.get, `payment/getSolutions`, payload, {
    server: microServices.SERVICE_URL_1,
    params: payload,
    cacheConfigs: {
      cache: true,
    },
  });

export const convertActualAmoutService = (payload) =>
  axiosInstanceService(
    METHOD_TYPES.get,
    `payment/convert-currency?currencyCode=${payload?.cryptoCurrencyCode}&amount=${payload?.withdrawalAmount}`,
    payload,
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: true,
      },
    }
  );
export const convertCryptoAmoutService = (payload) =>
  axiosInstanceService(METHOD_TYPES.post, `user/convert-currency`, payload, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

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

export const getuserTransaction = (payload) =>
  axiosInstanceService(
    METHOD_TYPES.get,
    'user/get-transactions',
    {},
    {
      server: microServices.SERVICE_URL_1,
      params: payload,
      cacheConfigs: {
        cache: true,
      },
    }
  );
