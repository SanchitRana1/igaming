import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import {
  fetchAllCurrencyTypesService,
  getDepositService,
  getValidateWidrawal,
  getWithdrawRequest,
  convertActualAmoutService,
  convertCryptoAmoutService,
  getuserTransaction,
  getDepositFiatService,
  getDepositTipService,
  getDepositSolutionListFiatService,
  getwithdrawFiatService,
  getTransactionLimitService,
  getEstimationFeesService,
  getAvailableAmountConvetedService,
} from '@network/services/transactions.service';
import { notifyError } from '@helpers/helper';
// import { removeAuthToken } from '@utils/tokenOps';
import {
  openWarningToaster,
  openSuccessToaster,
  openErrorToaster,
} from '@network/interceptors/handlers/toaster.helpers';
import { translateLanguage } from '@translation';
import {
  fetchAllCurrencyStart,
  fetchAllCurrencySuccess,
  fetchAllCurrencyFailure,
  depositStart,
  depositSuccess,
  depositFailure,
  validateAddressStart,
  validateAddressSuccess,
  validateAddressFailure,
  withdrawalRequestStart,
  withdrawalRequestFailure,
  withdrawalRequestSuccess,
  convetActualAmountStart,
  convetCryptoAmountStart,
  convertedActualAmountFailure,
  convertActualAmountSuccess,
  getUserTransactionSuccess,
  getUserTransactionFailure,
  getUserTransactionStart,
  getCasinoTransactionStart,
  getCasinoTransactionFailure,
  getCasinoTransactionSuccess,
  depositFiatStart,
  withDrawFiatStart,
  depositFiatSuccess,
  depositFiatFailure,
  depositSolutionListFiatStart,
  depositSolutionListFiatSuccess,
  depositSolutionListFiatFailure,
  withDrawFiatSuccess,
  withDrawFiatFailure,
  getTransactionLimitStart,
  getTransactionLimitFailure,
  getTransactionLimitSuccess,
  depositTipStart,
  depositTipFailure,
  depositTipSuccess,
  converCryptoAmountSuccess,
  getEstimationFeesStart,
  getAvailableAmountConvetedStart,
  getEstimationFeesFailure,
  getEstimationFeesSuccess,
  getAvailableAmountConvetedFailure,
  getAvailableAmountConvetedSuccess,
  getWithdrawalAmountConvetedStart,
  getWithdrawalAmountConvetedSuccess,
  getWithdrawalAmountConvetedFailure,
  getSportsbookTransactionSuccess,
  getSportsbookTransactionFailure,
  getSportsbookTransactionStart,
  getBonusTransactionStart,
  getBonusTransactionSuccess,
  getBonusTransactionFailure,
  getBonusWageringTransactionStart,
  getBonusWageringTransactionSuccess,
  getBonusWageringTransactionFailure,
} from './transactions.redux';
import { setOpenAuthPopup } from '../auth/auth.redux';
import {
  getBonusTransaction,
  getBonusWageringTransaction,
  getCasinoTransaction,
  getSportsbookTransaction,
} from '../../network/services/casino.service';

