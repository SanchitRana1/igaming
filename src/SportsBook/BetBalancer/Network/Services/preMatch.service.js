import { getRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const getPreMatchesService = (params) =>
	getRequest(URLS.GET_PREMATCHES, params);

export { getPreMatchesService };
