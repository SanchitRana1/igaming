/* eslint-disable array-bracket-spacing */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null,
  userList: [],
  chatboxList: [],
  unseenMsg: 0,
  socketInstance: null,
  newMessageByWS: {},
  activeUsersCount: 0,
  sendMessageSuccess: false,
  isMessageSendingInProgress: false,
  fileValidationSize: 5242880,
  isChatboxSidebarOpened: null,
  chatboxRules: '',
  isChatboxRulesLoading: false,
  supportedMessageLength: 100,
  minWagerAmountToSendMessage: 50,
  toggleNotificationStatusLoading: false,
  toggleNotificationStatusSuccess: false,
  chatboxNotification: false,
  pinnedMsgLoading: false,
  pinnedMsgs: [],
};

const chatboxSlice = createSlice({
  name: 'chatbox',
  initialState,
  reducers: {
    getUserListStart: (state) => {
      state.loading = true;
    },
    getUserListSuccess: (state, action) => {
      state.loading = true;
      state.userList = action.payload;
    },
    getUserListFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    getPreviousChatboxStart: (state) => {
      state.loading = true;
    },
    getPreviousChatboxSuccess: (state, action) => ({
      ...state,
      loading: false,
      chatboxList: action.payload?.reversedRows,
      // state.unseenMsg = action.payload.unSeenMentionedCount;
    }),
    getPreviousChatboxFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    setSocketInstance: (state, action) => {
      state.socketInstance = action.payload;
    },
    setNewMessageByWS: (state, action) => {
      const newChatboxList = state.chatboxList.filter((obj) => obj?.status !== 'Sending');
      return {
        ...state,
        newMessageByWS: action.payload,
        chatboxList: [
          ...newChatboxList,
          {
            ...action.payload,
            user: { isPrivate: null, username: action.payload.username },
          },
        ],
      };
    },
    setPlayerUnseenMessage: (state, action) => ({
      ...state,
      unseenMsg: Number(action?.payload) === 0 ? 0 : Number(state.unseenMsg) + 1,
      // newMessageByWS: {},
    }),
    updateUnseenCountStart: (state, action) => ({
      ...state,
      unseenMsg: action?.payload,
    }),
    updateUnseenCountFailure: (state) => ({
      ...state,
    }),
    updateUnseenCountSuccess: (state) => ({
      ...state,
      unseenMsg: 0,
    }),
    setActivePlayers: (state, action) => ({
      ...state,
      activeUsersCount: action.payload,
    }),
    sendNewMessageStart: (state, action) => {
      const obj = {
        id: '',
        createdAt: new Date(),
        filePath: action.payload?.file,
        message: action?.payload?.textMessage,
        ownerId: action?.payload?.ownerId,
        preview: action?.payload?.preview,
        status: 'Sending',
        user: { isPrivate: null, username: action?.payload?.username || '' },
      };
      return {
        ...state,
        isMessageSendingInProgress: true,
        chatboxList: [...state.chatboxList, obj],
        sendMessageSuccess: false,
      };
    },
    sendNewMessageSuccess: (state) => {
      state.isMessageSendingInProgress = false;
      state.sendMessageSuccess = true;
    },
    sendNewMessageFailure: (state, action) => {
      const newChatboxList = state.chatboxList.map((obj) =>
        obj.status === 'Sending' && obj.ownerId === action?.payload?.ownerId ? { ...obj, status: 'Failed' } : obj
      );
      return {
        ...state,
        isMessageSendingInProgress: false,
        sendMessageSuccess: false,
        chatboxList: [...newChatboxList],
      };
    },
    getChatboxFileValidationStart: () => {},
    getFileValidationSuccess: (state, action) => {
      state.fileValidationSize = action.payload;
    },
    getFileValidationFailure: (state) => {
      state.fileValidationSize = initialState.fileValidationSize;
    },
    getChatboxRulesStart: (state) => {
      state.isChatboxRulesLoading = true;
    },
    getChatboxRulesSuccess: (state, action) => {
      state.chatboxRules = action.payload?.value?.text;
      state.supportedMessageLength = action.payload?.value?.chatboxTextLength;
      state.minWagerAmountToSendMessage = action.payload?.value?.wager;
      state.isChatboxRulesLoading = false;
    },
    getChatboxRulesFailure: (state) => {
      state.chatboxRules = initialState.chatboxRules;
      state.supportedMessageLength = initialState.supportedMessageLength;
      state.minWagerAmountToSendMessage = initialState.minWagerAmountToSendMessage;
      state.isChatboxRulesLoading = false;
    },
    startChatboxPoll: () => {},
    setIsChatboxSidebarOpen: (state, action) => ({
      ...state,
      // unseenMsg: action?.payload === true ? initialState.unseenMsg : state.unseenMsg,
      isChatboxSidebarOpen: action.payload,
    }),
    updateChatboxNotificationStatusStart: (state) => ({
      ...state,
      toggleNotificationStatusLoading: true,
      toggleNotificationStatusSuccess: false,
    }),
    updateChatboxNotificationStatusSuccess: (state, action) => ({
      ...state,
      toggleNotificationStatusLoading: false,
      toggleNotificationStatusSuccess: true,
      chatboxNotification: action?.payload?.chatboxNotification,
    }),
    updateChatboxNotificationStatusFailure: (state) => ({
      ...state,
      toggleNotificationStatusLoading: false,
      toggleNotificationStatusSuccess: false,
    }),
    setChatboxNotification: (state, action) => {
      state.chatboxNotification = action.payload.chatboxNotification;
    },
    getPinnedMsgStart: (state) => {
      state.pinnedMsgLoading = true;
    },
    getPinnedMsgSuccess: (state, action) => {
      state.pinnedMsgLoading = false;
      state.pinnedMsgs = action.payload.pinnedMsgs;
    },
    getPinnedMsgFailure: (state) => {
      state.pinnedMsgLoading = false;
    },
  },
});

export const {
  getUserListStart,
  getUserListSuccess,
  getUserListFailure,
  getPreviousChatboxStart,
  getPreviousChatboxSuccess,
  getPreviousChatboxFailure,
  setSocketInstance,
  setNewMessageByWS,
  setPlayerUnseenMessage,
  updateUnseenCountStart,
  updateUnseenCountFailure,
  updateUnseenCountSuccess,
  setActivePlayers,
  sendNewMessageStart,
  sendNewMessageSuccess,
  sendNewMessageFailure,
  startChatboxPoll,
  getChatboxFileValidationStart,
  getFileValidationSuccess,
  getFileValidationFailure,
  setIsChatboxSidebarOpen,
  getChatboxRulesStart,
  getChatboxRulesSuccess,
  getChatboxRulesFailure,
  updateChatboxNotificationStatusStart,
  updateChatboxNotificationStatusSuccess,
  updateChatboxNotificationStatusFailure,
  setChatboxNotification,
  getPinnedMsgStart,
  getPinnedMsgSuccess,
  getPinnedMsgFailure,
} = chatboxSlice.actions;

export default chatboxSlice.reducer;
