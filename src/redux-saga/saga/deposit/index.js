import { call, put, takeEvery } from 'redux-saga/effects';
// eslint-disable-next-line no-unused-vars
import { openErrorToaster, openSuccessToaster } from 'helpers/toaster.helpers';
// import { getTranslation } from 'helpers/translations.helpers';
import {
  depositFailure,
  depositStart,
  depositSuccess,
  getPymentResponseFailure,
  getPymentResponseStart,
  getPymentResponseSuccess,
} from '../../redux/deposit/index';
// eslint-disable-next-line import/no-cycle
import DepositService from '../../services/deposit/index';

function* depositWorker (action) {
  try {
    const { payload } = action;
    const response = yield call(DepositService?.deposit, payload);
    yield put(depositSuccess(response?.data));
    payload?.callBack();
    if (response?.data?.result?.data?.transactionId) {

      window.open(`https://interac.express-connect.com/cpi?transaction=${response?.data?.result?.data?.transactionId}&token=${response?.data?.result?.token}`, "_blank")
    }
    if (response?.error) {
      openErrorToaster({
        message: response?.error,
      });
    }
    // openSuccessToaster({ message: getTranslation('LOBBY.Deposited') });
  } catch (error) {
    yield put(depositFailure(error));
    openErrorToaster({
      message: 'Something went wrong ...',
    });
  }
}

function* paymentResponseWorker (action) {
  try {
    const response = yield call(
      DepositService.paymentResponse,
      action?.payload
    );
    // eslint-disable-next-line vars-on-top, no-var
    // var newWindow = window.open();
    // newWindow.document.write(response);
    // document.write(response, "_blank")
    // yield put(getPymentResponseSuccess(response));
    // openSuccessToaster({ message: getTranslation('LOBBY.Deposited') });
  } catch (error) {
    yield put(getPymentResponseFailure(error));
  }
}

function* depositWatcher () {
  yield takeEvery(depositStart.type, depositWorker);
  yield takeEvery(getPymentResponseStart.type, paymentResponseWorker);
}

export default depositWatcher;
