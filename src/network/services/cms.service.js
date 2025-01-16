import { METHOD_TYPES } from '../../constants';
import axiosInstance from '../apis';
import { microServices } from '../apis/microservice/index';

export const getCmsData = () =>
  axiosInstance(METHOD_TYPES.get, '/common/get-cms-list', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getCmsContent = (data) =>
  axiosInstance(METHOD_TYPES.get, '/common/get-cms-pages', {
    params: data,
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
