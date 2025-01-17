import { METHOD_TYPES } from '../../constants';
import axiosInstance from '../apis';
import { microServices } from '../apis/microservice/index';

const getCategoryGames = () =>
  axiosInstance(METHOD_TYPES.post, '/casino/category', {
    server: microServices.SERVICE_URL_1,
  });

export default getCategoryGames;
