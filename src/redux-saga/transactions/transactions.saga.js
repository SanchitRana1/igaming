import { put, takeLatest } from 'redux-saga/effects';
import {
  fetchAllCurrencyStart,
  fetchAllCurrencySuccess,
  fetchAllCurrencyFailure,
  depositStart,
  depositSuccess,
  depositFailure,
} from './transactions.redux';
import { fetchAllCurrencyTypesService, getDepositService } from '../../network/services/transactions.service';
import { notifyError } from '../../helpers/helper';
import { removeAuthToken } from '../../utils/tokenOps';

function* transactionWatcher() {
  yield takeLatest(fetchAllCurrencyStart.type, fetchAllCurrencyWorker);
  yield takeLatest(depositStart.type, depositWorker);
}
function* depositWorker(action) {
  const api = getDepositService;
  try {
    const data = yield api(action?.payload);
    if (data) {
      yield put(
        depositSuccess({
          data,
        })
      );
    }
    if (data?.errors) {
      removeAuthToken();
      yield put(depositFailure());
    }
  } catch (error) {
    removeAuthToken();
    yield put(depositFailure());
    notifyError(error);
  }
}
function* fetchAllCurrencyWorker() {
  const api = fetchAllCurrencyTypesService;
  try {
    const data = yield api();
    if (data) {
      yield put(
        fetchAllCurrencySuccess({
          allCurrencyTypes: data,
        })
      );
    }
    if (data?.errors) {
      removeAuthToken();
      yield put(fetchAllCurrencyFailure());
    }
  } catch (error) {
    removeAuthToken();
    yield put(fetchAllCurrencyFailure());
    notifyError(error);
  }
}
export default transactionWatcher;
