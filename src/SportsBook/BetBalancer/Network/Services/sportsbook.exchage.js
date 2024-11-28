import { getRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const getSportBookExchangeService = (params) =>
	getRequest(URLS.GET_SPORT_BOOK_EXCHANGE, params);

export { getSportBookExchangeService };
