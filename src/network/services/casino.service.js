import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const launchGameService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/casino/v2/launch-game',
    {
      server: microServices.SERVICE_URL_1,
      // cacheConfigs: {
      //   cache: {
      //     update: {
      //       'recents-casino-games': 'delete',
      //     },
      //   },
      // },
    },
    data
  );

export const getAllGamesGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/v2/games', {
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

export const getCasinoTransaction = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/casino/transactions',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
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
    {
      server: microServices.SERVICE_URL_1,
      cacheConfigs: {
        cache: {
          update: {
            'casino-favorites': 'delete',
          },
        },
      },
    },
    data
  );
export const getFavoriteGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/favorites', {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
      id: 'casino-favorites',
    },
  });

export const getRecentGamesService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/recents-casino-games', {
    server: microServices.SERVICE_URL_1,
    params: data,
    cacheConfigs: {
      cache: true,
      id: 'recents-casino-games',
    },
  });
