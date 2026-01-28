/* eslint-disable array-bracket-spacing */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null,
  userList: [],
  betslipList: [],
  unseenMsg: 0,
  socketInstance: null,
  newMessageByWS: {},
  activeUsersCount: 0,
  sendMessageSuccess: false,
  isMessageSendingInProgress: false,
  fileValidationSize: 5242880,
  isBetslipSidebarOpened: null,
  betslipRules: '',
  isBetslipRulesLoading: false,
  supportedMessageLength: 100,
  minWagerAmountToSendMessage: 50,
  toggleNotificationStatusLoading: false,
  toggleNotificationStatusSuccess: false,
  betslipNotification: false,
  pinnedMsgLoading: false,
  pinnedMsgs: [],
};

const betslipSlice = createSlice({
  name: 'betslip',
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
    getPreviousBetslipStart: (state) => {
      state.loading = true;
    },
    getPreviousBetslipSuccess: (state, action) => ({
      ...state,
      loading: false,
      betslipList: action.payload?.reversedRows,
      // state.unseenMsg = action.payload.unSeenMentionedCount;
    }),
    getPreviousBetslipFailure: (state) => {
      state.loading = false;
      state.error = true;
    },
    setSocketInstance: (state, action) => {
      state.socketInstance = action.payload;
    },
    setNewMessageByWS: (state, action) => {
      const newBetslipList = state.betslipList.filter((obj) => obj?.status !== 'Sending');
      return {
        ...state,
        newMessageByWS: action.payload,
        betslipList: [
          ...newBetslipList,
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
        betslipList: [...state.betslipList, obj],
        sendMessageSuccess: false,
      };
    },
    sendNewMessageSuccess: (state) => {
      state.isMessageSendingInProgress = false;
      state.sendMessageSuccess = true;
    },
    sendNewMessageFailure: (state, action) => {
      const newBetslipList = state.betslipList.map((obj) =>
        obj.status === 'Sending' && obj.ownerId === action?.payload?.ownerId ? { ...obj, status: 'Failed' } : obj
      );
      return {
        ...state,
        isMessageSendingInProgress: false,
        sendMessageSuccess: false,
        betslipList: [...newBetslipList],
      };
    },
    getBetslipFileValidationStart: () => {},
    getFileValidationSuccess: (state, action) => {
      state.fileValidationSize = action.payload;
    },
    getFileValidationFailure: (state) => {
      state.fileValidationSize = initialState.fileValidationSize;
    },
    getBetslipRulesStart: (state) => {
      state.isBetslipRulesLoading = true;
    },
    getBetslipRulesSuccess: (state, action) => {
      state.betslipRules = action.payload?.value?.text;
      state.supportedMessageLength = action.payload?.value?.betslipTextLength;
      state.minWagerAmountToSendMessage = action.payload?.value?.wager;
      state.isBetslipRulesLoading = false;
    },
    getBetslipRulesFailure: (state) => {
      state.betslipRules = initialState.betslipRules;
      state.supportedMessageLength = initialState.supportedMessageLength;
      state.minWagerAmountToSendMessage = initialState.minWagerAmountToSendMessage;
      state.isBetslipRulesLoading = false;
    },
    startBetslipPoll: () => {},
    setIsBetslipSidebarOpen: (state, action) => ({
      ...state,
      // unseenMsg: action?.payload === true ? initialState.unseenMsg : state.unseenMsg,
      isBetslipSidebarOpen: action.payload,
    }),
    updateBetslipNotificationStatusStart: (state) => ({
      ...state,
      toggleNotificationStatusLoading: true,
      toggleNotificationStatusSuccess: false,
    }),
    updateBetslipNotificationStatusSuccess: (state, action) => ({
      ...state,
      toggleNotificationStatusLoading: false,
      toggleNotificationStatusSuccess: true,
      betslipNotification: action?.payload?.betslipNotification,
    }),
    updateBetslipNotificationStatusFailure: (state) => ({
      ...state,
      toggleNotificationStatusLoading: false,
      toggleNotificationStatusSuccess: false,
    }),
    setBetslipNotification: (state, action) => {
      state.betslipNotification = action.payload.betslipNotification;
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
  getPreviousBetslipStart,
  getPreviousBetslipSuccess,
  getPreviousBetslipFailure,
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
  startBetslipPoll,
  getBetslipFileValidationStart,
  getFileValidationSuccess,
  getFileValidationFailure,
  setIsBetslipSidebarOpen,
  getBetslipRulesStart,
  getBetslipRulesSuccess,
  getBetslipRulesFailure,
  updateBetslipNotificationStatusStart,
  updateBetslipNotificationStatusSuccess,
  updateBetslipNotificationStatusFailure,
  setBetslipNotification,
  getPinnedMsgStart,
  getPinnedMsgSuccess,
  getPinnedMsgFailure,
} = betslipSlice.actions;

export default betslipSlice.reducer;
