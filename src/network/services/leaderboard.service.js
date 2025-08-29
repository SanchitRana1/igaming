import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

/**
 * Service to do login
 * @param {object} data - object contains username and password
 */

// eslint-disable-next-line import/prefer-default-export
export const fetchLeaderboardService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, `user/leader-board`, data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });
