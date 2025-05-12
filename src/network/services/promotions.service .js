import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getPromotionsData = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/getBlogs', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
    params: data,
  });

export const getPromotionsContent = (data) =>
  axiosInstanceService(METHOD_TYPES.get, `/user/getBlogs/?slug=${data?.slug}`, data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });
