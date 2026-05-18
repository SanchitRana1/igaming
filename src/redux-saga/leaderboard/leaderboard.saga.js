import {
  // call,
  put,
  // takeEvery,
  takeLatest,
} from 'redux-saga/effects';
import {} from // fetchAllCurrencyTypesService,
'@network/services/transactions.service';
import { notifyError } from '@helpers/helper';
// import { removeAuthToken } from '@utils/tokenOps';
import {} from // openWarningToaster,
// openSuccessToaster,
// openErrorToaster,
'@network/interceptors/handlers/toaster.helpers';
import { fetchLeaderboardDataFail, fetchLeaderboardDataStart, fetchLeaderboardDataSuccess } from './leaderboard.redux';
import { fetchLeaderboardService } from '../../network/services/leaderboard.service';

function* fetchLeaderboardWorker(action) {
  try {
    // console.log("InsidefetchAllVipRanksWorker" )
    // console.log("payload in fetchLeaderboardWorker", action.payload);
    // const { userId } = action.payload || {};
    const data = yield fetchLeaderboardService(action.payload);
    if (data) {
      yield put(fetchLeaderboardDataSuccess(data));
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(fetchLeaderboardDataFail());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(fetchLeaderboardDataFail());
    notifyError(error);
  }
}

function* leaderboardWatcher() {
  yield takeLatest(fetchLeaderboardDataStart.type, fetchLeaderboardWorker);
}

export default leaderboardWatcher;
