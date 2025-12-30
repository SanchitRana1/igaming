import { delay, put, takeLatest } from 'redux-saga/effects';
// import Metamask from '../../services/metamask/index';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logoutSuccess,
  logoutStart,
  logoutFailure,
  forgotPasswordStart,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  metamaskLoginStart,
  metamaskLoginFailure,
  metamaskLoginSuccess,
  phantomLoginStart,
  phantomLoginSuccess,
  phantomLoginFailure,
  signupStart,
  registrationCountStart,
  signupSuccess,
  signupFailure,
  googleLoginStart,
  googleLoginSuccess,
  googleLoginFailure,
  twitchAuthStart,
  twitchAuthSuccess,
  twitchAuthFailure,
  verifyEmailStart,
  verifyEmailSuccess,
  verifyEmailFailure,
  resetForgetPasswordStart,
  resetForgetPasswordSuccess,
  resetForgetPasswordFailure,
  setOpenAuthPopup,
  sendVerifyEmailStart,
  sendVerifyEmailSuccess,
  sendVerifyEmailFailure,
  codeVerificationFailure,
  codeVerificationSuccess,
  resendOTPSuccess,
  resendOTPFailure,
  resendOTPStart,
  codeVerificationStart,
  setModalContent,
  setVerificationDetails,
  getWaitlistDetailsStart,
  getWaitlistDetailsSuccess,
  getWaitlistDetailsFail,
  getWaitlistStart,
  getWaitlistSuccess,
  getWaitlistFail,
  setChangeWaitlistStatus,
} from './auth.redux';
import {
  codeVerificationLoginService,
  codeVerificationService,
  forgetPasswordService,
  getWaitlistService,
  getWaitlistUserDetailsService,
  googleService,
  loginService,
  logoutService,
  registrationCountService,
  resendOTP2FAService,
  resendOTPService,
  resetForgetPasswordService,
  sendVerifyEmailService,
  signupService,
  twitchService,
  verifyEmailService,
} from '../../network/services/auth.service';
import {
  openErrorToaster,
  // openInfoToaster,
  openSuccessToaster,
} from '../../network/interceptors/handlers/toaster.helpers';
import { signIn } from '../../helpers/cookie.helpers';
import Metamask from './metamask.utils';
import Phantom from './phantom.utils';
import { translateLanguage } from '../../translation';
import { navigateTo, setIsBetslipSidebarOpen } from '../UI/UI.redux';
import { clearOdds, setOpenBetSlip } from '../sportsbook/betslip/betslip.redux';
import { resetAffiliateState } from '../affiliate/affiliate.redux';
import { resetUserData } from '../user/user.redux';
// import authenticationService from '../../services/authentication/index';
// import Phantom from '../../services/phantom/index';

function* loginWorker(action) {
  try {
    const waitListUserName = import.meta.env.VITE_WAITLIST_USERNAME;

    const { isWaitlist } = action.payload;
    const result = yield loginService(action.payload.data);
    const { accessToken, user, isTwoFactor, userId } = result || {};
    if (!isTwoFactor && user && accessToken) {
      signIn(accessToken);
      if (user?.userName === waitListUserName) {
        yield put(setChangeWaitlistStatus(false));
      }
      yield put(loginSuccess(user));
      let message = '';

      if (isWaitlist) {
        if (user?.emailVerified) {
          message = translateLanguage('loggedinSuccessfully');
        } else {
          message = translateLanguage('verficationMailSuccessFully');
        }
      } else {
        message = translateLanguage('loggedinSuccessfully');
      }
      openSuccessToaster({ message });
      // openSuccessToaster({
      //   message:
      //     user && user?.emailVerified && isWaitlist
      //       ? translateLanguage('loggedinSuccessfully')
      //       : translateLanguage('verficationMailSuccessFully'),
      // });
    } else {
      yield put(
        setVerificationDetails({
          message: 'OTP Sent Successfully',
          verificationDetails: userId,
        })
      );
      yield put(setModalContent('PinForm'));
      if (isWaitlist) {
        yield put(setOpenAuthPopup(false));
      }
    }
  } catch (error) {
    yield put(loginFailure(error));
    let errorMessage = error?.message || translateLanguage('loginFail');

    switch (error?.message) {
      case 'INVALID_CREDENTIALS':
      case 'WRONG_PASSWORD':
      case 'USER_NOT_FOUND':
        errorMessage = translateLanguage('invalidCredentials');
        break;
      default:
        if (errorMessage && errorMessage.includes('_')) {
          errorMessage = errorMessage.replace(/_/g, ' ').toLowerCase();
          errorMessage = errorMessage.charAt(0).toUpperCase() + errorMessage.slice(1);
        }
        break;
    }

    openErrorToaster({ message: errorMessage });
  }
}

function* logoutWorker(action) {
  try {
    const { noMsg } = action?.payload || {};
    const result = yield logoutService();
    if (result) {
      Phantom.disconnectWallet();
      if (!noMsg) {
        // openSuccessToaster({ message: translateLanguage('logoutSuccessfully') });
      }
      yield put(setIsBetslipSidebarOpen(false));
      yield put(setOpenBetSlip(false));
      yield put(clearOdds());
      yield put(resetAffiliateState());
      yield put(resetUserData());
      yield put(logoutSuccess());
    }
  } catch (error) {
    yield put(logoutFailure());
  }
}

function* signupWorker(action) {
  try {
    const { isWaitlist } = action.payload;
    const result = yield signupService(action.payload);
    if (result) {
      yield put(signupSuccess(result));
      const { token, user } = result;
      if (token) {
        signIn(token);
        yield put(loginSuccess(user));
        openSuccessToaster({
          message:
            isWaitlist === 'true'
              ? translateLanguage('verficationMailSuccessFully')
              : translateLanguage('loggedinSuccessfully'),
        });
        // openSuccessToaster({ message: translateLanguage('loggedinSuccessfully') });
      }
      yield put(setOpenAuthPopup(isWaitlist === 'true'));
    }
  } catch (error) {
    console.log('Error', error);
    openErrorToaster({
      message:
        error?.message === 'EMAIL_ALREADY_EXIST'
          ? // ? translateLanguage('alreadyExist', { name: translateLanguage('email') })
            'Email Already Exist.'
          : error?.message || error?.data || '',
    });
    yield put(signupFailure(error));
  }
}

function* forgetPasswordWorker(action) {
  try {
    const result = yield forgetPasswordService(action.payload);
    if (result) {
      yield put(forgotPasswordSuccess(result));
      openSuccessToaster({ message: translateLanguage('emailSentSuccessfully') });
    }
  } catch (error) {
    yield put(forgotPasswordFailure(error?.message));
    openErrorToaster({
      message:
        error?.message === 'USER_NOT_FOUND'
          ? translateLanguage('emailNotRegistered')
          : error?.message || error?.data || '',
    });
  }
}

function* metamaskLoginWorker(action) {
  try {
    const result = yield Metamask.requestAccount(action.payload);
    if (result) {
      const { token, user } = result;
      signIn(token);
      openSuccessToaster({ message: translateLanguage('loggedinSuccessfully') });
      yield put(loginSuccess(user));
      yield put(metamaskLoginSuccess());
    }
  } catch (error) {
    openErrorToaster({ message: error.message });
    yield put(metamaskLoginFailure());
  }
}

function* phantomLoginWorker(action) {
  try {
    yield Phantom.disconnectWallet();
    const result = yield Phantom.connectToPhantom(action.payload);
    if (result) {
      const { token, user } = result;
      signIn(token);
      openSuccessToaster({ message: translateLanguage('loggedinSuccessfully') });
      yield put(loginSuccess(user));
      yield put(phantomLoginSuccess());
    }
  } catch (error) {
    openErrorToaster({ message: error.message });
    yield put(phantomLoginFailure());
  }
}

function* googleLoginWorker(action) {
  try {
    const result = yield googleService(action.payload);
    const { accessToken, user } = result;
    if (accessToken) {
      signIn(accessToken);
      openSuccessToaster({ message: translateLanguage('loggedinSuccessfully') });
      yield put(googleLoginSuccess());
      yield put(loginSuccess(user));
    }
  } catch (error) {
    openErrorToaster({ message: error?.message || error?.data || '' });
    yield put(googleLoginFailure(error));
  }
}
function* resendOTPWorker(action) {
  try {
    const context = action.payload?.context || 'login';
    let result = null;

    if (context === 'login') {
      result = yield resendOTP2FAService({ userId: action.payload?.userId });
    } else {
      result = yield resendOTPService({ userId: action.payload?.userId });
    }
    if (result) {
      // notify('SUCCESS', data?.message || i18next.t('LOGIN_SIGNUP.RESEND_OTP_SUCCESSFULL'));
      yield put(resendOTPSuccess(result));
    }
    if (result?.errors) {
      yield put(resendOTPFailure());
    }
  } catch (error) {
    // notify('ERROR', error?.message || i18next.t('LOGIN_SIGNUP.RESEND_OTP_FAILURE'));
    yield put(resendOTPFailure());
  }
}

function* twitchAuthWorker(action) {
  try {
    const result = yield twitchService(action.payload);
    const { accessToken, user } = result;
    if (accessToken) {
      signIn(accessToken);
      openSuccessToaster({ message: translateLanguage('loggedinSuccessfully') });
      yield put(twitchAuthSuccess());
      yield put(loginSuccess(user));
      yield delay(1000);
      yield put(navigateTo('/'));
    }
  } catch (error) {
    openErrorToaster({ message: error?.message || error?.data || '' });
    yield put(twitchAuthFailure(error));
    yield delay(1000);
    yield put(navigateTo('/'));
  }
}

