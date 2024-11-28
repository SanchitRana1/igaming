import { getRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const getMyBetsService = (params) => getRequest(URLS.MY_BET, params);

export { getMyBetsService };
