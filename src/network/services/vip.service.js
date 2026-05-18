import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

/**
 * Service to do login
 * @param {object} data - object contains username and password
 */

// eslint-disable-next-line import/prefer-default-export
export const fetchAllVipRanksService = () =>
  axiosInstanceService(METHOD_TYPES.get, 'vip', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const fetchVipUserService = () =>
  axiosInstanceService(METHOD_TYPES.get, 'vip/user-details', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const fetchVipSubcategoriesService = () =>
  axiosInstanceService(METHOD_TYPES.get, 'vip/sub-category', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
