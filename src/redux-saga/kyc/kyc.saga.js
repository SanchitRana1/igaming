import { put, takeLatest } from 'redux-saga/effects';

import {
  getKycDataStart,
  getKycDataSuccess,
  getKycDataFailure,
  // updateKycDataStart,
  // updateKycDataSuccess,
  // updateKycDataFailure,
  // addKycIdStart,
  // addKycIdSuccess,
  // addKycIdFailure,
  getKycURLStart,
  getKycURLSuccess,
  getKycURLFailure,
} from './kyc.redux';
import { getUserKycData, getVerifyURL } from '../../network/services/kyc.service';
import { openWarningToaster } from '../../network/interceptors/handlers/toaster.helpers';
import { translateLanguage } from '../../translation';

function* kycWatcher() {
  yield takeLatest(getKycDataStart.type, kycDataWorker);
  yield takeLatest(getKycURLStart.type, kycVerifyWorker);
  // yield takeLatest(updateKycDataStart.type, updateKycDataWorker);
  // yield takeLatest(addKycIdStart.type, addKycIdWorker);
}

function* kycDataWorker(action) {
  try {
    const data = yield getUserKycData(action.payload);
    yield put(getKycDataSuccess(data));
  } catch (error) {
    yield put(getKycDataFailure());
  }
}

// function* updateKycDataWorker(action) {
//   try {
//     const {
//       firstName,
//       lastName,
//       dateOfBirth,
//       gender,
//       residentialAddress: address,
//       city,
//       postCode: zipCode,
//       accountNumber: accountNo,
//       country: countryCode,
//     } = action.payload;

//     const reqBody = {
//       firstName,
//       lastName,
//       dateOfBirth,
//       gender,
//       address,
//       city,
//       zipCode,
//       accountNo,
//       countryCode,
//     };
//     const data = yield updateUserKycData(reqBody);
//     // if (data && data?.user) {
//     //   // TODO: gender, address details not coming properly
//     // const { firstName, lastName, dateOfBirth, accountNo: accountNumber, kycStage, kycIdStatus } = data.user;
//     //   const payload = { firstName, lastName, dateOfBirth, accountNumber, kycStage, kycIdStatus };
//     //   yield put(updateKycDataSuccess(payload))
//     // }
//     if (data) {
//       yield put(addKycIdSuccess({ kycIdStatus: data?.user?.kycIdStatus, kycId: {} }));
//     }
//     if (Array.isArray(data.errors) && data.errors.length > 0) {
//       yield put(getKycDataFailure());
//     }
//   } catch (error) {
//     yield put(updateKycDataFailure());
//   }
// }

// function* addKycIdWorker(action) {
//   try {
//     const data = yield addKycId(action.payload);
//     if (data && data?.result) {
//       const kycIdStatus = data.result && data.result?.kycIdStatus;
//       const kycId = data.result && data.result?.kycId;
//       yield put(addKycIdSuccess({ kycIdStatus, kycId }));
//     }

//     if (Array.isArray(data.errors) && data.errors.length > 0) {
//       yield put(addKycIdFailure());
//     }
//   } catch (error) {
//     yield put(addKycIdFailure());
//   }
// }

const onEventFire = (msg, d) => {
  if (msg === 'CANCELED' || msg === 'FINISHED') {
    d(getKycDataStart());
  }
};

function* kycVerifyWorker(action) {
  try {
    const data = yield getVerifyURL(action.payload);
    if (data) {
      yield put(getKycURLSuccess(data?.verification || null));
      if (data?.verification?.url) {
        window.veriffSDK.createVeriffFrame({
          url: data?.verification?.url,
          onEvent: (msg) => onEventFire(msg, action?.payload?.dispatch),
        });
      }
    }
  } catch (error) {
    openWarningToaster({ message: error?.message ?? translateLanguage('somethingWentWrong') });
    yield put(getKycURLFailure());
  }
}

export default kycWatcher;
