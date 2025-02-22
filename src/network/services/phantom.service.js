import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const phantomLoginService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/phantom/generateSignInData', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const verifyPhantomSignatureService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/phantom/verifySignature', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });
