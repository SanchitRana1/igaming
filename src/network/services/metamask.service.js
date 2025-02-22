import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const metamaskLoginService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/metamask/getNonce', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const verifyMetamaskSignatureService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/metamask/verifySignature', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });
