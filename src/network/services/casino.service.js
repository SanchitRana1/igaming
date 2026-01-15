import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const launchGameService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/casino/v2/launch-game', data, {
    server: microServices.SERVICE_URL_1,

    cacheConfigs: {
      cache: {
        update: {
          'recents-casino-games': 'delete',
        },
      },
    },
  });

export const getAllGamesGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/games-sub-categories', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getSubcategoryGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/games-sub-categories', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getAllCategoriesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/category', {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getAllGamesForOriginalservice = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/originals-category', {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getCategoryGames = () =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/category-games', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
export const getGameLimitsGames = () =>
  axiosInstanceService(METHOD_TYPES.get, '/responsible-gambling/get-limits', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getCasinoTransaction = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/casino/v2/transactions', data, {
    server: microServices.SERVICE_URL_1,
  });
export const getSportsbookTransaction = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-sportBook-transactions', data, {
    params: data,
    server: microServices.SERVICE_URL_1,
  });

export const getBonusTransaction = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/bonus/bonusTransactions', data, {
    params: data,
    server: microServices.SERVICE_URL_1,
  });

export const getBonusWageringTransaction = () =>
  axiosInstanceService(
    METHOD_TYPES.get,
    '/bonus/getWageringBonus',
    {},
    {
      server: microServices.SERVICE_URL_1,
    }
  );

export const getCasinoProviderService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/provider', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const addOrRemoveFavoriteService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/casino/v2/favorite',
    data,
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: {
          update: {
            'casino-favorites': 'delete',
          },
        },
      },
    }
    // data
  );
export const updateGamblingLimitService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/responsible-gambling/update-limit',
    data,
    {
      server: microServices.SERVICE_URL_1,
    }
    // data
  );

export const updateSelfExecution = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/responsible-gambling/update-self-exclusion',
    data,
    {
      server: microServices.SERVICE_URL_1,
    }
    // data
  );

export const getFavoriteGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/favorites', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
      id: 'casino-favorites',
    },
  });

export const getRecentGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/recents-casino-games', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
      id: 'recents-casino-games',
    },
  });

export const getCasinoGamesEdgeService = (id) =>
  axiosInstanceService(METHOD_TYPES.get, `/casino/v2/game-details?gameId=${id}`, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getAllProvidersService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/provider', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });

export const getProvidersGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/get-games-list', data, {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
    },
  });
