import axios from 'axios';
import { isMobile } from 'react-device-detect';
import { buildMemoryStorage, setupCache } from 'axios-cache-interceptor';
import Decimal from 'decimal.js-light';
import requestInterceptor from '../../interceptors/request.interceptor';
import responseInterceptor from '../../interceptors/response.interceptor';
import Config from '../../../config/app.config';

const clients = {};
const microServices = {};
const NAMESPACE_1 = '/api/v1';

export const cacheStorage = buildMemoryStorage();

const microServicesURLs = {
  SERVICE_URL_1: `${ Config.apiGateways.BASE_URL_1 }${ NAMESPACE_1 }`,
};

const axiosClient = (baseUrl, config) =>
  setupCache(
    axios.create({
      baseURL: baseUrl,
      withCredentials: true,
      ...config,
    }),
    {
      ttl: new Decimal(1000).times(60).times(60),
      storage: cacheStorage,
    }
  );

Object.keys(microServicesURLs).forEach((key) => {
  const axiosInstance = axiosClient(microServicesURLs[ key ], {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'Device-Type': isMobile ? 'mobile' : 'desktop',
    },
  });
  microServices[ key ] = key;
  clients[ key ] = axiosInstance;

  requestInterceptor(axiosInstance);

  responseInterceptor(axiosInstance);
});

export { clients, microServices };
