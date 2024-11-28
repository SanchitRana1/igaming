import { put, takeLatest } from "redux-saga/effects";

import {
  getStreamDataStart,
  getStreamDataSuccess,
  getStreamDataFailure
} from "../../redux/stream";
import Stream from "../../services/stream";
import { showErrorMessage } from "../../redux/toast/index";

function* streamWatcher() {
  yield takeLatest(getStreamDataStart.type, streamWorker);
}

function* streamWorker(action) {
  try {
    const { data } = yield Stream.getStreamData({
      ...action.payload
    });
    if (!data?.data) {
      yield put(
        showErrorMessage({
          tKey: "SB_HOME.STREAM_UNAVAILABLE"
        })
      );
    }
    yield put(getStreamDataSuccess({ streamData: data?.data || null }));
  } catch (error) {
    yield put(getStreamDataFailure());
    yield put(showErrorMessage({ msg: error.message }));
  }
}

export default streamWatcher;
