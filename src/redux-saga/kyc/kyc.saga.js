import { put, takeLatest } from 'redux-saga/effects';

import {
  getKycDataStart,
  getKycDataSuccess,
  getKycDataFailure,
  updateKycDataStart,
  // updateKycDataSuccess,
  updateKycDataFailure,
  addKycIdStart,
  addKycIdSuccess,
  addKycIdFailure,
} from './kyc.redux';
import { getUserKycData, updateUserKycData, addKycId } from '../../network/services/kyc.service';

function* kycWatcher() {
  yield takeLatest(getKycDataStart.type, kycDataWorker);
  yield takeLatest(updateKycDataStart.type, updateKycDataWorker);
  yield takeLatest(addKycIdStart.type, addKycIdWorker);
}

function* kycDataWorker(action) {
  try {
    const data = yield getUserKycData(action.payload);
    if (data && data?.user) {
      const {
        firstName,
        lastName,
        dateOfBirth,
        gender,
        accountNo: accountNumber,
        kycAddresses: addresses,
        kycIdStatus,
        kycId,
      } = data.user;
      let payload = {
        firstName: firstName || '',
        gender: gender || '',
        lastName: lastName || '',
        dateOfBirth: dateOfBirth || '',
        accountNumber: accountNumber || '',
      };

      if (Array.isArray(addresses) && addresses.length > 0) {
        const { city, zipCode: postCode, address: residentialAddress, countryCode } = addresses[ 0 ];
        payload = {
          ...payload,
          residentialAddress: residentialAddress || '',
          postCode: postCode || '',
          city: city || '',
          country: countryCode || '',
        };
      }

      const levels = {};
      if (accountNumber) {
        levels.LEVEL1 = true;
      }
      if (kycId && kycId[ '2' ]) {
        levels.LEVEL2 = true;
        levels.LEVEL3 = true;
      }
      if (kycId && kycId[ '4' ]) {
        levels.LEVEL4 = true;
      }
      if (kycId && kycId[ '5' ]) {
        levels.LEVEL5 = true;
      }
      yield put(getKycDataSuccess({ userData: payload, kycIdStatus, kycId, levels }));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(getKycDataFailure());
    }
  } catch (error) {
    yield put(getKycDataFailure());
  }
}

function* updateKycDataWorker(action) {
  try {
    const {
      firstName,
      lastName,
      dateOfBirth,
      gender,
      residentialAddress: address,
      city,
      postCode: zipCode,
      accountNumber: accountNo,
      country: countryCode,
    } = action.payload;

    const reqBody = {
      firstName,
      lastName,
      dateOfBirth,
      gender,
      address,
      city,
      zipCode,
      accountNo,
      countryCode,
    };
    const data = yield updateUserKycData(reqBody);
    // if (data && data?.user) {
    //   // TODO: gender, address details not coming properly
    // const { firstName, lastName, dateOfBirth, accountNo: accountNumber, kycStage, kycIdStatus } = data.user;
    //   const payload = { firstName, lastName, dateOfBirth, accountNumber, kycStage, kycIdStatus };
    //   yield put(updateKycDataSuccess(payload))
    // }
    if (data) {
      yield put(addKycIdSuccess({ kycIdStatus: data?.user?.kycIdStatus, kycId: {} }));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(getKycDataFailure());
    }
  } catch (error) {
    yield put(updateKycDataFailure());
  }
}

function* addKycIdWorker(action) {
  try {
    const data = yield addKycId(action.payload);
    if (data && data?.result) {
      const kycIdStatus = data.result && data.result?.kycIdStatus;
      const kycId = data.result && data.result?.kycId;
      yield put(addKycIdSuccess({ kycIdStatus, kycId }));
    }

    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(addKycIdFailure());
    }
  } catch (error) {
    yield put(addKycIdFailure());
  }
}

export default kycWatcher;
