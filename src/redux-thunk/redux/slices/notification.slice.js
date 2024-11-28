import { createSlice, current } from '@reduxjs/toolkit';

import { getNotificationData } from 'redux-thunk/thunk/notification.thunk';
import { playNotificationSound } from '../../../utils/notificationSound';

const initialState = {
	notificationDataLoading: false,
	notificationData: {
		notification: [],
	},

	notificationDataError: '',
	showNotificationPopup: false,
	notificationCount: [],
};

const {
	actions: {
		getNotificationDataSuccess,
		getNotificationDataStart,
		getNotificationDataFail,
		setRecentDataSuccess,
		setShowNotificationPopup,
		resetNotificationCount,
		setReadMessage,
	},
	reducer,
} = createSlice({
	name: 'notification',
	initialState,
	reducers: {
		getNotificationDataSuccess: (state, action) => ({
			...state,
			notificationDataLoading: false,
			notificationData: action?.payload,
		}),

		getNotificationDataStart: (state) => ({
			...state,
			notificationDataLoading: true,
		}),
		getNotificationDataFail: (state) => ({
			...state,
			notificationDataLoading: false,
			notificationDataError: true,
		}),

		getNotificationUserDataSuccess: (state, action) => ({
			...state,
			notificationDataLoading: false,
			notificationData: action.payload,
		}),

		setRecentDataSuccess: (state, { payload }) => {
			const currentState = current(state);
			const getNotificationCount = (notificationCount) => {
				if (notificationCount > 0) {
					const count = notificationCount + 1;

					return count;
				}
				return 1;
			};
			return {
				...currentState,
				notificationData: {
					...currentState.notificationData,
					notification: [
						{
							...payload,
							isRecent: true,
						},
						...(currentState.notificationData?.notification || []),
					],
				},
				notificationCount: getNotificationCount(
					playNotificationSound(),
					currentState?.notificationCount
				) || initialState?.notificationCount,
			};
		},
		setReadMessage: (state, { payload }) => {
			const currentState = current(state);
			const updatedNotifications =
				currentState.notificationData.notification.map((notification) =>
					notification.id === payload
						? { ...notification, isRecent: false }
						: notification
				);
			return {
				...currentState,
				notificationData: {
					...currentState.notificationData,
					notification: updatedNotifications,
				},
			};
		},
		resetNotificationCount: (state) => ({
			...state,
			notificationCount: 0,
		}),
	},
	extraReducers: (builder) => {
		builder
			.addCase(getNotificationData.pending, (state) => ({
				...state,
				notificationDataLoading: true,
			}))
			.addCase(getNotificationData.fulfilled, (state, action) => {
				if (action?.payload?.notification) {
					const { notification, ...rest } = action.payload;
					return {
						...state,
						notificationDataLoading: false,
						notificationData: {
							notification: [
								...state.notificationData.notification,
								...notification,
							],
							...rest,
						},
					};
				}
				return null;
			})
			.addCase(getNotificationData.rejected, (state, action) => ({
				...state,
				notificationDataLoading: false,
				notificationDataError: action.payload,
			}));
	},
});

export default reducer;
export {
	getNotificationDataStart,
	getNotificationDataSuccess,
	getNotificationDataFail,
	setRecentDataSuccess,
	setShowNotificationPopup,
	resetNotificationCount,
	setReadMessage,
};
