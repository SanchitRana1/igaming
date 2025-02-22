import { METHOD_TYPES } from '@utils/constants';
import axiosInstance from '../apis';
import { microServices } from '../apis/microservice/index';

const getAdvertisements = () =>
  axiosInstance(METHOD_TYPES.get, '/common/get-advertisements', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
export default getAdvertisements;
