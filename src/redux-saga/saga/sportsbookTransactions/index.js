import {
  put,
  takeLatest
} from "redux-saga/effects";
import sportsbookTransactionsService from "../../services/sportsbookTransactions/index";
import { showErrorMessage } from "../../redux/toast/index";
import { getSportsbookTransactionsFailure, getSportsbookTransactionsStart, getSportsbookTransactionsSuccess } from "../../redux/sportsbookTransactions/index";

function* getSportsbookTransactionsWorker (action) {
  try {
    const { data, error } = yield sportsbookTransactionsService.getSportsbookTransactions(
      action.payload
    );
    if (data) {
      yield put(
        getSportsbookTransactionsSuccess(data)
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getSportsbookTransactionsFailure());
    }
  } catch (error) {
    console.log("ERROR", error)
  }
}

function* sportsbookTransactionsWatcher () {
  yield takeLatest(getSportsbookTransactionsStart.type, getSportsbookTransactionsWorker);
}

export default sportsbookTransactionsWatcher;
