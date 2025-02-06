/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-shadow */
import axios from 'axios';
import requestInterceptor from '../../interceptors/request.interceptor';
import responseInterceptor from '../../interceptors/response.interceptor';
import config from '../../../config/app.config';

const clients = {};
const microServices = {};

// Add Multiple end-points here
const microServicesURLs = {
  SERVICE_URL_1: `${config.apiGateways.BASE_URL}`,
};

// Create Axios Client
const axiosClient = (baseUrl, config) =>
  axios.create({
    baseURL: baseUrl,
    // withCredentials: true,
    ...config,
  });

// Looping all baseUrls to create axios instance
for (const key in microServicesURLs) {
  const axiosInstance = axiosClient(microServicesURLs[key], {
    headers: {
      // 'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });
  microServices[key] = key;
  clients[key] = axiosInstance;

  // Handle request process
  requestInterceptor(axiosInstance);

  // Handle response process
  responseInterceptor(axiosInstance);
}

export { clients, microServices };
