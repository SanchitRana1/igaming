import { signIn, signOut } from "helpers/cookie.helpers";
import { openErrorToaster, openSuccessToaster } from "helpers/toaster.helpers";
import { put, takeLatest } from "redux-saga/effects";
import { loginStart, loginSuccess, loginFailure, logoutSuccess, logoutStart, logoutFailure, forgotPasswordStart, forgotPasswordSuccess, forgotPasswordFailure, setTokenSentStatus, verifyPasswordTokenStart, verifyPasswordTokenSuccess, verifyPasswordTokenFailure } from "../../redux/authentication/index";
import authenticationService from "../../services/authentication/index";


function* loginWorker (action) {
  try {
    const { data, error } = yield authenticationService.login(action.payload);
    if (data) {
      const { accessToken, userId } = data;
      signIn(accessToken)
      openSuccessToaster({ message: 'Logged in successfully' });
      yield put(loginSuccess(userId));
      // window.location.href = "/";
    }

    if (error) {
      openErrorToaster({ message: error?.message || 'Invalid Credentials' });
      yield put(loginFailure());
    }
  } catch (error) {
    openErrorToaster({ message: error.message || 'Invalid Credentials' });
    yield put(loginFailure());
  }
}


function* logoutWorker () {
  try {
    const { data, error } = yield authenticationService.logout();
    if (data) {
      yield put(logoutSuccess());
      signOut()
      openSuccessToaster({ message: 'Logged out successfully' });
    } else {
      openErrorToaster({ message: error || 'Logged out Failed' });
    }

  } catch (error) {
    yield put(logoutFailure());
  }
}


function* forgetPasswordWorker (action) {
  try {
    const { data, error } = yield authenticationService.forgotPassword(action.payload);
    if (data) {

      openSuccessToaster({ message: 'Request Sent Successfully' });
      yield put(forgotPasswordSuccess(data));
      yield put(setTokenSentStatus({ status: true }))
      // window.location.href = "/";
    }

    if (error) {
      openErrorToaster({ message: error.message });
      yield put(forgotPasswordFailure());
    }
  } catch (error) {
    openErrorToaster({ message: error.message });
    yield put(forgotPasswordFailure());
  }
}

function* verifyPasswordTokenWorker (action) {
  try {
    const { data, error } = yield authenticationService.verifyPasswordToken(action.payload);
    if (data) {

      openSuccessToaster({ message: 'verified password token Successfully' });
      yield put(verifyPasswordTokenSuccess(data));
      window.location.href = "/";
    }

    if (error) {
      openErrorToaster({ message: error || "password token not verified" });
      yield put(verifyPasswordTokenFailure());
    }
  } catch (error) {
    openErrorToaster({ message: error || "password token not verified" });
    yield put(verifyPasswordTokenFailure());
  }
}

function* authenticationWatcher () {
  yield takeLatest(loginStart.type, loginWorker);
  yield takeLatest(logoutStart.type, logoutWorker);
  yield takeLatest(forgotPasswordStart.type, forgetPasswordWorker);
  yield takeLatest(verifyPasswordTokenStart.type, verifyPasswordTokenWorker);

}

export default authenticationWatcher;
