import { getRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const getSportInfoService = (params) => getRequest(URLS.GET_SPORT_INFO, params);

export { getSportInfoService };
