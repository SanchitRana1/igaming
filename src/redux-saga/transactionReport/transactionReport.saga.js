/* eslint-disable computed-property-spacing */
import { put, takeEvery } from 'redux-saga/effects';
import i18next from 'i18next';
import { getTransactionsStart, getTransactionsSuccess, getTransactionsFailure } from './transactionReport.redux';
import notify from '../../helpers/notify.helpers';
import getTransactions from '../../network/services/transactionReport.service';

function* transactionReportWatcher() {
  yield takeEvery(getTransactionsStart.type, transactionWorker);
}

function* transactionWorker(action) {
  try {
    const data = yield getTransactions(action.payload);
    if (data) {
      yield put(
        getTransactionsSuccess({
          transactions: data?.rows,
          count: data?.count,
        })
      );
    }
  } catch (error) {
    if (error && error[0]?.description) {
      notify('ERROR', error[0]?.description);
    } else {
      notify('ERROR', i18next.t('COMMON.ERROR'));
    }
    yield put(getTransactionsFailure());
  }
}

export default transactionReportWatcher;
