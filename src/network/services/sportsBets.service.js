import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const getAllSportsBetsService = (data) =>
  // eslint-disable-next-line template-curly-spacing
  axiosInstanceService(METHOD_TYPES.get, `/sport-book/latest-played-games?isPage=${data?.isPage || ''}`, {
    server: microServices.SERVICE_URL_1,
    // cacheConfigs: {
    //   cache: true,
    // },
  });

export const getBetInfoService = (id) =>
  axiosInstanceService(METHOD_TYPES.get, `/sport-book/get-betlist?betslipId=${id}`, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });
