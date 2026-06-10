import { createSlice } from '@reduxjs/toolkit';
import { ODDS_FORMAT } from '@utils/constants';

const initialState = {
  openLoginModal: false,
  openSignupModal: false,
  openForgotPasswordModal: false,
  openRightSidebar: true,
  isBetSlipOpen: false,
  navigatePath: '',
  oddFormat: ODDS_FORMAT.EU,
  openBetslipSettings: false,
  isWithdrawDepositModalOpen: false,
  isFiatModalOpen: false,
  isPinModalOpen: false,
  isChatBoxOpen: false,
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
    toggleWithdrawDepositModal: (state, action) => {
      state.isWithdrawDepositModalOpen =
        action?.payload !== undefined ? action.payload : !state.isWithdrawDepositModalOpen;
    },
    toggleFiatModal: (state) => {
      state.isFiatModalOpen = !state.isFiatModalOpen;
    },
    togglePinModal: (state) => {
      state.isPinModalOpen = !state.isPinModalOpen;
    },
    setIsChatBoxOpen: (state, action) => {
      state.isChatBoxOpen = action.payload;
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
  toggleWithdrawDepositModal,
  toggleFiatModal,
  togglePinModal,
  setIsChatBoxOpen,
} = UISlice.actions;

export default UISlice.reducer;
