import { delay, put, takeLatest } from 'redux-saga/effects';

import i18next from 'i18next';
import {
  signUpStart,
  signUpFailure,
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  forgotPasswordStart,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  resetAuthErrorSuccess,
  codeVerificationStart,
  setVerificationDetails,
  codeVerificationFailure,
  resendOTPSuccess,
  resendOTPFailure,
  resendOTPStart,
  logoutWithoutApiCallStart,
  signUpSuccess,
} from './auth.redux';
import {
  codeVerificationService,
  forgetPasswordService,
  loginService,
  logoutService,
  resendOTPService,
  signUpService,
} from '../../network/services/auth.service';
import notify from '../../helpers/notify.helpers';
import { navigateTo, resetLoginSignUpForgotPassState, toggleLoginModal, togglePinModal } from '../UI/UI.redux';
import { removeAuthToken, setAuthToken } from '../../utils/tokenOps';
import { clearResCache, notifyError } from '../../helpers/helper';
import { getUserDataSuccess, getUserWalletsSuccess, resetUserData } from '../user/user.redux';
import { resetKycData } from '../kyc/kyc.redux';
import session from '../../utils/session';
import { resetAffiliateState } from '../affiliate/affiliate.redux';
import { stopMtsPolling } from '../sportsbook/mts/mts.redux';
import { getCryptoAndFiatWallets } from '../../helpers/sportsbook-redux-saga-helper';
import { removeLocalStorage } from '../../utils/storage';
import { clearOdds } from '../sportsbook/betslip/betslip.redux';
import { resetSettings } from '../sportsbook/setting/setting.redux';

function* authWatcher() {
  yield takeLatest(
    [
      signUpStart.type,
      loginStart.type,
      logoutStart.type,
      logoutWithoutApiCallStart.type,
      codeVerificationStart.type,
      forgotPasswordStart.type,
    ],
    authWorker
  );
  yield takeLatest(resendOTPStart, resendOTPWorker);
}

function* resendOTPWorker(action) {
  try {
    const data = yield resendOTPService(action?.payload);
    if (data) {
      notify('SUCCESS', data?.message || i18next.t('LOGIN_SIGNUP.RESEND_OTP_SUCCESSFULL'));
      yield put(resendOTPSuccess(data));
    }
    if (data?.errors) {
      yield put(resendOTPFailure());
    }
  } catch (error) {
    notify('ERROR', error?.message || i18next.t('LOGIN_SIGNUP.RESEND_OTP_FAILURE'));
    yield put(resendOTPFailure());
  }
}

function* authWorker(action) {
  try {
    switch (action.type) {
      case signUpStart.type: {
        let signupData = action.payload;
        const affliateToken = localStorage.getItem('affliate');
        if (affliateToken) {
          signupData = { ...signupData, affliateToken };
        }
        const data = yield signUpService(signupData);
        if (!data.errors?.length) {
          clearResCache();
          session.clearCasinoFavGames();
          setAuthToken(data.user.token);
          localStorage.removeItem('affliate');
          localStorage.removeItem('unAuthorized');
          yield put(resetLoginSignUpForgotPassState());

          yield put(
            setVerificationDetails({
              message: i18next.t('LOGIN_SIGNUP.EMAIL_VERIFICATION'),
              verificationDetails: data?.user,
            })
          );
          notify('SUCCESS', i18next.t('LOGIN_SIGNUP.EMAIL_VERIFICATION'));
          yield put(togglePinModal());

          // notify('SUCCESS', i18next.t('LOGIN_SIGNUP.SIGNUP_SUCCESSFULL'));
          yield put(signUpSuccess());
          // yield put(
          //   getUserDataSuccess({
          //     userData: data?.user,
          //     walletAmount: demoWallet?.['3']?.totalAmount,
          //     activeWallet: demoWallet?.['3'],
          //   })
          // );
        }
        if (data.errors) {
          yield put(signUpFailure());
        }
        break;
      }

      case codeVerificationStart.type: {
        const data = yield codeVerificationService(action.payload);
        if (data?.error) {
          yield put(codeVerificationFailure());
        } else {
          setAuthToken(data?.user.token);
          yield put(
            getUserDataSuccess({
              userData: data?.user,
              // walletAmount: activeWallet?.totalAmount,
              // activeWallet,
            })
          );
          const { activeWallet, activeFiatWallet, fiatWallets, wallets } = getCryptoAndFiatWallets(data?.user?.wallets);
          yield put(
            getUserWalletsSuccess({
              isFiat: !!action.payload?.isFiat,
              wallets,
              fiatWallets,
              activeWallet,
              activeFiatWallet,
            })
          );
          notify('SUCCESS', i18next.t('LOGIN_SIGNUP.LOGIN_SUCCESSFULL'));
          yield put(resetLoginSignUpForgotPassState());
          togglePinModal();
        }

        break;
      }

      case loginStart.type: {
        const data = yield loginService(action.payload);
        if (data?.errors) {
          yield put(loginFailure());
        } else {
          yield put(loginSuccess());
          localStorage.removeItem('affliate');
          localStorage.removeItem('unAuthorized');
          if (data?.user?.emailVerified && !data?.user?.isTwoFactor && data?.user?.token) {
            clearResCache();
            session.clearCasinoFavGames();
            setAuthToken(data?.user.token);
            if (!data?.errors?.length) {
              // const activeWallet = getDefaultWallet(data?.user?.wallets);
              yield put(
                getUserDataSuccess({
                  userData: data?.user,
                  // walletAmount: activeWallet?.totalAmount,
                  // activeWallet,
                })
              );
              const { activeWallet, activeFiatWallet, fiatWallets, wallets } = getCryptoAndFiatWallets(
                data?.user?.wallets
              );
              yield put(
                getUserWalletsSuccess({
                  isFiat: !!action.payload?.isFiat,
                  wallets,
                  fiatWallets,
                  activeWallet,
                  activeFiatWallet,
                })
              );
              notify('SUCCESS', i18next.t('LOGIN_SIGNUP.LOGIN_SUCCESSFULL'));
              yield put(resetLoginSignUpForgotPassState());
            }
          } else {
            if (!data?.user?.emailVerified) {
              yield put(
                setVerificationDetails({
                  message: i18next.t('LOGIN_SIGNUP.EMAIL_VERIFICATION'),
                  verificationDetails: data?.user,
                })
              );
              notify('SUCCESS', i18next.t('LOGIN_SIGNUP.EMAIL_VERIFICATION'));
            } else if (data?.user?.isTwoFactor) {
              yield put(
                setVerificationDetails({
                  message: i18next.t('LOGIN_SIGNUP.2FA_MESSAGE'),
                  verificationDetails: data?.user,
                })
              );
              notify('SUCCESS', i18next.t('LOGIN_SIGNUP.2FA_MESSAGE'));
            }
            yield put(toggleLoginModal());
            yield put(togglePinModal());
          }
        }

        break;
      }

      case logoutStart.type: {
        const data = yield logoutService();
        if (data) {
          yield put(resetSettings());
          removeAuthToken();
          clearResCache();
          session.clearCasinoFavGames();
          yield delay(500);
          yield put(logoutSuccess());
          yield put(resetUserData());
          yield put(resetKycData());
          yield put(navigateTo('/casino'));
          yield delay(500);
          yield put(resetAuthErrorSuccess());
          yield put(resetAffiliateState());
          yield put(stopMtsPolling());
          yield put(clearOdds());
          removeLocalStorage('fiatCurrency');
          removeLocalStorage('currency');
          notify('SUCCESS', i18next.t('LOGIN_SIGNUP.LOGOUT_SUCCESSFULL'));
        }
        if (data?.errors) {
          yield put(loginFailure());
        }
        break;
      }
      case logoutWithoutApiCallStart.type: {
        removeAuthToken();
        clearResCache();
        yield put(toggleLoginModal(true));
        session.clearCasinoFavGames();
        yield delay(500);
        yield put(logoutSuccess());
        yield put(resetUserData());
        yield put(resetKycData());
        yield put(navigateTo('/casino'));
        yield delay(500);
        yield put(resetAuthErrorSuccess());
        yield put(resetAffiliateState());
        yield put(stopMtsPolling());
        yield put(clearOdds());
        removeLocalStorage('fiatCurrency');
        removeLocalStorage('currency');
        // yield put(toggleLoginModal(true));
        break;
      }
      case forgotPasswordStart.type: {
        const data = yield forgetPasswordService(action.payload);
        if (data) {
          yield put(forgotPasswordSuccess());
        }
        if (data?.errors) {
          yield put(forgotPasswordFailure());
        }
        break;
      }

      default:
        break;
    }
  } catch (error) {
    switch (action.type) {
      case signUpStart.type: {
        yield put(signUpFailure());
        break;
      }
      case codeVerificationStart.type: {
        yield put(codeVerificationFailure());
        break;
      }
      case loginStart.type: {
        yield put(loginFailure());
        break;
      }
      case logoutStart.type: {
        yield put(logoutFailure());
        break;
      }
      case forgotPasswordStart.type: {
        yield put(forgotPasswordFailure());
        break;
      }

      default:
        break;
    }
    notifyError(error);
  }
}

export default authWatcher;
