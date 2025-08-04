import { METHOD_TYPES } from '@utils/constants';
import axiosInstance from '../apis';
import { microServices } from '../apis/microservice/index';

const getTiersData = () =>
  axiosInstance(METHOD_TYPES.get, '/common/get-all-tiers', {
    server: microServices.SERVICE_URL_1,
    // cacheConfigs: {
    //   cache: true,
    // },
  });

const getUsersReporting = (data) =>
  axiosInstance(METHOD_TYPES.get, '/user/reward-points-report', {
    server: microServices.SERVICE_URL_1,
    params: data,
    // cacheConfigs: {
    //    cache: true,
    // },
  });

const claim = (data) =>
  // eslint-disable-next-line template-curly-spacing
  axiosInstance(METHOD_TYPES.put, '/user/claim-bonus', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
    data,
  });

const getClaimedRewards = () =>
  axiosInstance(METHOD_TYPES.get, '/reward', {
    server: microServices.SERVICE_URL_1,
    // params: data,
    // cacheConfigs: {
    //    cache: true,
    // },
  });

export { getTiersData, getUsersReporting, claim, getClaimedRewards };
