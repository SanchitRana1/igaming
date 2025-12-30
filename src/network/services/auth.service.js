import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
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

export const googleService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/googleLogin', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const twitchService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/twitchLogin', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const signupService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/signup', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const logoutService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/logout', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const verifyEmailService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/verifyEmail', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });
export const registrationCountService = () =>
  axiosInstanceService(METHOD_TYPES.post, '/user/registration-count', null, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const sendVerifyEmailService = (data) =>
  axiosInstanceService(METHOD_TYPES.put, '/user/send-verification-mail', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const forgetPasswordService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/forgotPassword', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: false,
  });

export const resetForgetPasswordService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/verifyPasswordToken', data, {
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

export const isUserIsAllowedToBetslip = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/allow-betslip', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const codeVerificationService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/verify-email', data, {
    server: microServices.SERVICE_URL_1,
  });
export const codeVerificationLoginService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/verify-2FA', data, {
    params: data,
    server: microServices.SERVICE_URL_1,
  });

export const resendOTPService = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    '/user/resend-opt-email',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );
export const resendOTP2FAService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/resend-otp-2FA', null, {
    params: data,
    server: microServices.SERVICE_URL_1,
  });

export const getWaitlistService = () =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-waitlist', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const getWaitlistUserDetailsService = (id) =>
  axiosInstanceService(METHOD_TYPES.get, `/user/waitlist-user-details?userId=${id}`, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });
