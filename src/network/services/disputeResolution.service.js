import { LOADER_HANDLER_TYPES, METHOD_TYPES } from 'constants/index';
import axiosInstance from 'network/apis/index';
import { microServices } from 'network/apis/microservice/index';

export const getDisputeTicketService = (data) =>
	axiosInstance(
		METHOD_TYPES.get,
		'crm/dispute-management/get-ticket',
		{},
		{
			server: microServices.SERVICE_URL_1,
			params: data,
			loader: LOADER_HANDLER_TYPES.page,
		}
	);
export const disputeRaiseTicketServiceRequest = (data) =>
	axiosInstance(
		METHOD_TYPES.post,
		'/crm/dispute-management/raise-ticket',
		data,
		{
			server: microServices.SERVICE_URL_1,
			loader: LOADER_HANDLER_TYPES.submit,
		}
	);

export const ticketDetailsServiceRequest = (data) =>
	axiosInstance(
		METHOD_TYPES.get,
		'/crm/dispute-management/get-ticket-details',
		{},
		{
			server: microServices.SERVICE_URL_1,
			params: data,
			loader: LOADER_HANDLER_TYPES.page,
		}
	);

export const threadDisputeTicketServiceRequest = (data) =>
	axiosInstance(
		METHOD_TYPES.post,
		'/crm/dispute-management/create-message',
		data,
		{
			server: microServices.SERVICE_URL_1,
			loader: LOADER_HANDLER_TYPES.submit,
		}
	);
