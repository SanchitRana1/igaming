import axiosInstanceService from '../apis';
import { METHOD_TYPES } from '../../constants';
import { microServices } from '../apis/microservice';

export const metamaskLoginService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/metamask/getNonce',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const verifyMetamaskSignatureService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/metamask/verifySignature',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );
