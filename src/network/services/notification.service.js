import { METHOD_TYPES } from 'constants/index';
import axiosInstance from 'network/apis/index';
import { microServices } from 'network/apis/microservice/index';

export const getNotificationService = (data) =>
	axiosInstance(
		METHOD_TYPES.get,
		'/common/user-notification',
		{},
		{
			server: microServices.SERVICE_URL_1,
			params: data,
		}
	);
