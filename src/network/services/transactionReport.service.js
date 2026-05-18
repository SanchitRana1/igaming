import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

const getTransactions = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-transactions', {
    server: microServices.SERVICE_URL_1,
    params: data,
  });

export default getTransactions;
