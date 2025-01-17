import { put, takeEvery } from 'redux-saga/effects';

import i18next from 'i18next';

import notify from '../../helpers/notify.helpers';
import {
  tncAcceptanceFailure,
  tncAcceptanceStart,
  tncAcceptanceSuccess,
  bonusVerificationFailure,
  bonusVerificationStart,
  bonusVerificationSuccess,
  // eslint-disable-next-line no-unused-vars
  toggleConfirmationModal,
  setBonusApplicationNote,
} from './depositBonus.redux';
import { tncAcceptanceService, verifyBonusCodeService } from '../../network/services/depositBonus.service';

function* depositBonusWatcher() {
  yield takeEvery(bonusVerificationStart, bonusVerificationWorker);
  yield takeEvery(tncAcceptanceStart, tncAcceptanceWorker);
}

function* bonusVerificationWorker(action) {
  try {
    const data = yield verifyBonusCodeService(action.payload);
    yield put(bonusVerificationSuccess({ result: data, request: action?.payload }));

    if (data) {
      switch (data?.success) {
        case false: {
          notify('ERROR', data?.messages);
          break;
        }
        case true: {
          if (data?.status === 'ACTIVE' || data?.status === 'CLAIMING' || data?.status === 'IN-PROCESS') {
            yield put(toggleConfirmationModal(true));
          } else {
            yield put(setBonusApplicationNote(data));
            notify('SUCCESS', data?.messages);
          }
          break;
        }
        default: {
          notify('ERROR', data?.messages || 'Failed to verify the code.');
        }
      }
    }
  } catch (error) {
    notify('ERROR', i18next.t('COMMON.ERROR'));
    yield put(bonusVerificationFailure());
  }
}

function* tncAcceptanceWorker(action) {
  try {
    const data = yield tncAcceptanceService(action.payload);
    if (data) {
      if (data?.status) {
        yield put(setBonusApplicationNote(data));
      }
      notify('SUCCESS', data?.messages);
      yield put(toggleConfirmationModal(false));
      yield put(tncAcceptanceSuccess());
    }
  } catch (error) {
    notify('ERROR', i18next.t('COMMON.ERROR'));
    yield put(tncAcceptanceFailure());
  }
}

export default depositBonusWatcher;
