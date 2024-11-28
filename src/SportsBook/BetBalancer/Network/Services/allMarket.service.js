import { getRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const getAllMarketsService = (params) =>
	getRequest(URLS.GET_ALL_MARKETS, params);

export { getAllMarketsService };
