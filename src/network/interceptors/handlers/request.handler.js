import { getAuthToken, getLocalLanguage } from '../../../helpers/cookie.helpers';

const requestHandler = (request) => {
  // if (request?.handlerEnabled) {
  const authToken = getAuthToken();
  // request.withCredentials = true;
  if (authToken) {
    request.headers.Authorization = `Bearer ${authToken}`;
    request.headers['access-token'] = authToken;
    // request.headers.cookie = `AccessToken=${authToken}`;
    // request.headers.Cookie = `AccessToken=${authToken}`;
  }
  const localLanguage = getLocalLanguage();
  if (localLanguage) {
    request.headers['Accept-Language'] = localLanguage;
  }
  const { params } = request;
  const filteredParams = {};
  Object.keys(params || {}).forEach((key) => {
    if (params[key] === '' || params[key] === '' || params[key] === null || params[key] === undefined) {
      // filteredParams[key] = params[key];
    } else {
      filteredParams[key] = params[key];
    }
  });
  request.params = { ...filteredParams };
  return request;
  // }

  // return request;
};

export default requestHandler;
