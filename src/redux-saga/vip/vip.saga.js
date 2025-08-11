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
import {} from // openWarningToaster,
// openSuccessToaster,
// openErrorToaster,
'@network/interceptors/handlers/toaster.helpers';
// import { translateLanguage } from '@translation';
import {
  // fetchAllCurrencyStart,
  // fetchAllCurrencySuccess,
  // fetchAllCurrencyFailure,
  // depositStart,
  // depositSuccess,
  // depositFailure,
  // validateAddressStart,
  // validateAddressSuccess,
  // validateAddressFailure,
  // withdrawalRequestStart,
  // withdrawalRequestFailure,
  // withdrawalRequestSuccess,
  // convetActualAmountStart,
  // convetCryptoAmountStart,
  // convertedActualAmountFailure,
  // convertActualAmountSuccess,
  // getUserTransactionSuccess,
  // getUserTransactionFailure,
  // getUserTransactionStart,
  // getCasinoTransactionStart,
  // getCasinoTransactionFailure,
  // getCasinoTransactionSuccess,
  // depositFiatStart,
  // withDrawFiatStart,
  // depositFiatSuccess,
  // depositFiatFailure,
  // depositSolutionListFiatStart,
  // depositSolutionListFiatSuccess,
  // depositSolutionListFiatFailure,
  // withDrawFiatSuccess,
  // withDrawFiatFailure,
  // getTransactionLimitStart,
  // getTransactionLimitFailure,
  // getTransactionLimitSuccess,
  // depositTipStart,
  // depositTipFailure,
  // depositTipSuccess,
  // converCryptoAmountSuccess,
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
// import { setOpenAuthPopup } from '../auth/auth.redux';
// import { getCasinoTransaction } from '../../network/services/casino.service';
import {
  fetchAllVipRanksService,
  fetchVipSubcategoriesService,
  fetchVipUserService,
} from '../../network/services/vip.service';

// function* depositWorker(action) {
//   try {
//     const data = yield getDepositService(action?.payload);
//     if (data) {
//       yield put(
//         depositSuccess({
//           data,
//         })
//       );
//     }
//     if (data?.errors) {
//       // removeAuthToken();
//       yield put(depositFailure());
//     }
//   } catch (error) {
//     // removeAuthToken();
//     yield put(depositFailure());
//     notifyError(error);
//   }
// }
// function* getTransactionLimitWorker(action) {
//   try {
//     const data = yield getTransactionLimitService(action?.payload);
//     if (data) {
//       yield put(
//         getTransactionLimitSuccess({
//           data,
//         })
//       );
//     }
//     if (data?.errors) {
//       // removeAuthToken();
//       yield put(getTransactionLimitFailure());
//     }
//   } catch (error) {
//     // removeAuthToken();
//     yield put(getTransactionLimitFailure());
//     notifyError(error);
//   }
// }
// function* withDrawFiatWorker(action) {
//   try {
//     const data = yield getwithdrawFiatService(action?.payload);
//     if (data?.payout_url) {
//       yield put(
//         withDrawFiatSuccess({
//           data,
//         })
//       );
//     }
//     if (data?.errors) {
//       // removeAuthToken();
//       yield put(withDrawFiatFailure());
//     }
//   } catch (error) {
//     // removeAuthToken();
//     yield put(withDrawFiatFailure());
//     notifyError(error);
//   }
// }
// function* depositFiatWorker(action) {
//   try {
//     const data = yield getDepositFiatService(action?.payload);
//     if (data) {
//       if (data?.payment_url) {
//         // window.open(data?.payment_url, '_blank');
//         yield put(
//           depositFiatSuccess({
//             data,
//           })
//         );
//       }
//     }
//     if (data?.errors) {
//       // removeAuthToken();
//       yield put(depositFiatFailure());
//     }
//   } catch (error) {
//     // removeAuthToken();
//     yield put(depositFiatFailure());
//     notifyError(error);
//   }
// }
// function* depositSolutionListFiatWorker(action) {
//   try {
//     const data = yield getDepositSolutionListFiatService(action?.payload);
//     if (data) {
//       yield put(
//         depositSolutionListFiatSuccess({
//           data,
//         })
//       );
//     }
//     if (data?.errors) {
//       // removeAuthToken();
//       yield put(depositSolutionListFiatFailure());
//     }
//   } catch (error) {
//     // removeAuthToken();
//     yield put(depositSolutionListFiatFailure());
//     notifyError(error);
//   }
// }

// function* fetchAllCurrencyWorker() {
//   try {
//     const data = yield fetchAllCurrencyTypesService();
//     if (data) {
//       yield put(
//         fetchAllCurrencySuccess({
//           allCurrencyTypes: data,
//         })
//       );
//     }
//     if (data?.errors) {
//       // removeAuthToken();
//       yield put(fetchAllCurrencyFailure());
//     }
//   } catch (error) {
//     // removeAuthToken();
//     yield put(fetchAllCurrencyFailure());
//     notifyError(error);
//   }
// }
// function* userTransactionWorker(action) {
//   try {
//     const response = yield call(getuserTransaction, action.payload);

//     if (response) {
//       yield put(getUserTransactionSuccess(response));
//     } else {
//       yield put(getUserTransactionFailure());
//       openErrorToaster({ message: 'User transaction not found' });
//     }
//   } catch (error) {
//     yield put(getUserTransactionFailure());
//     openErrorToaster({ message: error?.message || 'User transaction not found' });
//   }
// }

// function* userCasinoTransactionWorker(action) {
//   try {
//     const response = yield call(getCasinoTransaction, action.payload);

//     if (response) {
//       yield put(getCasinoTransactionSuccess(response));
//     } else {
//       yield put(getCasinoTransactionFailure());
//       openErrorToaster({ message: 'User transaction not found' });
//     }
//   } catch (error) {
//     yield put(getCasinoTransactionFailure());
//     openErrorToaster({ message: error?.message || 'User transaction not found' });
//   }
// }

// function* validateAddressWorker(action) {
//   try {
//     const result = yield getValidateWidrawal(action.payload?.data);
//     if (result) {
//       yield put(validateAddressSuccess(result));
//       if (result === 'OK') {
//         action?.payload?.dispatch(
//           withdrawalRequestStart({
//             data: {
//               ...action?.payload?.data,
//               fiatAmount: action?.payload?.data?.withdrawalAmount,
//               currency: 'USD',
//             },
//             handleClose: action?.payload?.handleClose,
//           })
//         );
//         action?.payload?.dispatch(setOpenAuthPopup(false));
//       }
//     }
//   } catch (error) {
//     yield put(validateAddressFailure(error));
//     // action?.payload?.dispatch(setOpenAuthPopup(true));
//     openWarningToaster({ message: translateLanguage('AddressValidationFailed') });
//   }
// }

// function* withdrawalRequestWorker(action) {
//   try {
//     const result = yield getWithdrawRequest(action?.payload?.data);
//     yield put(withdrawalRequestSuccess(result));
//     openSuccessToaster({ message: translateLanguage('Withdrawrequestedsuccessfully') });
//     action?.payload?.handleClose();
//   } catch (error) {
//     yield put(withdrawalRequestFailure(error));
//     openErrorToaster({ message: error?.message ?? translateLanguage('Widhrawrequestfailed') });
//   }
// }

// function* convertAmountWorker(action) {
//   try {
//     const result = yield convertActualAmoutService(action?.payload);
//     yield put(convertActualAmountSuccess(result?.estimated_amount));
//   } catch (error) {
//     yield put(convertedActualAmountFailure(error));
//     openErrorToaster({ message: error?.message ?? translateLanguage('ConversionFailed') });
//   }
// }

// function* convertCryptoAmountWorker(action) {
//   try {
//     const result = yield convertCryptoAmoutService(action?.payload);
//     yield put(converCryptoAmountSuccess(result?.nowPay?.estimated_amount));
//   } catch (error) {
//     // yield put(convertedActualAmountFailure(error));
//     openErrorToaster({ message: error?.message ?? translateLanguage('ConversionFailed') });
//   }
// }

// function* depositTipWorker(action) {
//   try {
//     const res = yield getDepositTipService(action?.payload);
//     if (!res || res?.error) {
//       yield put(depositTipFailure());
//       openErrorToaster({ message: res?.error || 'Something went wrong' });
//       return;
//     }
//     yield put(depositTipSuccess(res));
//     openSuccessToaster({ message: res.message || 'Tip sent successfully' });
//   } catch (err) {
//     yield put(depositTipFailure());
//     openErrorToaster({ message: err?.message || 'Something went wrong' });
//   }
// }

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
    notifyError(error);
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
