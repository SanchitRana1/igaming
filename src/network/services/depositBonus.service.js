import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const verifyBonusCodeService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/bonus/apply-bonus',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const tncAcceptanceService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/bonus/deactivat-bonus',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );
