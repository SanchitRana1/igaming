import { put, takeLatest } from 'redux-saga/effects';
// import { showSuccessMessage } from '../../redux/toast/index';
// import { setShowUserSignupPopup } from '../../redux/signup/index';
// import Metamask from '../../services/metamask/index';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  // logoutSuccess,
  // logoutStart,
  // logoutFailure,
  // forgotPasswordStart,
  // forgotPasswordSuccess,
  // forgotPasswordFailure,
  // setTokenSentStatus,
  // verifyPasswordTokenStart,
  // verifyPasswordTokenSuccess,
  // verifyPasswordTokenFailure,
  metamaskLoginStart,
  metamaskLoginFailure,
  metamaskLoginSuccess,
  setUserLoginPopup,
  setUserSignupPopup,
  phantomLoginStart,
  phantomLoginSuccess,
  phantomLoginFailure,
  // setUserLoginPopup,
} from './auth.redux';
import { loginService } from '../../network/services/auth.service';
import { openErrorToaster, openSuccessToaster } from '../../network/interceptors/handlers/toaster.helpers';
import { signIn } from '../../helpers/cookie.helpers';
import Metamask from './metamask.utils';
import Phantom from './phantom.utils';
// import authenticationService from '../../services/authentication/index';
// import Phantom from '../../services/phantom/index';

function* loginWorker(action) {
  try {
    const { data, error } = yield loginService(action.payload);
    if (data) {
      const { accessToken, userId } = data;
      signIn(accessToken);
      openSuccessToaster({ message: 'Logged in successfully' });
      yield put(loginSuccess(userId));
      // window.location.href = "/";
    }

    if (error) {
      yield put(loginFailure(error));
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

// function* forgetPasswordWorker(action) {
// 	try {
// 		const { data, error } = yield authenticationService.forgotPassword(
// 			action.payload
// 		);
// 		if (data) {
// 			openSuccessToaster({ message: 'Request Sent Successfully' });
// 			yield put(forgotPasswordSuccess(data));
// 			yield put(setTokenSentStatus({ status: true }));
// 			// window.location.href = "/";
// 		}

// 		if (error) {
// 			openErrorToaster({ message: error.message });
// 			yield put(forgotPasswordFailure());
// 		}
// 	} catch (error) {
// 		openErrorToaster({ message: error.message });
// 		yield put(forgotPasswordFailure());
// 	}
// }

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
      yield put(setUserLoginPopup(false));
      yield put(setUserSignupPopup(false));
      // yield put(setShowUserSignupPopup(false));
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
      yield put(setUserLoginPopup(false));
      yield put(setUserLoginPopup(false));
      yield put(setUserSignupPopup(false));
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
  // yield takeLatest(forgotPasswordStart.type, forgetPasswordWorker);
  // yield takeLatest(verifyPasswordTokenStart.type, verifyPasswordTokenWorker);
  yield takeLatest(metamaskLoginStart.type, metamaskLoginWorker);
  yield takeLatest(phantomLoginStart.type, phantomLoginWorker);
}

export default authenticationWatcher;
