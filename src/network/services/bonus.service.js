import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getAllBonuses = (data) =>
  axiosInstanceService(
    METHOD_TYPES.get,
    '/bonus/get-user-bonus',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const claimBonusService = (data) =>
  // eslint-disable-next-line template-curly-spacing
  axiosInstanceService(
    METHOD_TYPES.post,
    '/bonus/claim',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );
