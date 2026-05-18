import {
  // call,
  put,
  // takeEvery,
  takeLatest,
} from 'redux-saga/effects';
import {} from // fetchAllCurrencyTypesService,
// getDepositService,
// getValidateWidrawal,
// getWithdrawRequest,
// convertActualAmoutService,
// convertCryptoAmoutService,
// getuserTransaction,
// getDepositFiatService,
// getDepositTipService,
// getDepositSolutionListFiatService,
// getwithdrawFiatService,
// getTransactionLimitService,
'@network/services/transactions.service';
import { notifyError } from '@helpers/helper';
// import { removeAuthToken } from '@utils/tokenOps';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
// openWarningToaster,
// openSuccessToaster,
// import { translateLanguage } from '@translation';
import {
  fetchAllVipRanksStart,
  fetchAllVipRanksSuccess,
  fetchAllVipRanksFailure,
  fetchVipUserStart,
  fetchVipUserSuccess,
  fetchVipUserFail,
  fetchAllVipSubcategoriesStart,
  fetchAllVipSubcategoriesSuccess,
  fetchAllVipSubcategoriesFailure,
} from './vip.redux';
import {
  fetchAllVipRanksService,
  fetchVipSubcategoriesService,
  fetchVipUserService,
} from '../../network/services/vip.service';

function* fetchAllVipRanksWorker() {
  try {
    // console.log("InsidefetchAllVipRanksWorker" )
    const data = yield fetchAllVipRanksService();
    // console.log("Data", data)
    if (data) {
      yield put(
        fetchAllVipRanksSuccess({
          allVipRanks: data.vips,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(fetchAllVipRanksFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(fetchAllVipRanksFailure());
    notifyError(error);
  }
}

function* fetchAllVipSubcategoriesWorker() {
  try {
    const data = yield fetchVipSubcategoriesService();
    // console.log("data",data)
    if (data) {
      yield put(
        fetchAllVipSubcategoriesSuccess({
          allVipSubcategories: data.rows,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(fetchAllVipSubcategoriesFailure());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(fetchAllVipSubcategoriesFailure());
    notifyError(error);
  }
}

function* fetchVipUserWorker() {
  try {
    // console.log("InsidefetchAllVipRanksWorker" )
    const data = yield fetchVipUserService();
    if (data) {
      yield put(
        fetchVipUserSuccess({
          vipUser: data,
        })
      );
    }
    if (data?.errors) {
      // removeAuthToken();
      yield put(fetchVipUserFail());
    }
  } catch (error) {
    // removeAuthToken();
    yield put(fetchVipUserFail());
    openErrorToaster({ message: error?.message });
    // notifyError(error);
  }
}

function* vipWatcher() {
  // yield takeEvery(getUserTransactionStart.type, userTransactionWorker);
  // yield takeEvery(getCasinoTransactionStart.type, userCasinoTransactionWorker);
  // yield takeLatest(fetchAllCurrencyStart.type, fetchAllCurrencyWorker);
  // yield takeLatest(depositStart.type, depositWorker);
  // yield takeLatest(depositFiatStart.type, depositFiatWorker);
  // yield takeLatest(withDrawFiatStart.type, withDrawFiatWorker);
  // yield takeLatest(getTransactionLimitStart.type, getTransactionLimitWorker);
  // yield takeLatest(depositSolutionListFiatStart.type, depositSolutionListFiatWorker);
  // yield takeLatest(validateAddressStart.type, validateAddressWorker);
  // yield takeLatest(withdrawalRequestStart.type, withdrawalRequestWorker);
  // yield takeLatest(convetActualAmountStart.type, convertAmountWorker);
  // yield takeLatest(convetCryptoAmountStart.type, convertCryptoAmountWorker);

  // yield takeLatest(depositTipStart.type, depositTipWorker);

  yield takeLatest(fetchAllVipRanksStart.type, fetchAllVipRanksWorker);
  yield takeLatest(fetchAllVipSubcategoriesStart.type, fetchAllVipSubcategoriesWorker);
  yield takeLatest(fetchVipUserStart.type, fetchVipUserWorker);
}

export default vipWatcher;
