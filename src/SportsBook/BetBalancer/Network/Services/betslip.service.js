import { postRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const placeSportsbookBetService = (data) => postRequest(URLS.PLACE_BET, data);

export { placeSportsbookBetService };
