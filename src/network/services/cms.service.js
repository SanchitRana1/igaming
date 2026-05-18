import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getCmsData = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/getCMS', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const getCmsContent = (data) =>
  axiosInstanceService(METHOD_TYPES.get, `/user/getCMS/?slug=${data?.slug}`, data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });
