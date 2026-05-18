import { put, takeEvery } from 'redux-saga/effects';
import i18next from 'i18next';
import {
  getCasinoTransactionsStart,
  getCasinoTransactionsSuccess,
  getCasinoTransactionsFailure,
} from './casinoTransaction.redux';
import { getCasinoTransaction } from '../../../network/services/casino.service';
import notify from '../../../helpers/notify.helpers';

function* casinoTransactionWatcher() {
  yield takeEvery(getCasinoTransactionsStart.type, casinoTransactionWorker);
}

function* casinoTransactionWorker(action) {
  try {
    const data = yield getCasinoTransaction(action.payload);
    if (data) {
      yield put(
        getCasinoTransactionsSuccess({
          transactions: data?.casinoTransaction?.rows,
          count: data?.casinoTransaction?.count,
        })
      );
    }
  } catch (error) {
    if (error && error[ 0 ]?.description) {
      notify('ERROR', error[ 0 ]?.description);
    } else {
      notify('ERROR', i18next.t('COMMON.ERROR'));
    }
    yield put(getCasinoTransactionsFailure());
  }
}

export default casinoTransactionWatcher;
