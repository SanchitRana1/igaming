import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'constants/index';
import axiosInstance from 'network/apis/index';
import { microServices } from 'network/apis/microservice/index';
// import { SuccessMessage } from 'network/messages/successMessages';

/**
 * Service to update user info
//  * @param {object} data - object contains name to be updated for user
 */
export const withdrawAmountServiceRequest = (data) =>
	axiosInstance(METHOD_TYPES.post, '/payment/skrill/withdraw', data, {
		server: microServices.SERVICE_URL_1,
		loader: LOADER_HANDLER_TYPES.submit,
	});
export const withdrawNatellerAmountServiceRequest = (data) =>
	axiosInstance(METHOD_TYPES.post, '/payment/neteller/withdraw', data, {
		server: microServices.SERVICE_URL_1,
		loader: LOADER_HANDLER_TYPES.submit,
	});
export const withdrawCoinPaymentAmountServiceRequest = (data) =>
	axiosInstance(METHOD_TYPES.post, '/payment/coin-payments/withdraw', data, {
		server: microServices.SERVICE_URL_1,
		loader: LOADER_HANDLER_TYPES.submit,
	});
