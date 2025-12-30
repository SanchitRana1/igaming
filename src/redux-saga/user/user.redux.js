/* eslint-disable computed-property-spacing */
/* eslint-disable object-curly-spacing */
import { createSlice } from '@reduxjs/toolkit';
import { getAuthToken } from '../../utils/tokenOps';
import { compareInString } from '../../helpers/helper';
import { getLocalLanguage, setLocalLanguage } from '../../helpers/cookie.helpers';
import { defaultLanguage, languageOptions } from '../../components/layout/LanguageSelector/constant';
import i18n from '../../translation/index';
import { getLocalStorage } from '../../utils/storage';

const initialState = {
  loading: false,
  updateUserInfoLoading: false,
  success: false,
  error: false,
  userData: null,
  walletAmount: '',
  updateUserPictureLoading: false,
  canBetslipLoading: false,
  canBetslip: false,
  canBetslipErrorMessage: '',
  canChatboxLoading: false,
  canChatbox: false,
  canChatboxErrorMessage: '',
  isLoggedIn: !!getAuthToken(),
  totalAmountWagered: 0,
  saveMetaMaskIDLoading: false,
  saveMetaMaskIDSuccess: false,
  deleteMetaMaskIDLoading: false,
  deleteMetaMaskIDSuccess: false,
  activeWallet: getLocalStorage('activeWallet') || null,
  activeFiatWallet: null,
  userWallets: [],
  fiatWallets: [],
  getWalletsLoading: false,
  getWalletSuccess: false,
  defaultCurrencyLoading: false,
  displayInFiat: JSON.parse(localStorage.getItem('displayInFiat')) || false,
  language: getLocalLanguage() || defaultLanguage,
  selectedLanguageIndex:
    localStorage.getItem('selectedLanguageIndex') ||
    languageOptions?.findIndex((data) => data.name === defaultLanguage),
  betPlayerInfoLoading: false,
  betPlayerInfo: null,
  fiatCurrencyData: null,
  fiatCurrencyDataLoading: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setSelectedLanguageIndex: (state, action) => ({
      ...state,
      selectedLanguageIndex: action?.payload,
    }),
    handleLanguageChange: (state, action) => {
      setLocalLanguage(action.payload);
      return {
        ...state,
        language: action.payload,
      };
    },
    updateLanguageStart: (state) => ({ ...state }),

    updateLanguageSuccess: (state, action) => {
      setLocalLanguage(action.payload?.data?.locale);
      i18n.changeLanguage(action.payload?.data?.locale?.toUpperCase());
      return {
        ...state,
        language: action.payload?.data?.locale?.toUpperCase(),
        userData: {
          ...state?.user,
          locale: action.payload?.data?.locale?.toUpperCase(),
        },
      };
    },
    updateLanguageFailure: (state) => ({ ...state }),

    getUserDataStart: (state, action) => {
      state.loading = action.payload?.userLoading;
    },
    getUserDataSuccess: (state, action) => {
      state.loading = false;
      state.userData = action.payload?.userData;
      state.isLoggedIn = true;
      // state.walletAmount = action.payload?.walletAmount ?? 0;
      // state.activeWallet = action?.payload?.activeWallet;
      // state.walletAmount = action.payload?.wallets?.['3']?.amount ?? '';
    },
    getUserDataFailure: (state) => {
      state.loading = false;
    },
    updateWalletBalance: (state, action) => {
      const activeWalletIndex = state.userWallets.findIndex((curr) =>
        compareInString(curr?.Currency?.id, action.payload?.currencyId)
      );
      if (state.activeWallet?.Currency?.id === Number(action?.payload?.currencyId)) {
        state.activeWallet.amount = action.payload?.balance || action.payload?.amount || action.payload?.totalBalance;
        state.activeWallet.totalAmount =
          action.payload?.balance || action.payload?.amount || action.payload?.totalBalance;
      }
      if (activeWalletIndex !== -1) {
        state.userWallets[activeWalletIndex] = {
          ...state.userWallets[activeWalletIndex],
          amount: action.payload?.balance || action.payload?.amount || action.payload?.totalBalance,
          totalAmount: action.payload?.balance || action.payload?.amount || action.payload?.totalBalance,
        };
      }
      if (compareInString(state.activeWallet?.Currency?.id, action?.payload?.currencyId)) {
        // state.walletAmount = convertCurrency({
        //   displayInFiat: state.displayInFiat,
        //   activeWallet: state.activeWallet,
        //   activeFiatWallet: state.activeFiatWallet,
        //   amount: action.payload?.balance ?? 0,
        // });
      }
    },
    updateActiveWallet: (state, action) => {
      state.activeWallet = action.payload;
    },
    updateUserDataStart: (state) => {
      state.updateUserInfoLoading = true;
      state.success = initialState.success;
    },
    updateUserDataSuccess: (state, action) => {
      state.updateUserInfoLoading = false;
      state.success = 'PROFILE_UPDATE';
      state.userData = {
        ...state.userData,
        ...action?.payload?.userData,
        addresses: action?.payload?.userData?.newAddressArr,
      };
    },
    updateUserDataFailure: (state) => {
      state.updateUserInfoLoading = false;
    },
    resetUserData: (state) => {
      state.userData = initialState.userData;
      state.walletAmount = initialState.walletAmount;
      state.activeWallet = initialState.activeWallet;
      state.activeFiatWallet = initialState.activeFiatWallet;
      state.activeWallet = initialState.activeWallet;
      state.displayInFiat = initialState.displayInFiat;
      state.fiatWallets = initialState.fiatWallets;
      state.userWallets = initialState.userWallets;
      state.canBetslip = initialState.canBetslip;
      state.canChatbox = initialState.canChatbox;
      state.isLoggedIn = false;
    },
    startPoll: () => {},
    resetUserCommonState: (state) => {
      state.success = initialState.success;
      state.error = initialState.error;
    },
    updateUserProfilePictureStart: (state) => {
      state.updateUserPictureLoading = true;
    },
    updateUserProfilePictureSuccess: (state, action) => {
      state.updateUserPictureLoading = false;
      state.userData = action.payload?.userData || initialState.userData;
    },
    updateUserProfilePictureFailure: (state) => {
      state.updateUserPictureLoading = false;
    },
    verifyIfUserIsAllowedToBetslipStart: (state) => {
      state.canBetslipLoading = true;
    },
    verifyIfUserIsAllowedToBetslipSuccess: (state, action) => {
      state.canBetslipLoading = false;
      state.canBetslip = action?.payload?.user?.isBetslip;
      state.canBetslipErrorMessage = '';
      state.totalAmountWagered = action?.payload?.totalBetAmount || 0;
    },
    verifyIfUserIsAllowedToBetslipFailure: (state, action) => {
      state.canBetslipLoading = false;
      state.canBetslip = initialState.canBetslip;
      state.canBetslipErrorMessage = action.payload;
    },
    verifyIfUserIsAllowedToChatboxStart: (state) => {
      state.canChatboxLoading = true;
    },
    verifyIfUserIsAllowedToChatboxSuccess: (state, action) => {
      state.canChatboxLoading = false;
      state.canChatbox = action?.payload?.user?.isChatbox;
      state.canChatboxErrorMessage = '';
      state.totalAmountWagered = action?.payload?.totalBetAmount || 0;
    },
    verifyIfUserIsAllowedToChatboxFailure: (state, action) => {
      state.canChatboxLoading = false;
      state.canChatbox = initialState.canChatbox;
      state.canChatboxErrorMessage = action.payload;
    },
    saveUserMetaMaskIDStart: (state) => {
      state.saveMetaMaskIDLoading = true;
      state.saveMetaMaskIDSuccess = initialState.saveMetaMaskIDSuccess;
    },
    saveUserMetaMaskIDSuccess: (state) => {
      state.saveMetaMaskIDLoading = false;
      state.saveMetaMaskIDSuccess = true;
    },
    saveUserMetaMaskIDFailure: (state) => {
      state.saveMetaMaskIDLoading = false;
    },
    deleteUserMetaMaskIDStart: (state) => {
      state.deleteMetaMaskIDLoading = true;
      state.deleteMetaMaskIDSuccess = initialState.deleteMetaMaskIDSuccess;
    },
    deleteUserMetaMaskIDSuccess: (state) => {
      const data = state.userData;
      state.deleteMetaMaskIDLoading = false;
      state.deleteMetaMaskIDSuccess = true;
      state.userData = { ...data, metamaskToken: null };
    },
    deleteUserMetaMaskIDFailure: (state) => {
      state.deleteMetaMaskIDLoading = false;
    },
    getUserWalletsStart: (state, action) => {
      if (!action.payload?.polling) {
        state.getWalletsLoading = true;
      }
    },
    getUserWalletsSuccess: (state, action) => {
      if (action.payload.isFiat) {
        state.fiatWallets = action.payload?.fiatWallets || initialState.fiatWallets;
        state.activeFiatWallet = action.payload?.activeFiatWallet || initialState.activeFiatWallet;
      } else {
        const newWallets =
          [...(action.payload?.wallets || []), ...(action.payload?.fiatWallets || [])] || initialState.userWallets;
        state.userWallets = newWallets;
        state.fiatWallets = action.payload?.fiatWallets || initialState.fiatWallets;
        const incomingActiveWallet = action.payload?.activeWallet;
        if (incomingActiveWallet) {
          state.activeWallet = incomingActiveWallet;
        } else if (state.activeWallet && state.activeWallet.Currency) {
          const updatedActiveWallet = newWallets.find(
            (wallet) => wallet?.Currency?.code === state.activeWallet.Currency.code
          );
          if (updatedActiveWallet) {
            state.activeWallet = updatedActiveWallet;
          }
        }

        state.activeFiatWallet = action.payload?.activeFiatWallet || initialState.activeFiatWallet;
        // state.walletAmount = convertCurrency({
        //   displayInFiat: state.displayInFiat,
        //   activeWallet: state.activeWallet,
        //   activeFiatWallet: state.activeFiatWallet,
        //   amount: state?.activeWallet?.totalAmount ?? 0,
        // });
      }
      state.getWalletsLoading = false;
      state.getWalletSuccess = true;
    },
    getUserWalletsFailure: (state) => {
      state.getWalletsLoading = false;
    },
    setDefaultCurrencyStart: (state) => {
      state.defaultCurrencyLoading = true;
    },
    setDefaultCurrencySuccess: (state, action) => {
      state.defaultCurrencyLoading = false;
      if (action.payload?.isFiat) {
        state.activeFiatWallet =
          state.fiatWallets.find((item) => compareInString(item?.Currency?.id, action.payload?.currencyId)) ||
          initialState.activeFiatWallet;
      } else {
        state.activeWallet =
          state.userWallets.find((item) => compareInString(item?.Currency?.id, action.payload?.currencyId)) ||
          initialState.activeWallet;

        // state.walletAmount = convertCurrency({
        //   displayInFiat: state.displayInFiat,
        //   activeWallet: state.activeWallet,
        //   activeFiatWallet: state.activeFiatWallet,
        //   amount: state.activeWallet.totalAmount,
        // });
        // state.walletAmount = state.activeWallet.amount;
      }
    },
    setDefaultCurrencyFailure: (state) => {
      state.defaultCurrencyLoading = false;
    },
    setDisplayInFiat: (state, action) => {
      // state.walletAmount = convertCurrency({
      //   displayInFiat: action.payload?.checked,
      //   activeWallet: state.activeWallet,
      //   activeFiatWallet: state.activeFiatWallet,
      //   amount: state.activeWallet.totalAmount,
      // });
      state.displayInFiat = action.payload?.checked;
      localStorage.setItem('displayInFiat', JSON.stringify(action.payload?.checked));
    },
    setUserPaymentWallets: (state, action) => {
      const activeWalletIndex = state.userWallets.findIndex((curr) =>
        compareInString(curr.currency.code, action.payload?.code)
      );
      if (activeWalletIndex !== -1) {
        state.userWallets[activeWalletIndex] = {
          ...state.userWallets[activeWalletIndex],
          paymentAddress: action.payload?.address,
        };
      }
    },
    updateTwoFactorAuthStatus: (state, action) => {
      state.userData = {
        ...state.userData,
        isTwoFactor: action?.payload?.isTwoFactor,
      };
    },
    resetUser: () => initialState,

    // Get Bet Player info
    fetchBetPlayerInfoStart: (state) => {
      state.betPlayerInfoLoading = true;
    },
    fetchBetPlayerInfoSuccess: (state, action) => {
      state.betPlayerInfoLoading = false;
      state.betPlayerInfo = action?.payload?.betPlayerInfo;
    },
    fetchBetPlayerInfoFail: (state) => {
      state.betPlayerInfoLoading = false;
    },

    // Fetch Fiat Currencies
    fetchFiatCurrencyDataStart: (state) => {
      state.fiatCurrencyData = null;
      state.fiatCurrencyDataLoading = true;
    },
    fetchFiatCurrencyDataSuccess: (state, action) => {
      state.fiatCurrencyData = action.payload;
      state.fiatCurrencyDataLoading = false;
    },
    fetchFiatCurrencyDataFail: (state) => {
      state.fiatCurrencyData = null;
      state.fiatCurrencyDataLoading = false;
    },
  },
});

