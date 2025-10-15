/* eslint-disable computed-property-spacing */
import { put, takeEvery } from 'redux-saga/effects';
import {
  claimEarningsFailure,
  claimEarningsStart,
  claimEarningsSuccess,
  createNewCodeFailure,
  createNewCodeStart,
  createNewCodeSuccess,
  fetchCreatedCodesFailure,
  fetchCreatedCodesStart,
  fetchCreatedCodesSuccess,
  fetchRefferedUsersFailure,
  fetchRefferedUsersStart,
  fetchRefferedUsersSuccess,
  getUserRefferalReportFailure,
  getUserRefferalReportStart,
  getUserRefferalReportSuccess,
  createCampaignStart,
  createCampaignSuccess,
  createCampaignFailure,
  fetchCampaignsStart,
  fetchCampaignsSuccess,
  fetchCampaignsFailure,
  fetchReferredUsersStart,
  fetchReferredUsersSuccess,
  fetchReferredUsersFailure,
  fetchAffiliateDetailsStart,
  fetchAffiliateDetailsSuccess,
  fetchAffiliateDetailsFailure,
  fetchEarningsStart,
  fetchEarningsSuccess,
  fetchEarningsFailure,
  fetchCryptoAmountStart,
  fetchCryptoAmountSuccess,
  fetchCryptoAmountFailure,
  claimAffiliateEarningsStart,
  claimAffiliateEarningsSuccess,
  claimAffiliateEarningsFailure,
} from './affiliate.redux';
import {
  claimEarningsService,
  createCodeService,
  fetchRefferedUsersListService,
  fetchUserCodesService,
  getUserRefferalReportService,
  createCampaignService,
  getCampaignsService,
  getReferredUsersService,
  getAffiliateDetailsService,
  getEarningsService,
  getCryptoAmountService,
  claimAffiliateEarningsService,
} from '../../network/services/affiliate.service';
import notify from '../../helpers/notify.helpers';
import convertUtcToLocal from '../../helpers/convertUtcToLocalTime';

function* affiliateWatcher() {
  yield takeEvery(fetchCreatedCodesStart.type, getUserCodesWorker);
  yield takeEvery(fetchRefferedUsersStart.type, getRefferedUsersWorker);
  yield takeEvery(createNewCodeStart, createCodeWorker);
  yield takeEvery(getUserRefferalReportStart, getUserRefferalReportWorker);
  yield takeEvery(claimEarningsStart, claimEarningWorker);
  yield takeEvery(createCampaignStart, createCampaignWorker);
  yield takeEvery(fetchCampaignsStart.type, fetchCampaignsWorker);
  yield takeEvery(fetchReferredUsersStart.type, getReferredUsersWorker);
  yield takeEvery(fetchAffiliateDetailsStart.type, fetchAffiliateDetailsWorker);
  yield takeEvery(fetchEarningsStart.type, fetchEarningsWorker);
  yield takeEvery(fetchCryptoAmountStart.type, fetchCryptoAmountWorker);
  yield takeEvery(claimAffiliateEarningsStart.type, claimAffiliateEarningsWorker);
}

function* claimEarningWorker(action) {
  try {
    const resp = yield claimEarningsService(action.payload);
    if (resp) {
      yield put(claimEarningsSuccess());
      notify('SUCCESS', 'Your bonus amount is credited to the selected wallet');
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || 'Error while claiming!');
    yield put(claimEarningsFailure());
  }
}

function* createCodeWorker(action) {
  try {
    const resp = yield createCodeService(action.payload);
    if (resp) {
      yield put(createNewCodeSuccess());
      notify('SUCCESS', 'New Code Successfully Created');
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || 'Error while creating code!');
    yield put(createNewCodeFailure());
  }
}

function* getUserCodesWorker(action) {
  try {
    const data = yield fetchUserCodesService(action?.payload);
    if (data) {
      yield put(fetchCreatedCodesSuccess(data?.affiliateCodes));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(fetchCreatedCodesFailure());
    }
  } catch (error) {
    yield put(fetchCreatedCodesFailure());
  }
}

function* getRefferedUsersWorker(action) {
  try {
    const data = yield fetchRefferedUsersListService(action?.payload);
    if (data) {
      yield put(fetchRefferedUsersSuccess(data));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(fetchRefferedUsersFailure());
    }
  } catch (error) {
    yield put(fetchRefferedUsersFailure());
  }
}

