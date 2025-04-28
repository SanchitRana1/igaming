import { METHOD_TYPES } from '@utils/constants';
import { clients, microServices } from './microservice/index';

const axiosInstanceService = (method, uri, data = {}, configs = {}) => {
  const {
    showApiSuccessMessage = false,
    successMessage = null,
    errorMessage = null,
    server = microServices.SERVICE_URL_1,
    headers = {
      'ngrok-skip-browser-warning': '69420',
    },
    params = {},
    responseType = 'json',
    handlerEnabled = true, // Check: Interceptors required or not
    loader, //= LOADER_HANDLER_TYPES.page
  } = configs;

  const axiosConfig = {
    headers,
    params,
    handlerEnabled,
    loader,
    showApiSuccessMessage,
  };

  if (responseType) {
    axiosConfig.responseType = responseType;
  }

  if (successMessage) {
    axiosConfig.successMessage = successMessage;
  }

  if (errorMessage) {
    axiosConfig.errorMessage = errorMessage;
  }

  return clients[server][method](
    uri,
    method === METHOD_TYPES.get || method === METHOD_TYPES.delete ? axiosConfig : data,
    axiosConfig
  );
};

export default axiosInstanceService;
