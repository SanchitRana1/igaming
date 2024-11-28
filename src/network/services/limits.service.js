import axiosInstance from 'network/apis/index';
import { microServices } from 'network/apis/microservice/index';
import { SuccessMessage } from 'network/messages/successMessages';
import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'constants/index';

export const setDailyLimitService = (params) =>
	axiosInstance(
		METHOD_TYPES.post,
		'/responsible-gambling/update-limit',
		params?.data,
		{
			server: microServices.SERVICE_URL_1,
			loader: LOADER_HANDLER_TYPES.submit,
			successMessage: SuccessMessage.limitUpdated,
		}
	);

export const setDepositLimitService = (params) =>
	axiosInstance(METHOD_TYPES.post, '/user/set-deposit-limit', params?.data, {
		server: microServices.SERVICE_URL_1,
		loader: LOADER_HANDLER_TYPES.submit,
		successMessage: SuccessMessage.depositLimit,
	});

export const setLossLimitService = (params) =>
	axiosInstance(METHOD_TYPES.post, '/user/set-loss-limit', params?.data, {
		server: microServices.SERVICE_URL_1,
		loader: LOADER_HANDLER_TYPES.submit,
		successMessage: SuccessMessage.lossLimit,
	});

export const setDisableUntilService = (params) =>
	axiosInstance(
		METHOD_TYPES.post,
		'/responsible-gambling/update-self-exclusion',
		params?.data,
		{
			server: microServices.SERVICE_URL_1,
			loader: LOADER_HANDLER_TYPES.submit,
			successMessage: SuccessMessage.accountDisable,
		}
	);

export const setSessionTimeService = (params) =>
	axiosInstance(METHOD_TYPES.post, '/user/update-session-limit', params?.data, {
		server: microServices.SERVICE_URL_1,
		loader: LOADER_HANDLER_TYPES.submit,
		successMessage: SuccessMessage.sessionTimeout,
	});

export const getLimitTableService = () =>
	axiosInstance(METHOD_TYPES.get, `/responsible-gambling/get-limits`, {
		server: microServices.SERVICE_URL_1,
	});
