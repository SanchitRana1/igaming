import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getAllBonuses = (data = {}) =>
  axiosInstanceService(
    METHOD_TYPES.get,
    '/bonus/getUserBonus',
    {},
    {
      server: microServices.SERVICE_URL_1,
      ...data,
    }
  );

export const getUserBonusService = async (configs = {}) =>
  axiosInstanceService(
    METHOD_TYPES.get,
    '/bonus/getUserBonus',
    {},
    {
      server: microServices.SERVICE_URL_1,
      ...configs,
    }
  );

export const claimBonusService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/bonus/claimBonus', data, {
    server: microServices.SERVICE_URL_1,
  });

export const redeemCodeService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/bonus/redeem-code', data, {
    server: microServices.SERVICE_URL_1,
  });
