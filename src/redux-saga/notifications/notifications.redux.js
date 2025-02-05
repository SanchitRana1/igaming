import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notificationLoading: false,
  notificationData: [],
  updateNotificationLoading: false,
  updateNotificationData: [],
  notificationId: null,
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
    getUpdateNotificationStart: (state) => {
      state.updateNotificationLoading = false;
    },
    getUpdateNotificationSuccess: (state, action) => {
      state.updateNotificationLoading = true;
      state.updateNotificationData = action.payload;
      state.notificationData.data = state.notificationData?.data.map((notification) => {
        console.log(notification, 'notificationId');
        if (notification?.notification_id === action.payload.notificationId) {
          return { ...notification, is_read: action.payload.isRead };
        }
        return notification;
      });
    },
    getUpdateNotificationFailure: (state) => {
      state.updateNotificationLoading = false;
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
} = notificationsSlice.actions;

export default notificationsSlice.reducer;
