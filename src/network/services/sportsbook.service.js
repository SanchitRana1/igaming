import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getTournamentsService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-tournaments', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getSportsService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/getTopSports', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getHomeMarketsService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-home-markets', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });
export const getSportsAllService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-sports', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getSportsEventService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-sport-events', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });
export const getFeaturedSportsEventService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-featured-leagues', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getTournamentEventService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-tournament-events', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getmatches = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-tournament-events', data, {
    server: microServices.SERVICE_URL_1,
    params: data,

    cacheConfigs: {
      params: data,
      cache: true,
    },
  });

export const getSearchedMatchesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/search-matches', data, {
    server: microServices.SERVICE_URL_1,
    params: data,

    cacheConfigs: {
      // params: data,
      cache: false,
    },
  });

export const placeBetService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/sport-book/bet-placed', data, {
    server: microServices.SERVICE_URL_1,
    // params: data,
    cacheConfigs: {
      cache: false,
    },
  });

export const getCbOddsService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/sport-book/cb-odds', data, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const singleEventService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/single-event', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
      params: data,
    },
  });

export const getEventMarketService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-event-markets', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const topSportMatchesService = (data = {}) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-events', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const favoriteService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/sport-book/favorite-match',
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: true,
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
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/get-betlist', data, {
    server: microServices.SERVICE_URL_1,
    params: data,

    cacheConfigs: {
      cache: false,
    },
  });

export const getCashoutAmountService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/getCashoutAmount', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: false,
    },
  });

export const cashoutService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/sport-book/cashOut',
    data,
    {
      params: data,
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: false,
      },
    },
    data
  );

export const topLiveMatchesService = (data = {}) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/getTopEvents', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const sportsbookSearchMatchesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/sport-book/search-events', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: false,
    },
  });
