import { put, takeLatest } from 'redux-saga/effects';
// import Metamask from '../../services/metamask/index';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  // logoutSuccess,
  // logoutStart,
  // logoutFailure,
  forgotPasswordStart,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  // setTokenSentStatus,
  // verifyPasswordTokenStart,
  // verifyPasswordTokenSuccess,
  // verifyPasswordTokenFailure,
  metamaskLoginStart,
  metamaskLoginFailure,
  metamaskLoginSuccess,
  phantomLoginStart,
  phantomLoginSuccess,
  phantomLoginFailure,
  signupStart,
  signupSuccess,
  signupFailure,
} from './auth.redux';
import { forgotPassword, loginService, signupService } from '../../network/services/auth.service';
import { openErrorToaster, openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';
import { signIn } from '../../helpers/cookie.helpers';
import Metamask from './metamask.utils';
import Phantom from './phantom.utils';
import { translateLanguage } from '../../translation';
// import authenticationService from '../../services/authentication/index';
// import Phantom from '../../services/phantom/index';

function* loginWorker(action) {
  try {
    const result = yield loginService(action.payload);
    const { accessToken, user } = result;
    if (accessToken) {
      signIn(accessToken);
      openSuccessToaster({ message: translateLanguage('loggedSuccessfully') });
      yield put(loginSuccess(user));
    }
  } catch (error) {
    yield put(loginFailure(error));
  }
}

// function* logoutWorker() {
// 	try {
// 		const { data, error } = yield authenticationService.logout();
// 		if (data) {
// 			yield put(logoutSuccess());
// 			Phantom.disconnectWallet()
// 			// yield Metamask.disconnectWallet()
// 			signOut();
// 			openSuccessToaster({ message: 'Logged out successfully' });
// 		} else {
// 			openErrorToaster({ message: error || 'Logged out Failed' });
// 		}
// 	} catch (error) {
// 		yield put(logoutFailure());
// 	}
// }

function* signupWorker(action) {
  try {
    const result = yield signupService(action.payload);
    console.log(result);
    const { data, error } = result;
    if (data) {
      const { accessToken, userId } = data;
      signIn(accessToken);
      openSuccessToaster({ message: translateLanguage('loggedSuccessfully') });
      yield put(signupSuccess(userId));
      // window.location.href = "/";
    }
    if (error) {
      yield put(signupFailure(error));
    }
  } catch (error) {
    yield put(signupFailure(error));
  }
}

function* forgetPasswordWorker(action) {
  try {
    const { data, error } = yield forgotPassword(action.payload);
    if (data) {
      // openSuccessToaster({ message: 'Request Sent Successfully' });
      yield put(forgotPasswordSuccess(data));
      // yield put(setTokenSentStatus({ status: true }));
      // window.location.href = "/";
    }

    if (error) {
      openErrorToaster({ message: error.message });
      yield put(forgotPasswordFailure());
    }
  } catch (error) {
    openErrorToaster({ message: error?.message });
    yield put(forgotPasswordFailure());
  }
}

// function* verifyPasswordTokenWorker(action) {
// 	try {
// 		const { data, error } = yield authenticationService.verifyPasswordToken(
// 			action.payload
// 		);
// 		if (data) {
// 			openSuccessToaster({ message: 'verified password token Successfully' });
// 			yield put(verifyPasswordTokenSuccess(data));
// 			window.location.href = '/';
// 		}

// 		if (error) {
// 			openErrorToaster({ message: error || 'password token not verified' });
// 			yield put(verifyPasswordTokenFailure());
// 		}
// 	} catch (error) {
// 		openErrorToaster({ message: error || 'password token not verified' });
// 		yield put(verifyPasswordTokenFailure());
// 	}
// }

function* metamaskLoginWorker(action) {
  try {
    const { data, error } = yield Metamask.requestAccount(action.payload);
    if (data === 'REDIRECTED_TO_MOBILE_APP') {
      window.location.href = '/';
      return;
    }
    if (data) {
      const { token, userId } = data;
      signIn(token);
      openSuccessToaster({ message: 'Logged in with metamask successfully' });
      yield put(loginSuccess(userId));
      // const { token, resToken, isMetaMaskUser, walletAddress, betToken } = data;

      // yield put(showSuccessMessage({ tKey: "HEADER.METAMASK_LOGIN_SUCCESS" }));
      yield put(metamaskLoginSuccess());
    }
    if (error) {
      // alert("Error");
      openErrorToaster({ message: error.message });
      yield put(metamaskLoginFailure());
    }
  } catch (error) {
    // alert("Error");
    openErrorToaster({ message: error.message });
    yield put(metamaskLoginFailure());
  }
}

function* phantomLoginWorker(action) {
  try {
    yield Phantom.disconnectWallet();
    const { data, error } = yield Phantom.connectToPhantom(action.payload);
    if (data) {
      const { token, userId } = data;
      signIn(token);
      openSuccessToaster({ message: 'Logged in with phantom successfully' });
      yield put(loginSuccess(userId));
      // const { token, resToken, isMetaMaskUser, walletAddress, betToken } = data;

      // yield put(showSuccessMessage({ tKey: 'HEADER.METAMASK_LOGIN_SUCCESS' }));
      yield put(phantomLoginSuccess());
    }
    if (error) {
      // alert("Error");
      openErrorToaster({ message: error.message });
      yield put(phantomLoginFailure());
    }
  } catch (error) {
    // alert("Error");
    openErrorToaster({ message: error.message });
    yield put(phantomLoginFailure());
  }
}

function* authenticationWatcher() {
  yield takeLatest(loginStart.type, loginWorker);
  // yield takeLatest(logoutStart.type, logoutWorker);
  yield takeLatest(signupStart.type, signupWorker);
  yield takeLatest(forgotPasswordStart.type, forgetPasswordWorker);
  // yield takeLatest(verifyPasswordTokenStart.type, verifyPasswordTokenWorker);
  yield takeLatest(metamaskLoginStart.type, metamaskLoginWorker);
  yield takeLatest(phantomLoginStart.type, phantomLoginWorker);
}

export default authenticationWatcher;
