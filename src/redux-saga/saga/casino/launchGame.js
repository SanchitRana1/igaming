import {
  put,
  takeLatest,
} from "redux-saga/effects";
import { showErrorMessage } from "../../redux/toast/index";
import {
  getCasinoLaunchUrlFailure, getCasinoLaunchUrlInsufficientBal, getCasinoLaunchUrlStart, getCasinoLaunchUrlSuccess,
  getCasinoLaunchUrlUnavailable,
} from "../../redux/casino/launchGame";
import CasinoService from "../../services/casino/index";

function* getCasinoLaunchGameWorker (action) {
  try {
    const { data, error } = yield CasinoService.getLaunchGameRealUrl(
      action.payload
    )
    if (data) {
      if (data?.launch_url) {
        yield put(getCasinoLaunchUrlSuccess(data?.launch_url));
      }
      else if (data?.message === 'Insufficient balance') {
        yield put(getCasinoLaunchUrlInsufficientBal(data?.message))
      }
      else {
        yield put(getCasinoLaunchUrlUnavailable())
      }
    } 
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoLaunchUrlFailure(error));
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoLaunchUrlFailure());
  }
}
function* casinoLaunchGameWatcher () {
  yield takeLatest(getCasinoLaunchUrlStart.type, getCasinoLaunchGameWorker);
}

export default casinoLaunchGameWatcher;
