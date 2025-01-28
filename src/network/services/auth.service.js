import axiosInstanceService from '../apis';
import { METHOD_TYPES } from '../../constants';
import { microServices } from '../apis/microservice';

/**
 * Service to do login
 * @param {object} data - object contains username and password
 */
export const loginService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/login', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const signupService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/signup', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });
/**
 * Service to do logout
 */
// export const logoutService = () => ({});
export const logoutService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/logout', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const forgetPasswordService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/forgot-password', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const getUserData = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-user', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getUserUpdatedInfo = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-user', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });

export const forgotPassword = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/forgotPassword',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const resetPassword = ({ token, password }) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/reset-password',
    {
      server: microServices.SERVICE_URL_1,
      headers: {
        Authorization: token,
      },
    },
    { password }
  );

export const changePassword = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/change-password',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const getCountriesService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/casino/get-countries', {
    server: microServices.SERVICE_URL_1,
  });

export const isUserIsAllowedToChat = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/allow-chat', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const codeVerificationService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/verify-email',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const resendOTPService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/common/resend-opt-email',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );
