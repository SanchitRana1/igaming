import { METHOD_TYPES } from '@utils/constants';
import axiosInstance from '../apis';
import { microServices } from '../apis/microservice/index';

const getTopUsersData = () =>
  axiosInstance(METHOD_TYPES.get, '/user/get-tier-top-player', {
    server: microServices.SERVICE_URL_1,
    // cacheConfigs: {
    //   cache: true,
    // },
  });

const getUsersTierInfoData = () =>
  axiosInstance(METHOD_TYPES.get, '/user/get-tier-report', {
    server: microServices.SERVICE_URL_1,
    // cacheConfigs: {
    //    cache: true,
    // },
  });

const getHowToEarnDetails = () =>
  axiosInstance(METHOD_TYPES.get, '/common/get-points-multiplier', {
    server: microServices.SERVICE_URL_1,
    // cacheConfigs: {
    //    cache: true,
    // },
  });
export { getTopUsersData, getUsersTierInfoData, getHowToEarnDetails };
