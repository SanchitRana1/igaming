import { put, takeEvery } from "redux-saga/effects";

import { getUserSignUpStart, getUserSignUpSuccess, getUserSignUpFailure, setShowUserSignupPopup, setShowUserVerifyEmailPopup } from "../../redux/signup";
import SignupService from "../../services/signup/index"
import { openErrorToaster, openSuccessToaster } from '../../../helpers/toaster.helpers';

function* userSignupWatcher () {
  yield takeEvery(getUserSignUpStart.type, userSignupWorker);
}

function* userSignupWorker (action) {
  try {
    const { data, error } = yield SignupService.getSignup(action.payload?.userDetails);
    if (data) {
      yield put(getUserSignUpSuccess(data || []));
      yield put(setShowUserSignupPopup(false))
      yield put(setShowUserVerifyEmailPopup(true))
      openSuccessToaster({ message: 'Signed up successfully' });
    }
    if (error) {
      yield put(getUserSignUpFailure());
      openErrorToaster({ message: error });
    }
  } catch (error) {
    yield put(getUserSignUpFailure());
    openErrorToaster({ message: error });
  }
}

export default userSignupWatcher;
