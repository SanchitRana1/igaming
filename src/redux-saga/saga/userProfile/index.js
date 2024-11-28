import { put, takeEvery } from "redux-saga/effects";

import { getDocumentInfoStart, getDocumentInfoSuccess, getDocumentInfoFailure, uploadDocumentFailure, uploadDocumentStart, updateUserProfileStart, updateUserProfileSuccess, updateUserProfileFailure, verifyEmailStart, verifyEmailSuccess, verifyEmailFailure, getCountryStart, getCountryFailure, getCountrySuccess, getAddressStart, getAdressSuccess, getAdressFailure, updateAddressStart, updateAddressSuccess, updateAddressFailure, getUserTransactionStart, getUserTransactionSuccess, getUserTransactionFailure, getDocumentLableStart, getDocumentLableSuccess, getDocumentLableFailure, getGamblimingLimitStart, getGamblingLimitSuccess, getGamblingLimitFailure, getUpdateLimitFailure, getUpdateLimitSuccess, getUpdateLimitStart, getUpdateSelfExecuionStart, getUpdateSelfExecutionSuccess, getUpdateSelfExecuionFailure, getUpdateSessionStart, getUpdateSessionSuccess, getUpdateSessionFailure, uploadDocumentSuccess } from "../../redux/userProfile/index";
import { openErrorToaster, openSuccessToaster } from '../../../helpers/toaster.helpers';
import UserProfileService from "../../services/userProfile/index";



function* userProfileWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getUserProfile(action.payload.params);
    if (data) {
      yield put(updateUserProfileSuccess(data));
      openSuccessToaster({ message: 'Profile updated' });
      if (action.payload.callBack && typeof action.payload.callBack === 'function') {
        action.payload.callBack();
      }
    }
    if (error) {
      yield put(updateUserProfileFailure());
      openErrorToaster({ message: error || 'profile update failed' });
    }
  } catch (error) {
    yield put(updateUserProfileFailure());
    openErrorToaster({ message: error || 'profile update failed' });
  }
}

function* verifyEmailWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getEmailVerify(action.payload);
    if (data) {
      yield put(verifyEmailSuccess(data));
      openSuccessToaster({ message: 'Email verified' });
    }
    if (error) {
      yield put(verifyEmailFailure());
      openErrorToaster({ message: error || 'Email not verified' });
    }
  } catch (error) {
    yield put(verifyEmailFailure());
    openErrorToaster({ message: error || 'Email not verified' });
  }
}

function* countryWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getCountries(action.payload);
    if (data) {
      yield put(getCountrySuccess(data));
    }
    if (error) {
      yield put(getCountryFailure());
      openErrorToaster({ message: error || 'Countries not available' });
    }
  } catch (error) {
    yield put(getCountryFailure());
    openErrorToaster({ message: error || 'Countries not available' });
  }
}

function* addressWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getAddress(action.payload);
    if (data) {
      yield put(getAdressSuccess(data));
    }
    if (error) {
      yield put(getAdressFailure());
      openErrorToaster({ message: error || 'Address not found' });
    }
  } catch (error) {
    yield put(getAdressFailure());
    openErrorToaster({ message: error || 'Address not found' });
  }
}

function* updateAddressWorker (action) {
  try {
    const { data, error } = yield UserProfileService.updateAddress(action.payload);
    if (data) {
      yield put(updateAddressSuccess(data));
      openSuccessToaster({ message: 'Address updated successfully' });
    }
    if (error) {
      yield put(updateAddressFailure());
      openErrorToaster({ message: error || 'Address not found' });
    }
  } catch (error) {
    yield put(updateAddressFailure());
    openErrorToaster({ message: error || 'Address not found' });
  }
}

function* userTransactionWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getuserTransaction(action.payload);
    if (data) {
      yield put(getUserTransactionSuccess(data));
    }
    if (error) {
      yield put(getUserTransactionFailure());
      openErrorToaster({ message: error || 'User transaction not found' });
    }
  } catch (error) {
    yield put(getUserTransactionFailure());
    openErrorToaster({ message: error || 'User transaction not found' });
  }
}

function* userDocumentWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getUserDocumentLable(action.payload);
    if (data) {
      yield put(getDocumentLableSuccess(data));
    }
    if (error) {
      yield put(getDocumentLableFailure());
      openErrorToaster({ message: error || 'Document lable not available' });
    }
  } catch (error) {
    yield put(getDocumentLableFailure());
    openErrorToaster({ message: error || 'Document lable not available' });
  }
}

function* userDocumentInfoWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getUserDocumentInfo(action.payload);
    if (data) {
      yield put(getDocumentInfoSuccess(data));
    }
    if (error) {
      yield put(getDocumentInfoFailure());
      openErrorToaster({ message: error || 'Document not available' });
    }
  } catch (error) {
    yield put(getDocumentInfoFailure());
    openErrorToaster({ message: error || 'Document not available' });
  }
}

function* uploadDocumentWorker (action) {
  try {
    const { data, error } = yield UserProfileService.uploadDocuments(action.payload?.data);
    if (data) {
      openSuccessToaster({ message: 'Document  uploaded successfully' });
      yield put(getDocumentInfoStart());
      yield put(uploadDocumentSuccess(data));
    }
    if (error) {
      yield put(uploadDocumentFailure());
      openErrorToaster({ message: error || 'Document not uploaded' });
    }
  } catch (error) {
    yield put(uploadDocumentFailure());
    openErrorToaster({ message: error || 'Document not uploaded' });
  }
}

function* gamblingLimitWorker (action) {
  try {
    const { data, error } = yield UserProfileService.getGamblingLimit(action.payload);
    if (data) {
      yield put(getGamblingLimitSuccess(data));
    }
    if (error) {
      yield put(getGamblingLimitFailure());
      openErrorToaster({ message: error || 'Gambling limits not available' });
    }
  } catch (error) {
    yield put(getGamblingLimitFailure());
    openErrorToaster({ message: error || 'Gambling limits not available' });
  }
}

function* updateLimitWorker (action) {
  try {
    const { data, error } = yield UserProfileService.updateGamblingLimit(action.payload);
    if (data) {
      if (data?.message) {
        openErrorToaster({ message: data?.message });
      } else {
        openSuccessToaster({ message: 'Limit updated' });
      }
      yield put(getUpdateLimitSuccess(data));
    }
    if (error) {
      yield put(getUpdateLimitFailure());
      openErrorToaster({ message: error });
    }
  } catch (error) {
    yield put(getUpdateLimitFailure());
    openErrorToaster({ message: error });
  }
}

function* updateSelfExecutionWorker (action) {
  try {
    const { data, error } = yield UserProfileService.updateSelfExecution(action.payload?.data);
    if (data) {
      if (data?.message) {
        openErrorToaster({ message: data?.message });
      } else {
        openSuccessToaster({ message: 'Self execution succeeded' });

      }
      yield put(getUpdateSelfExecutionSuccess(data));


    }
    if (error) {
      yield put(getUpdateSelfExecuionFailure());
      openErrorToaster({ message: error });
    }
  } catch (error) {
    yield put(getUpdateSelfExecuionFailure());
    openErrorToaster({ message: error });
  }
}

function* updateSessionWorker (action) {
  try {
    const { data, error } = yield UserProfileService.updateSession(action.payload?.data);
    if (data) {

      if (data?.message) {
        openErrorToaster({ message: data?.message });
      } else {
        openSuccessToaster({ message: 'session succeeded' });

      }
      yield put(getUpdateSessionSuccess(data));

    }
    if (error) {
      yield put(getUpdateSessionFailure());
      openErrorToaster({ message: error });
    }
  } catch (error) {
    yield put(getUpdateSessionFailure());
    openErrorToaster({ message: error });
  }
}



function* userProfileWatcher () {
  yield takeEvery(updateUserProfileStart.type, userProfileWorker);
  yield takeEvery(verifyEmailStart.type, verifyEmailWorker)
  yield takeEvery(getCountryStart.type, countryWorker)
  yield takeEvery(getAddressStart.type, addressWorker)
  yield takeEvery(updateAddressStart.type, updateAddressWorker)
  yield takeEvery(getUserTransactionStart.type, userTransactionWorker)
  yield takeEvery(getDocumentLableStart.type, userDocumentWorker)
  yield takeEvery(getDocumentInfoStart.type, userDocumentInfoWorker)
  yield takeEvery(uploadDocumentStart.type, uploadDocumentWorker)
  yield takeEvery(getGamblimingLimitStart.type, gamblingLimitWorker)
  yield takeEvery(getUpdateLimitStart.type, updateLimitWorker)
  yield takeEvery(getUpdateSelfExecuionStart.type, updateSelfExecutionWorker)
  yield takeEvery(getUpdateSessionStart.type, updateSessionWorker)
}



export default userProfileWatcher;
