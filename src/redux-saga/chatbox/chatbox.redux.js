/* eslint-disable array-bracket-spacing */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null,
  userList: [],
  chatList: [],
  unseenMsg: 0,
  socketInstance: null,
  newMessageByWS: {},
  activeUsersCount: 0,
  sendMessageSuccess: false,
  isMessageSendingInProgress: false,
  fileValidationSize: 5242880,
  isChatBoxOpened: null,
  chatRules: '',
  isChatRulesLoading: false,
  supportedMessageLength: 100,
  minWagerAmountToSendMessage: 50,
  toggleNotificationStatusLoading: false,
  toggleNotificationStatusSuccess: false,
  chatNotification: false,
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
    getPreviousChatsStart: (state) => {
      state.loading = true;
    },
    getPreviousChatsSuccess: (state, action) => ({
      ...state,
      loading: false,
      chatList: action.payload?.reversedRows,
      // state.unseenMsg = action.payload.unSeenMentionedCount;
    }),
    getPreviousChatsFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    setSocketInstance: (state, action) => {
      state.socketInstance = action.payload;
    },
    setNewMessageByWS: (state, action) => {
      const newChatList = state.chatList.filter((obj) => obj?.status !== 'Sending');
      return {
        ...state,
        newMessageByWS: action.payload,
        chatList: [
          ...newChatList,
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
        chatList: [...state.chatList, obj],
        sendMessageSuccess: false,
      };
    },
    sendNewMessageSuccess: (state) => {
      state.isMessageSendingInProgress = false;
      state.sendMessageSuccess = true;
    },
    sendNewMessageFailure: (state, action) => {
      const newChatList = state.chatList.map((obj) =>
        obj.status === 'Sending' && obj.ownerId === action?.payload?.ownerId ? { ...obj, status: 'Failed' } : obj
      );
      return {
        ...state,
        isMessageSendingInProgress: false,
        sendMessageSuccess: false,
        chatList: [...newChatList],
      };
    },
    getChatFileValidationStart: () => {},
    getFileValidationSuccess: (state, action) => {
      state.fileValidationSize = action.payload;
    },
    getFileValidationFailure: (state) => {
      state.fileValidationSize = initialState.fileValidationSize;
    },
    getChatRulesStart: (state) => {
      state.isChatRulesLoading = true;
    },
    getChatRulesSuccess: (state, action) => {
      state.chatRules = action.payload?.value?.text;
      state.supportedMessageLength = action.payload?.value?.chatTextLength;
      state.minWagerAmountToSendMessage = action.payload?.value?.wager;
      state.isChatRulesLoading = false;
    },
    getChatRulesFailure: (state) => {
      state.chatRules = initialState.chatRules;
      state.supportedMessageLength = initialState.supportedMessageLength;
      state.minWagerAmountToSendMessage = initialState.minWagerAmountToSendMessage;
      state.isChatRulesLoading = false;
    },
    startChatPoll: () => {},
    setIsChatBoxOpened: (state, action) => ({
      ...state,
      // unseenMsg: action?.payload === true ? initialState.unseenMsg : state.unseenMsg,
      isChatBoxOpened: action.payload,
    }),
    updateChatNotificationStatusStart: (state) => ({
      ...state,
      toggleNotificationStatusLoading: true,
      toggleNotificationStatusSuccess: false,
    }),
    updateChatNotificationStatusSuccess: (state, action) => ({
      ...state,
      toggleNotificationStatusLoading: false,
      toggleNotificationStatusSuccess: true,
      chatNotification: action?.payload?.chatNotification,
    }),
    updateChatNotificationStatusFailure: (state) => ({
      ...state,
      toggleNotificationStatusLoading: false,
      toggleNotificationStatusSuccess: false,
    }),
    setChatNotification: (state, action) => {
      state.chatNotification = action.payload.chatNotification;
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
  getPreviousChatsStart,
  getPreviousChatsSuccess,
  getPreviousChatsFailure,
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
  startChatPoll,
  getChatFileValidationStart,
  getFileValidationSuccess,
  getFileValidationFailure,
  setIsChatBoxOpened,
  getChatRulesStart,
  getChatRulesSuccess,
  getChatRulesFailure,
  updateChatNotificationStatusStart,
  updateChatNotificationStatusSuccess,
  updateChatNotificationStatusFailure,
  setChatNotification,
  getPinnedMsgStart,
  getPinnedMsgSuccess,
  getPinnedMsgFailure,
} = chatboxSlice.actions;

export default chatboxSlice.reducer;