function* getUserRefferalReportWorker(action) {
  try {
    const data = yield getUserRefferalReportService(action?.payload);
    if (data) {
      yield put(getUserRefferalReportSuccess(data?.reportDetails));
    }
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      yield put(getUserRefferalReportFailure());
    }
  } catch (error) {
    yield put(getUserRefferalReportFailure());
  }
}

function* createCampaignWorker(action) {
  try {
    const resp = yield createCampaignService(action.payload);
    if (resp) {
      yield put(createCampaignSuccess());
      notify('SUCCESS', 'Campaign created successfully');
      yield put(fetchCampaignsStart());
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || 'Error while creating campaign!');
    yield put(createCampaignFailure());
  }
}

function* fetchCampaignsWorker() {
  try {
    const response = yield getCampaignsService();
    if (response) {
      const campaignsData = response?.rows || [];
      const commissionRate = response?.commissionRate || 0;
      yield put(fetchCampaignsSuccess({ campaigns: campaignsData, commissionRate }));
    } else {
      yield put(fetchCampaignsSuccess({ campaigns: [], commissionRate: 0 }));
    }
    if (response && Array.isArray(response.errors) && response.errors.length > 0) {
      yield put(fetchCampaignsFailure());
    }
  } catch (error) {
    yield put(fetchCampaignsFailure());
  }
}

function* getReferredUsersWorker(action) {
  try {
    const response = yield getReferredUsersService(action?.payload);
    if (response) {
      const referredUsersData = response?.data?.rows || response?.rows || [];
      // Format the created_at date to DD-MM-YYYY format
      const formattedData = referredUsersData.map((user) => ({
        ...user,
        created_at: user.created_at ? convertUtcToLocal(user.created_at, 'DD-MM-YYYY') : user.created_at,
      }));
      yield put(fetchReferredUsersSuccess(formattedData));
    } else {
      yield put(fetchReferredUsersSuccess([]));
    }
    if (response && Array.isArray(response.errors) && response.errors.length > 0) {
      yield put(fetchReferredUsersFailure());
    }
  } catch (error) {
    yield put(fetchReferredUsersFailure());
  }
}

function* fetchAffiliateDetailsWorker() {
  try {
    const response = yield getAffiliateDetailsService();
    if (response) {
      yield put(fetchAffiliateDetailsSuccess(response));
    } else {
      yield put(fetchAffiliateDetailsSuccess(null));
    }
    if (response && Array.isArray(response.errors) && response.errors.length > 0) {
      yield put(fetchAffiliateDetailsFailure());
    }
  } catch (error) {
    yield put(fetchAffiliateDetailsFailure());
  }
}

function* fetchEarningsWorker() {
  try {
    const response = yield getEarningsService();
    if (response) {
      yield put(fetchEarningsSuccess(response));
    } else {
      yield put(fetchEarningsSuccess(null));
    }
    if (response && Array.isArray(response.errors) && response.errors.length > 0) {
      yield put(fetchEarningsFailure());
    }
  } catch (error) {
    yield put(fetchEarningsFailure());
  }
}

function* fetchCryptoAmountWorker(action) {
  try {
    const response = yield getCryptoAmountService(action.payload);
    if (response) {
      yield put(fetchCryptoAmountSuccess(response));
    } else {
      yield put(fetchCryptoAmountSuccess(null));
    }
    if (response && Array.isArray(response.errors) && response.errors.length > 0) {
      yield put(fetchCryptoAmountFailure());
    }
  } catch (error) {
    yield put(fetchCryptoAmountFailure());
  }
}

function* claimAffiliateEarningsWorker(action) {
  try {
    const response = yield claimAffiliateEarningsService(action.payload);
    if (response) {
      yield put(claimAffiliateEarningsSuccess());
      notify('SUCCESS', 'Earnings claimed successfully');
      // Refresh earnings after claiming
      yield put(fetchEarningsStart());
    } else {
      yield put(claimAffiliateEarningsSuccess());
    }
    if (response && Array.isArray(response.errors) && response.errors.length > 0) {
      yield put(claimAffiliateEarningsFailure());
    }
  } catch (error) {
    notify('ERROR', error[0]?.description || 'Error while claiming earnings!');
    yield put(claimAffiliateEarningsFailure());
  }
}

export default affiliateWatcher;
