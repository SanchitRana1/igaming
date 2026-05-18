import { METHOD_TYPES } from '@utils/constants';
import axiosInstanceService from '../apis';
import { microServices } from '../apis/microservice';

/**
 * Service to post new message
 */
export const postMessage = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    'user/send-player-chat-message',
    {
      server: microServices.SERVICE_URL_1,
      headers: { 'Content-Type': 'multipart/form-data' },
    },
    data
  );

/**
 * Service to get user previous chat
 * @param {object} data - object contains username and password
 */
export const getPrevousChatsList = (language) =>
  axiosInstanceService(METHOD_TYPES.get, `/user/chat-previous-message`, {
    server: microServices.SERVICE_URL_1,
    params: { language },
  });

/**
 * Service to get updated unseen count for chat
 */
export const updateUnseenCount = () =>
  axiosInstanceService(METHOD_TYPES.post, '/user/update-unseen-count', {
    server: microServices.SERVICE_URL_1,
  });

/**
 * Service to get active user list for chat
 */
export const getUsersList = (search) =>
  axiosInstanceService(METHOD_TYPES.get, `/user/mention-user-list`, {
    server: microServices.SERVICE_URL_1,
    params: search,
  });

/**
 * Service to get file size validaton
 */
export const getFileSizeValidation = () =>
  axiosInstanceService(METHOD_TYPES.get, `/user/chat-file-validation`, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

/**
 * Service to get chat rules
 */
export const getChatRules = () =>
  axiosInstanceService(METHOD_TYPES.get, `/user/get-chat-rules`, {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: true,
    },
  });

export const updateChatNotificationStatus = (data) =>
  axiosInstanceService(
    METHOD_TYPES.post,
    'user/chat-notification-status',
    {
      server: microServices.SERVICE_URL_1,
    },
    data
  );

export const getPinnedMsgsService = () =>
  axiosInstanceService(METHOD_TYPES.get, 'user/get-pinned-message', {
    server: microServices.SERVICE_URL_1,
    cacheConfigs: {
      cache: false,
    },
  });