export const {
  resetUser,
  getUserDataStart,
  getUserDataSuccess,
  getUserDataFailure,
  updateWalletBalance,
  startPoll,
  resetUserData,
  updateUserDataStart,
  updateUserDataSuccess,
  updateUserDataFailure,
  resetUserCommonState,
  updateUserProfilePictureStart,
  updateUserProfilePictureSuccess,
  updateUserProfilePictureFailure,
  verifyIfUserIsAllowedToBetslipStart,
  verifyIfUserIsAllowedToBetslipSuccess,
  verifyIfUserIsAllowedToBetslipFailure,
  verifyIfUserIsAllowedToChatboxStart,
  verifyIfUserIsAllowedToChatboxSuccess,
  verifyIfUserIsAllowedToChatboxFailure,
  saveUserMetaMaskIDStart,
  saveUserMetaMaskIDSuccess,
  saveUserMetaMaskIDFailure,
  deleteUserMetaMaskIDStart,
  deleteUserMetaMaskIDSuccess,
  deleteUserMetaMaskIDFailure,
  getUserWalletsStart,
  getUserWalletsSuccess,
  getUserWalletsFailure,
  updateActiveWallet,
  setDefaultCurrencyStart,
  setDefaultCurrencySuccess,
  setDefaultCurrencyFailure,
  setDisplayInFiat,
  setUserPaymentWallets,
  updateTwoFactorAuthStatus,
  handleLanguageChange,
  setSelectedLanguageIndex,
  updateLanguageStart,
  updateLanguageSuccess,
  updateLanguageFailure,

  fetchBetPlayerInfoStart,
  fetchBetPlayerInfoSuccess,
  fetchBetPlayerInfoFail,

  fetchFiatCurrencyDataStart,
  fetchFiatCurrencyDataSuccess,
  fetchFiatCurrencyDataFail,
} = userSlice.actions;

export default userSlice.reducer;
