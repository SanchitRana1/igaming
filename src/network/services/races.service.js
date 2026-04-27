import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

/**
 * Service to do login
 * @param {object} data - object contains username and password
 */

// eslint-disable-next-line import/prefer-default-export
export const fetchActiveRaceConfigService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/active-race-configs', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const fetchWeeklyRaceService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/weekly-race-leaderboard', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const fetchMonthlyRaceService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/monthly-race-leaderboard', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const fetchActiveRacesConfigsService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/active-race-configs', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
