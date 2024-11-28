import { createAsyncThunk } from '@reduxjs/toolkit';
import { openSuccessToaster } from 'helpers/toaster.helpers';
import { getTranslation } from 'helpers/translations.helpers';
import {
	disputeRaiseTicketServiceRequest,
	getDisputeTicketService,
	threadDisputeTicketServiceRequest,
	ticketDetailsServiceRequest,
} from 'network/services/disputeResolution.service';

export const getDisputeTicket = createAsyncThunk(
	'fetch/dispute',
	async (data, thunkApi) => {
		try {
			const res = await getDisputeTicketService(data);
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
export const disputeQueryRaiseRequest = createAsyncThunk(
	'dispute/query-raise',
	async ({ callBack, payload, setTabToShow }, thunkApi) => {
		try {
			const res = await disputeRaiseTicketServiceRequest(payload);

			openSuccessToaster({ message: getTranslation('queryRaiseSuccess') });
			if (callBack) {
				callBack();
			}
			if (setTabToShow) {
				setTabToShow(false);
			}
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);

export const queryRaiseDetailsRequest = createAsyncThunk(
	'fetch/dispute-ticket-Details',
	async (data, thunkApi) => {
		try {
			const res = await ticketDetailsServiceRequest(data);
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
export const threadQueryRaiseRequest = createAsyncThunk(
	'dispute/thread-query-raise',
	async ({ callBack, payload }, thunkApi) => {
		try {
			const res = await threadDisputeTicketServiceRequest(payload);

			openSuccessToaster({ message: getTranslation('messageRaiseSuccess') });
			const threadId = payload?.threadId;
			thunkApi.dispatch(queryRaiseDetailsRequest({ threadId }));
			if (callBack) {
				callBack();
			}
			return res;
		} catch (error) {
			return thunkApi.rejectWithValue(
				error && error[0] && error[0]?.description
			);
		}
	}
);
