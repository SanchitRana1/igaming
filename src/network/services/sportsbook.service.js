import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getTournamentsService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-tournaments', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      params: data,
      cache: false,
    },
  });

export const getSportsService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/sb/getSports', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getTopSportService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sb/getTopSports', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      params: data,
      cache: true,
    },
  });

export const getTopMatchesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sb/getTopmatches', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      params: data,
      cache: true,
    },
  });

export const getmatches = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/events', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      params: data,
      cache: false,
    },
  });

export const getSearchedMatchesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/search-matches', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      params: data,
      cache: false,
    },
  });

export const placeBetService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/sport-book/bet-placed',
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    },
    data
  );

export const singleEventService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/single-event', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const getEventMarketService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-event-markets', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const topSportMatchesService = (data = {}) =>
  axiosInstanceService(METHOD_TYPES.get, '/sb/getTopMatches', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const favoriteService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/sport-book/favorite-match',
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    },
    data
  );

export const favoriteMatchesService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-favorite-matches', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const getSettingsValuesService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/common/get-settings-values', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });
export const getMyBetsService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-betlist', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const getCashoutAmountService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/getCashoutAmount', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
      params: data,
    },
  });

export const cashoutService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/sport-book/cashOut',
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    },
    data
  );
