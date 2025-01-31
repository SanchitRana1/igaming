import { LOADER_HANDLER_TYPES, METHOD_TYPES } from '../../constants';
import axiosInstance from '../apis';
import { microServices } from '../apis/microservice/index';

export const getUserKycData = () =>
  axiosInstance(METHOD_TYPES.get, '/user/user-kyc', {
    server: microServices.SERVICE_URL_1,
    loader: LOADER_HANDLER_TYPES.content,
  });

export const updateUserKycData = (data) =>
  axiosInstance(
    METHOD_TYPES.post,
    '/user/update-kyc',
    {
      server: microServices.SERVICE_URL_1,
      loader: LOADER_HANDLER_TYPES.content,
    },
    data
  );

export const addKycId = (data) =>
  axiosInstance(
    METHOD_TYPES.post,
    '/user/add-kyc-id',
    {
      server: microServices.SERVICE_URL_1,
      loader: LOADER_HANDLER_TYPES.content,
    },
    data
  );
