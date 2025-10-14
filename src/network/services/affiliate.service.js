/* eslint-disable template-curly-spacing */
import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const fetchUserCodesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/affiliate/get-codes', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const registerAffiliateService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/affiliate/register', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const fetchRefferedUsersListService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/affiliate/get-refered-users', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const getUserRefferalReportService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/affiliate/get-affiliate-report', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const claimEarningsService = (data) =>
  // eslint-disable-next-line template-curly-spacing
  axiosInstanceService(
    METHOD_TYPES.post,
    '/affiliate/claim-affiliate-coins',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const createCodeService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/affiliate/add-code',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const createCampaignService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/create-campaign', data, {
    server: microServices.SERVICE_URL_1,
  });

export const getCampaignsService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-campaign', {
    server: microServices.SERVICE_URL_1,
  });

export const getReferredUsersService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-referred-users', {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: false,
    },
  });

export const getAffiliateDetailsService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/affiliate-details', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const getEarningsService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-earning', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const getCryptoAmountService = (data) => {
  const url = `/payment/get-crypto-amount?currencyCode=${data.currencyCode}&usdAmount=${data.usdAmount}`;
  return axiosInstanceService(METHOD_TYPES.get, url, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });
};

export const claimAffiliateEarningsService = (data) => {
  const url = `/user/claim-earning?currencyCode=${data.currencyCode}&amount=${data.amount}&currencyId=${data.currencyId}`;
  return axiosInstanceService(METHOD_TYPES.get, url, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });
};
