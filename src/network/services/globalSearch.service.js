import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

const globalSearchService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/get-games-list', {
    server: microServices.SERVICE_URL_1,
    params: data,
  });

export default globalSearchService;
