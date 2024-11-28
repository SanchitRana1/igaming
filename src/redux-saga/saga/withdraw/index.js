import { call, put, takeEvery } from 'redux-saga/effects';
import { openErrorToaster, openSuccessToaster } from 'helpers/toaster.helpers';
import { withdrawFail, withdrawStart, withdrawSuccess } from '../../redux/withdraw/index';
// eslint-disable-next-line import/no-cycle
import WithdrawService from '../../services/withdraw/index';


function* withdrawWorker (action) {
  try {
    const { payload } = action
    const response = yield call(WithdrawService.withdraw, payload)
    if (response?.error) {
      yield put(withdrawFail(response?.error))
      openErrorToaster({ message: response?.error || 'Withdraw request failed' })
    }
    else {
      yield put(withdrawSuccess(response.data))
      payload.callBack();
      openSuccessToaster({
        message: 'Withdraw request raised successfully'
      })
    }
  }
  catch (e) {
    yield put(withdrawFail(e))
    openErrorToaster({
      message: 'Something went wrong ...',
    });
  }
}

function* withdrawWatcher () {
  yield takeEvery(withdrawStart.type, withdrawWorker)
}

export default withdrawWatcher;
