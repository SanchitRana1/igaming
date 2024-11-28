import axiosInstance from 'network/apis/index';
import { microServices } from 'network/apis/microservice/index';
import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'constants/index';
import { getErrorMessageObj } from 'SportsBookNode/utils/common/functions';
import axiosClient from '../../redux-saga/services/index';

export const getCasinoProviderListService = (payload) =>
  axiosClient
    .get("/casino/v2/provider", payload)
    .then(({ data }) => data)
    .catch((error) => getErrorMessageObj(error))


export const getGameDataServices = (data) =>
  axiosInstance(METHOD_TYPES.post, '/casino/init-game', data, {
    server: microServices.SERVICE_URL_1,
    loader: LOADER_HANDLER_TYPES.table,
  });
