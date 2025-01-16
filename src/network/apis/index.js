import { METHOD_TYPES } from '../../constants';
import { clients, microServices } from './microservice/index';

const axiosInstance = (method, url, configs = {}, data = {}) => {
  const {
    server = microServices.SERVICE_URL_1,
    headers = {},
    params = {},
    responseType = 'json',
    handlerEnabled = true,
    cacheConfigs = {
      cache: false,
    },
  } = configs;

  const axiosConfig = {
    headers,
    params,
    handlerEnabled,
    ...cacheConfigs,
  };
  if (responseType) {
    axiosConfig.responseType = responseType;
  }

  return clients[ server ][ method ](
    url,
    method === METHOD_TYPES.get || method === METHOD_TYPES.delete ? axiosConfig : data,
    axiosConfig
  );
};

export default axiosInstance;
