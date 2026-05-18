import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  verificationLoading: false,
  verificationSuccess: false,
  verificationResult: null,
  showConfirmationModal: false,
  verificationRequest: null,

  isBonusAcceptanceLoading: false,
  istncAcceptanceSuccess: false,
  bonusApplicationNoteDetails: null,
};

const depositBonusSlice = createSlice({
  name: 'depositBonus',
  initialState,
  reducers: {
    setBonusApplicationNote: (state, action) => {
      state.bonusApplicationNoteDetails = action?.payload;
    },
    bonusVerificationStart: (state) => {
      state.verificationloading = true;
      state.verificationSuccess = false;
      state.bonusApplicationNoteDetails = initialState.bonusApplicationNoteDetails;
    },
    bonusVerificationSuccess: (state, action) => {
      state.verificationloading = false;
      state.verificationSuccess = true;
      state.verificationResult = action.payload?.result;
      state.verificationRequest = action?.payload?.request;
    },
    bonusVerificationFailure: (state) => {
      state.verificationloading = false;
      state.verificationSuccess = false;
    },
    tncAcceptanceStart: (state) => {
      state.isBonusAcceptanceLoading = true;
      state.istncAcceptanceSuccess = false;
      state.bonusApplicationNoteDetails = initialState.bonusApplicationNoteDetails;
    },
    tncAcceptanceSuccess: (state) => {
      state.isBonusAcceptanceLoading = false;
      state.istncAcceptanceSuccess = true;
    },
    tncAcceptanceFailure: (state) => {
      state.isBonusAcceptanceLoading = false;
      state.istncAcceptanceSuccess = false;
    },
    resetBonus: (state) => {
      state.verificationResult = initialState?.verificationResult;
      state.bonusApplicationNoteDetails = initialState.bonusApplicationNoteDetails;
    },
    toggleConfirmationModal: (state, action) => {
      state.showConfirmationModal = action?.payload;
    },
    resetTrxAcceptanceState: (state) => {
      state.istncAcceptanceSuccess = initialState.istncAcceptanceSuccess;
    },
  },
});

export const {
  bonusVerificationStart,
  bonusVerificationSuccess,
  bonusVerificationFailure,
  resetBonus,
  tncAcceptanceStart,
  tncAcceptanceSuccess,
  tncAcceptanceFailure,
  toggleConfirmationModal,
  setBonusApplicationNote,
  resetTrxAcceptanceState,
} = depositBonusSlice.actions;

export default depositBonusSlice.reducer;
