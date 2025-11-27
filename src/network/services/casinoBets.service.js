import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

const getAllCasinoBetsService = (data) =>
  // eslint-disable-next-line template-curly-spacing
  axiosInstanceService(
    METHOD_TYPES.get,
    `/casino/v2/all-casino-sb-bets?isPage=${data?.isPage || ''}&limit=${data?.limit || ''}&pageNo=${data?.page || 1}`,
    {
      server: microServices.SERVICE_URL_1,
      params: data,
      // cacheConfigs: {
      //   cache: false,
      // },
    }
  );

const getMyCasinoBetsService = (data) =>
  // eslint-disable-next-line template-curly-spacing
  axiosInstanceService(
    METHOD_TYPES.get,
    `/casino/v2/my-casino-bets?isPage=${data?.isPage || ''}&limit=${data?.limit || ''}&pageNo=${data?.page || 1}`,
    {
      server: microServices.SERVICE_URL_1,
      params: data,
    }
  );

export { getMyCasinoBetsService };
export default getAllCasinoBetsService;
