import {
  put,
  takeLatest
} from "redux-saga/effects";
import { openErrorToaster } from "helpers/toaster.helpers";
import { setBetLimit } from "../../redux/betslip/index";
import { showErrorMessage } from "../../redux/toast/index";
import { getUserInfoFailure, getUserInfoStart, getUserInfoSuccess, getUserSettingFailure, getUserSettingStart, getUserSettingSuccess } from "../../redux/user/index";
import UserService from "../../services/user/index";

function* getUserInfoWorker (action) {
  try {
    const { data, error } = yield UserService.getUserInfo(
      action.payload
    );
    if (data) {
      yield put(
        getUserInfoSuccess(data)
      );
    }
    else if (error) {
      // yield put(showErrorMessage({ msg: error }));
      yield put(getUserInfoFailure());
    }
  } catch (error) {
    // console.log("ERROR", error)
    // yield put(getTopMatchesFailure());
    // yield put(showErrorMessage({ msg: error }));
  }
}


function* getUserSettingData (action) {
  try {
    const { data, error } = yield UserService.getUserSetting(
      action.payload
    );
    if (data) {
      yield put(
        getUserSettingSuccess(data)
      );

      yield put(setBetLimit(data))
    }
    if (error) {
      yield put(openErrorToaster({ msg: error }));
      yield put(getUserSettingFailure());
    }
  } catch (error) {
    yield put(openErrorToaster({ msg: error }));
    yield put(getUserSettingFailure());
  }
}

function* userInfoWatcher () {
  yield takeLatest(getUserInfoStart.type, getUserInfoWorker);
  yield takeLatest(getUserSettingStart.type, getUserSettingData);
}

export default userInfoWatcher;