function* depositWorker(action) {
  try {
    const data = yield getDepositService(action?.payload);
    if (data) {
      yield put(
        depositSuccess({
          data,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(depositFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(depositFailure());
    notifyError(error);
  }
}
function* getTransactionLimitWorker(action) {
  try {
    const data = yield getTransactionLimitService(action?.payload);
    if (data) {
      yield put(
        getTransactionLimitSuccess({
          data,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(getTransactionLimitFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(getTransactionLimitFailure());
    notifyError(error);
  }
}
function* getEstimationFeesWorker(action) {
  try {
    const data = yield getEstimationFeesService(action?.payload);
    if (data) {
      yield put(
        getEstimationFeesSuccess({
          data,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(getEstimationFeesFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(getEstimationFeesFailure());
    notifyError(error);
  }
}

function* getAvailableAmountConvetedWorker(action) {
  try {
    const data = yield getAvailableAmountConvetedService(action?.payload);
    if (data) {
      yield put(
        getAvailableAmountConvetedSuccess({
          data,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(getAvailableAmountConvetedFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(getAvailableAmountConvetedFailure());
    notifyError(error);
  }
}

function* getWithdrawalAmountConvetedWorker(action) {
  try {
    const data = yield getAvailableAmountConvetedService(action?.payload);
    if (data) {
      yield put(
        getWithdrawalAmountConvetedSuccess({
          data,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(getWithdrawalAmountConvetedFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(getWithdrawalAmountConvetedFailure());
    notifyError(error);
  }
}

function* withDrawFiatWorker(action) {
  try {
    const data = yield getwithdrawFiatService(action?.payload);

    if (data && !data?.errors) {
      yield put(
        withDrawFiatSuccess({
          data,
        })
      );
      openSuccessToaster({ message: data?.message || translateLanguage('Withdrawrequestedsuccessfully') });
    } else {
      yield put(withDrawFiatFailure());
    }
  } catch (error) {
    yield put(withDrawFiatFailure());
    openErrorToaster({ message: error?.message || translateLanguage('Widhrawrequestfailed') });
  }
}
function* depositFiatWorker(action) {
  try {
    const data = yield getDepositFiatService(action?.payload);
    if (data) {
      if (data?.redirect_url && typeof window !== 'undefined') {
        window.open(data.redirect_url, '_blank', 'noopener,noreferrer');
      }
      yield put(
        depositFiatSuccess({
          data,
        })
      );

      // openSuccessToaster({ message: data?.message || translateLanguage('Deposit Successful') });
      return;
    }

    // removeAuthToken();
    yield put(depositFiatFailure());
  } catch (error) {
    // removeAuthToken();
    yield put(depositFiatFailure());
    // const errorMessage = error?.description || error?.message || 'Something went wrong';
    // openErrorToaster({ message: errorMessage });
  }
}
function* depositSolutionListFiatWorker(action) {
  try {
    const data = yield getDepositSolutionListFiatService(action?.payload);
    if (data) {
      yield put(
        depositSolutionListFiatSuccess({
          data,
        })
      );
      // openSuccessToaster({ message: data?.message || translateLanguage('depositrequestedsuccessfully') });
    }

    if (data?.errors) {
      // removeAuthToken();
      yield put(depositSolutionListFiatFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(depositSolutionListFiatFailure());
    notifyError(error);
  }
}

function* fetchAllCurrencyWorker() {
  try {
    const data = yield fetchAllCurrencyTypesService();
    if (data) {
      yield put(
        fetchAllCurrencySuccess({
          allCurrencyTypes: data,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(fetchAllCurrencyFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(fetchAllCurrencyFailure());
    notifyError(error);
  }
}
function* userTransactionWorker(action) {
  try {
    const response = yield call(getuserTransaction, action.payload);

    if (response) {
      yield put(getUserTransactionSuccess(response));
    } else {
      yield put(getUserTransactionFailure());
      openErrorToaster({ message: 'User transaction not found' });
    }
  } catch (error) {
    yield put(getUserTransactionFailure());
    openErrorToaster({ message: error?.message || 'User transaction not found' });
  }
}

function* userSportsbookTransactionWorker(action) {
  try {
    const response = yield call(getSportsbookTransaction, action.payload);

    if (response) {
      const modifiedResponse = {
        ...response,
        transactionList:
          response?.transactionList?.map((item) => ({
            ...item,
            type: 'sportsBook',
          })) || [],
      };
      yield put(getSportsbookTransactionSuccess(modifiedResponse));
    } else {
      yield put(getSportsbookTransactionFailure());
      openErrorToaster({ message: 'User transaction not found' });
    }
  } catch (error) {
    yield put(getSportsbookTransactionFailure());
    openErrorToaster({ message: error?.message || 'User transaction not found' });
  }
}

function* userBonusTransactionWorker(action) {
  try {
    const response = yield call(getBonusTransaction, action.payload);

    if (response) {
      yield put(getBonusTransactionSuccess(response?.data));
    } else {
      yield put(getBonusTransactionFailure());
      openErrorToaster({ message: 'User Bonus transaction not found' });
    }
  } catch (error) {
    yield put(getBonusTransactionFailure());
    openErrorToaster({ message: error?.message || 'User Bonus transaction not found' });
  }
}

function* userBonusWageringTransactionWorker(action) {
  try {
    const response = yield call(getBonusWageringTransaction, action.payload);

    if (response) {
      yield put(
        getBonusWageringTransactionSuccess({
          transactionList: response || [],
          totalPage: 1,
        })
      );
    } else {
      yield put(getBonusWageringTransactionFailure());
      openErrorToaster({ message: 'Bonus wagering data not found' });
    }
  } catch (error) {
    yield put(getBonusWageringTransactionFailure());
    openErrorToaster({ message: error?.message || 'Bonus wagering data not found' });
  }
}

function* userCasinoTransactionWorker(action) {
  try {
    const response = yield call(getCasinoTransaction, action.payload);

    if (response) {
      yield put(getCasinoTransactionSuccess(response));
    } else {
      yield put(getCasinoTransactionFailure());
      openErrorToaster({ message: 'User transaction not found' });
    }
  } catch (error) {
    yield put(getCasinoTransactionFailure());
    openErrorToaster({ message: error?.message || 'User transaction not found' });
  }
}

function* validateAddressWorker(action) {
  try {
    const result = yield getValidateWidrawal(action.payload?.data);
    if (result) {
      yield put(validateAddressSuccess(result));
      if (result === 'OK') {
        action?.payload?.dispatch(
          withdrawalRequestStart({
            data: {
              ...action?.payload?.data,
              fiatAmount: action?.payload?.data?.withdrawalAmount,
              currency: 'USD',
            },
            handleClose: action?.payload?.handleClose,
          })
        );
        action?.payload?.dispatch(setOpenAuthPopup(false));
      }
    }
  } catch (error) {
    yield put(validateAddressFailure(error));
    // action?.payload?.dispatch(setOpenAuthPopup(true));
    openWarningToaster({ message: error?.message || translateLanguage('AddressValidationFailed') });
  }
}

function* withdrawalRequestWorker(action) {
  try {
    const result = yield getWithdrawRequest(action?.payload?.data);
    yield put(withdrawalRequestSuccess(result));
    action?.payload?.handleClose();
    openSuccessToaster({ message: translateLanguage('Withdrawrequestedsuccessfully') });
  } catch (error) {
    yield put(withdrawalRequestFailure(error));
    action?.payload?.handleClose?.();
    openErrorToaster({ message: error?.message ?? translateLanguage('Widhrawrequestfailed') });
  }
}

function* convertAmountWorker(action) {
  try {
    const result = yield convertActualAmoutService(action?.payload);
    yield put(convertActualAmountSuccess(result?.estimated_amount));
  } catch (error) {
    yield put(convertedActualAmountFailure(error));
    openErrorToaster({ message: error?.message ?? translateLanguage('ConversionFailed') });
  }
}

function* convertCryptoAmountWorker(action) {
  try {
    const result = yield convertCryptoAmoutService(action?.payload);
    yield put(converCryptoAmountSuccess(result?.nowPay?.estimated_amount));
  } catch (error) {
    // yield put(convertedActualAmountFailure(error));
    openErrorToaster({ message: error?.message ?? translateLanguage('ConversionFailed') });
  }
}

function* depositTipWorker(action) {
  try {
    const res = yield getDepositTipService(action?.payload);
    if (!res || res?.error) {
      yield put(depositTipFailure());
      openErrorToaster({ message: res?.error || translateLanguage('somethingWentWrong') });
      return;
    }
    yield put(depositTipSuccess(res));
    openSuccessToaster({ message: res.message || translateLanguage('tipSentSuccessfully') });
  } catch (err) {
    yield put(depositTipFailure());
    openErrorToaster({ message: err?.message || translateLanguage('Something went wrong') });
  }
}

function* transactionWatcher() {
  yield takeEvery(getUserTransactionStart.type, userTransactionWorker);
  yield takeEvery(getCasinoTransactionStart.type, userCasinoTransactionWorker);
  yield takeEvery(getSportsbookTransactionStart.type, userSportsbookTransactionWorker);
  yield takeEvery(getBonusTransactionStart.type, userBonusTransactionWorker);
  yield takeEvery(getBonusWageringTransactionStart.type, userBonusWageringTransactionWorker);
  yield takeLatest(fetchAllCurrencyStart.type, fetchAllCurrencyWorker);
  yield takeLatest(depositStart.type, depositWorker);
  yield takeLatest(depositFiatStart.type, depositFiatWorker);
  yield takeLatest(withDrawFiatStart.type, withDrawFiatWorker);
  yield takeLatest(getTransactionLimitStart.type, getTransactionLimitWorker);
  yield takeLatest(getEstimationFeesStart.type, getEstimationFeesWorker);
  yield takeLatest(getAvailableAmountConvetedStart.type, getAvailableAmountConvetedWorker);
  yield takeLatest(getWithdrawalAmountConvetedStart.type, getWithdrawalAmountConvetedWorker);

  yield takeLatest(depositSolutionListFiatStart.type, depositSolutionListFiatWorker);
  yield takeLatest(validateAddressStart.type, validateAddressWorker);
  yield takeLatest(withdrawalRequestStart.type, withdrawalRequestWorker);
  yield takeLatest(convetActualAmountStart.type, convertAmountWorker);
  yield takeLatest(convetCryptoAmountStart.type, convertCryptoAmountWorker);

  yield takeLatest(depositTipStart.type, depositTipWorker);
}

export default transactionWatcher;
