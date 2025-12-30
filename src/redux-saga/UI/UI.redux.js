import { createSlice } from '@reduxjs/toolkit';
import { ODDS_FORMAT } from '@utils/constants';

const initialState = {
  openLoginModal: false,
  openSignupModal: false,
  openForgotPasswordModal: false,
  openRightSidebar: true,
  isBetSlipOpen: false,
  isChatboxOpen: false,
  navigatePath: '',
  oddFormat: ODDS_FORMAT.EU,
  openBetslipSettings: false,
  openChatboxSettings: false,
  isWithdrawDepositModalOpen: false,
  isFiatModalOpen: false,
  isPinModalOpen: false,
  isBetslipSidebarOpen: false,
  isChatboxSidebarOpen: false,
};

const UISlice = createSlice({
  name: 'UI',
  initialState,
  reducers: {
    toggleLoginModal: (state, action) => {
      state.openLoginModal = action?.payload || !state.openLoginModal;
      state.openForgotPasswordModal = initialState.openForgotPasswordModal;
      state.openSignupModal = initialState.openSignupModal;
    },
    toggleSignUpModal: (state) => {
      state.openLoginModal = initialState.openLoginModal;
      state.openForgotPasswordModal = initialState.openForgotPasswordModal;
      state.openSignupModal = !state.openSignupModal;
    },
    toggleForgotPasswordModal: (state) => {
      state.openLoginModal = initialState.openLoginModal;
      state.openSignupModal = initialState.openSignupModal;
      state.openForgotPasswordModal = !state.openForgotPasswordModal;
    },
    resetLoginSignUpForgotPassState: (state) => {
      state.openLoginModal = initialState.openLoginModal;
      state.openSignupModal = initialState.openSignupModal;
      state.openForgotPasswordModal = initialState.openForgotPasswordModal;
      state.isPinModalOpen = initialState.isPinModalOpen;
    },
    toggleRightSidebar: (state) => {
      state.openRightSidebar = !state.openRightSidebar;
    },
    navigateTo: (state, action) => {
      state.navigatePath = action.payload;
    },
    setOddFormat: (state, action) => {
      state.oddFormat = action.payload;
    },
    toggleBetslipSettings: (state) => {
      state.openBetslipSettings = !state.openBetslipSettings;
    },
    toggleChatboxSettings: (state) => {
      state.openChatboxSettings = !state.openChatboxSettings;
    },
    toggleWithdrawDepositModal: (state) => {
      state.isWithdrawDepositModalOpen = !state.isWithdrawDepositModalOpen;
    },
    toggleFiatModal: (state) => {
      state.isFiatModalOpen = !state.isFiatModalOpen;
    },
    togglePinModal: (state) => {
      state.isPinModalOpen = !state.isPinModalOpen;
    },
    setIsBetslipSidebarOpen: (state, action) => {
      state.isBetslipSidebarOpen = action.payload;
    },
    setIsChatboxSidebarOpen: (state, action) => {
      state.isChatboxSidebarOpen = action.payload;
    },
  },
});

export const {
  toggleLoginModal,
  toggleSignUpModal,
  resetLoginSignUpForgotPassState,
  toggleRightSidebar,
  toggleForgotPasswordModal,
  navigateTo,
  setOddFormat,
  toggleBetslipSettings,
  toggleChatboxSettings,
  toggleWithdrawDepositModal,
  toggleFiatModal,
  togglePinModal,
  setIsBetslipSidebarOpen,
  setIsChatboxSidebarOpen,
} = UISlice.actions;

export default UISlice.reducer;
