import { getRequest } from '../Axios/axios';
import { URLS } from '../urlConfig';

const getSettingsService = (data) => getRequest(URLS.SETTINGS, data);

export { getSettingsService };
