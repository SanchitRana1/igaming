import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

export const fetchUserService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-user', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const updateUserProfileService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/updateProfile ', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const changePasswordService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/changePassword', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const fetchCountryService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/get-countries', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const uploadProfilePicService = (data) =>
  axiosInstanceService(METHOD_TYPES.post, '/user/uploadProfileImage', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });

export const deleteProfilePicService = (data) =>
  axiosInstanceService(METHOD_TYPES.get, '/user/deleteProfileImage', data, {
    server: microServices.SERVICE_URL_1,
    handlerEnabled: true,
  });
