import { getAuthToken } from '../../../utils/tokenOps';

const requestHandler = (request) => {
  localStorage.removeItem('unAuthorized');
  if (request?.handlerEnabled) {
    const authToken = getAuthToken();
    request.withCredentials = true;
    if (authToken) {
      request.headers.Authorization = `${ authToken }`;
    }
  }

  return request;
};

export default requestHandler;
