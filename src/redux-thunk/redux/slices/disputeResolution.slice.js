import { createSlice, current } from '@reduxjs/toolkit';

import {
	getDisputeTicket,
	disputeQueryRaiseRequest,
	queryRaiseDetailsRequest,
	threadQueryRaiseRequest,
} from 'redux-thunk/thunk/disputeResolution.thunk';

const initialState = {
	showDisputePopup: false,
	disputeTicketData: null,
	disputeTicketDetailsData: null,
	disputeTicketError: '',
	disputeTicketLoading: false,
};

const {
	actions: {
		setShowDisputePopup,
		setRecentDisputeDataSuccess,
		setRecentContentDataSuccess,
	},
	reducer,
} = createSlice({
	name: 'disputeResolution',
	initialState,
	reducers: {
		setShowDisputePopup: (state, action) => ({
			...state,
			showDisputePopup: action.payload,
		}),
		// eslint-disable-next-line consistent-return
		setRecentDisputeDataSuccess: (state, payload) => {
			const currentState = current(state);
			const currentThreadTickets =
				currentState?.disputeTicketData?.threadTickets;
			if (currentThreadTickets) {
				const updatedThreadTickets = currentThreadTickets.map((data) => {
					if (data?.id === payload?.payload?.threadMessage?.threadId) {
						return {
							...data,
							unread_message_count:
								(parseInt(data?.unread_message_count, 10) || 0) + 1,
						};
					}

					return data;
				});
				// eslint-disable-next-line no-param-reassign
				state.disputeTicketData.threadTickets = updatedThreadTickets;
			}
		},
		setRecentContentDataSuccess: (state, payload) => {
			// const currentState = current(state);
			const contentData =
				state?.disputeTicketDetailsData?.mainThread?.threadMessages;
			const threadId = contentData?.[0]?.threadId;

			if (
				contentData?.length &&
				threadId &&
				threadId === payload?.payload?.threadMessage?.threadId
			) {
				contentData?.push(payload?.payload?.threadMessage);
			}
		},
	},

	extraReducers: (builder) => {
		builder

			.addCase(disputeQueryRaiseRequest.pending, (state) => ({
				...state,
				disputeTicketLoading: true,
			}))
			.addCase(disputeQueryRaiseRequest.fulfilled, (state) => ({
				...state,
				disputeTicketLoading: false,
			}))
			.addCase(disputeQueryRaiseRequest.rejected, (state, action) => ({
				...state,
				disputeTicketLoading: false,
				depositError: action.payload,
			}))

			.addCase(threadQueryRaiseRequest.pending, (state) => ({
				...state,
				disputeTicketLoading: true,
			}))
			.addCase(threadQueryRaiseRequest.fulfilled, (state) => ({
				...state,
				disputeTicketLoading: false,
			}))
			.addCase(threadQueryRaiseRequest.rejected, (state, action) => ({
				...state,
				disputeTicketLoading: false,
				depositError: action.payload,
			}))
			.addCase(getDisputeTicket.pending, (state) => ({
				...state,
				disputeTicketLoading: true,
			}))
			.addCase(getDisputeTicket.fulfilled, (state, action) => ({
				...state,
				disputeTicketData: action.payload,
				disputeTicketLoading: false,
			}))
			.addCase(queryRaiseDetailsRequest.pending, (state) => ({
				...state,
				disputeTicketLoading: true,
			}))
			.addCase(queryRaiseDetailsRequest.fulfilled, (state, action) => ({
				...state,
				disputeTicketDetailsData: action.payload,
				disputeTicketLoading: false,
			}));
	},
});

export default reducer;
export {
	setShowDisputePopup,
	setRecentDisputeDataSuccess,
	setRecentContentDataSuccess,
};