function* verifyEmailWorker(action) {
  try {
    const result = yield verifyEmailService(action.payload);
    if (result) {
      yield put(verifyEmailSuccess(result));
    }
  } catch (error) {
    yield put(verifyEmailFailure(error));
  }
}
function* registerationCountWorker() {
  try {
    yield registrationCountService();
  } catch (error) {
    console.error('Registration count error:', error);
  }
}

function* codeVerificationWorker(action) {
  try {
    let result = null;
    const context = action.payload?.context || 'login';
    if (context === 'login') {
      result = yield codeVerificationLoginService({ otpCode: action.payload?.otpCode, userId: action.payload?.userId });
    } else {
      result = yield codeVerificationService(action.payload);
    }
    if (result) {
      if (context === 'login') {
        signIn(result?.accessToken);
        openSuccessToaster({ message: translateLanguage('loggedinSuccessfully') });
      }
      yield put(codeVerificationSuccess(result?.user));
      yield put(setModalContent(''));
      yield put(setOpenAuthPopup(false));
    }
  } catch (error) {
    let errorMessage = error?.message;
    if (error?.message === 'ENTER_OTP_EXPIRED') {
      errorMessage = 'Your OTP has expired. Please request a new one.';
    } else if (error?.message === 'ENTER_OTP_IS_INCORRECT') {
      errorMessage = 'The OTP you entered is incorrect. Please try again.';
    }

    openErrorToaster({ message: errorMessage });
    yield put(codeVerificationFailure(error));
  }
}

function* sendVerifyEmailWorker(action) {
  try {
    const result = yield sendVerifyEmailService(action.payload);
    if (result) {
      yield put(sendVerifyEmailSuccess(result));
      openSuccessToaster({ message: translateLanguage('verficationMailSuccessFully') });
    }
  } catch (error) {
    yield put(sendVerifyEmailFailure(error));
    openErrorToaster({ message: error?.message || error?.data || '' });
  }
}

// function* codeVerificationWorker(action) {
//   try {
//     const result = yield sendVerifyEmailService(action.payload);
//     if (result) {
//       yield put(sendVerifyEmailSuccess(result));
//       openSuccessToaster({ message: translateLanguage('verficationMailSuccessFully') });
//     }
//   } catch (error) {
//     yield put(sendVerifyEmailFailure(error));
//     openErrorToaster({ message: error?.message || error?.data || '' });
//   }
// }

function* resetForgetPasswordWorker(action) {
  try {
    const result = yield resetForgetPasswordService(action.payload);
    if (result) {
      yield put(resetForgetPasswordSuccess(result));
    }
  } catch (error) {
    yield put(resetForgetPasswordFailure(error));
  }
}

function* getWaitlistWorker() {
  try {
    const result = yield getWaitlistService();
    if (result) {
      yield put(getWaitlistSuccess(result));
    }
  } catch (error) {
    yield put(getWaitlistFail(error));
  }
}

function* getWaitlistUserDetailsWorker(action) {
  try {
    // console.log("action.payload", action.payload)
    const { userId } = action.payload;
    const result = yield getWaitlistUserDetailsService(userId);
    if (result) {
      yield put(getWaitlistDetailsSuccess(result));
    }
  } catch (error) {
    yield put(getWaitlistDetailsFail(error));
  }
}
function* authenticationWatcher() {
  yield takeLatest(loginStart.type, loginWorker);
  yield takeLatest(logoutStart.type, logoutWorker);
  yield takeLatest(signupStart.type, signupWorker);
  yield takeLatest(registrationCountStart.type, registerationCountWorker);
  yield takeLatest(forgotPasswordStart.type, forgetPasswordWorker);
  yield takeLatest(metamaskLoginStart.type, metamaskLoginWorker);
  yield takeLatest(phantomLoginStart.type, phantomLoginWorker);
  yield takeLatest(googleLoginStart.type, googleLoginWorker);
  yield takeLatest(twitchAuthStart.type, twitchAuthWorker);
  yield takeLatest(verifyEmailStart.type, verifyEmailWorker);
  yield takeLatest(sendVerifyEmailStart.type, sendVerifyEmailWorker);
  yield takeLatest(resetForgetPasswordStart.type, resetForgetPasswordWorker);
  yield takeLatest(resendOTPStart.type, resendOTPWorker);
  yield takeLatest(codeVerificationStart.type, codeVerificationWorker);
  yield takeLatest(getWaitlistStart.type, getWaitlistWorker);
  yield takeLatest(getWaitlistDetailsStart.type, getWaitlistUserDetailsWorker);
}

export default authenticationWatcher;
