import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

const getAllSportsBetsService = (data) =>
  // eslint-disable-next-line template-curly-spacing
  axiosInstanceService(METHOD_TYPES.get, `/sport-book/latest-played-games?isPage=${data?.isPage || ''}`, {
    server: microServices.SERVICE_URL_1,
    // cacheConfigs: {
    //   cache: true,
    // },
  });

export default getAllSportsBetsService;
