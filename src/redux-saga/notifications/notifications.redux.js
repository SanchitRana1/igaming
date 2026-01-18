import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notificationLoading: false,
  notificationData: [],
  updateNotificationLoading: false,
  updateNotificationData: [],
  notificationId: null,
  updatingNotificationId: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    getUserNotificationStart: (state, action) => {
      if (action.payload?.pusher) return;
      state.notificationLoading = true;
    },
    getUserNotificationSuccess: (state, action) => {
      state.notificationLoading = false;
      state.notificationData = action.payload;
    },
    getUserNotificationFailure: (state) => {
      state.notificationLoading = false;
    },
    getUpdateNotificationStart: (state, action) => {
      state.updateNotificationLoading = true;
      state.updatingNotificationId = action.payload.notificationId;
    },
    // getUpdateNotificationSuccess: (state, action) => {
    //   state.updateNotificationLoading = true;
    //   state.updateNotificationData = action.payload;
    //   state.notificationData.data = state.notificationData?.data.map((notification) => {
    //     if (notification?.notification_id === action.payload.notificationId) {
    //       return { ...notification, is_read: action.payload?.isRead };
    //     }
    //     return notification;
    //   });
    // },
    getUpdateNotificationSuccess: (state, action) => {
      state.updateNotificationLoading = false;
      state.updatingNotificationId = null;
      state.updateNotificationData = action.payload;

      const updatedNotificationId = action.payload.id;

      if (!state.notificationData?.data?.length) return;
      state.notificationData.data = state.notificationData.data.map((notification) => {
        if (String(notification.notification_id) === String(updatedNotificationId)) {
          return { ...notification, is_read: true };
        }
        return notification;
      });
    },
    getUpdateNotificationFailure: (state) => {
      state.updateNotificationLoading = false;
      state.updatingNotificationId = null;
    },
    setNotificationId: (state, action) => {
      state.notificationId = action.payload.notificationId;
    },
    pusherStart: () => {},

    pusherSuccess: (state, action) => {
      if (action?.payload?.ticketStatus) {
        state.ticketStatus = action?.payload?.ticketStatus;
      } else {
        state.appendMessage = action.payload;
      }
    },
    PusherUnsbscribe: () => {},
    // prependNotification: (state, action) => {
    //   if (!state.notificationData?.data) return;

    //   const exists = state.notificationData.data.some(
    //     (n) => n.notification_id === action.payload.notification_id
    //   );

    //   if (exists) return;

    //   state.notificationData.data = [
    //     action.payload,
    //     // ...state.notificationData.data,
    //   ];

    //   if (typeof state.notificationData.total === 'number') {
    //     state.notificationData.total += 1;
    //   }
    // },
    prependNotification: (state, action) => {
      if (!state.notificationData?.data) return;

      const incomingId =
        action.payload.notification_id ||
        action.payload.private_notification_message?.id ||
        action.payload.type + action.payload.created_at;

      const exists = state.notificationData.data.some((n) => {
        const existingId = n.notification_id || n.private_notification_message?.id || n.type + n.created_at;

        return existingId === incomingId;
      });

      if (exists) return;

      state.notificationData.data.unshift(action.payload);

      if (typeof state.notificationData.total === 'number') {
        state.notificationData.total += 1;
      }
    },
  },
});

export const {
  getUserNotificationStart,
  getUserNotificationSuccess,
  getUserNotificationFailure,
  getUpdateNotificationStart,
  getUpdateNotificationSuccess,
  getUpdateNotificationFailure,
  setNotificationId,
  pusherStart,
  pusherSuccess,
  PusherUnsbscribe,
  prependNotification,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;
