import { getRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const getSportsService = () => getRequest(URLS.GET_SPORTS);

export { getSportsService };
