import axiosInstanceService from '../apis';
import { METHOD_TYPES } from '../../constants';
import { microServices } from '../apis/microservice';

export const phantomLoginService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/phantom/generateSignInData',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const verifyPhantomSignatureService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/phantom/verifySignature',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );
