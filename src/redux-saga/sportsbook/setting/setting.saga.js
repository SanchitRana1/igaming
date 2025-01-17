import { put, takeEvery } from 'redux-saga/effects';

import { getSettingsValuesService } from '../../../network/services/sportsbook.service';
import { getSettingtart, getSettingSuccess, getSettingFailure } from './setting.redux';

function* settingWatcher() {
  yield takeEvery(getSettingtart.type, settingWorker);
}

function* settingWorker(action) {
  try {
    const data = yield getSettingsValuesService(action.payload);
    if (data) {
      yield put(getSettingSuccess({ settings: data?.limits?.value }));
    }
    if (!data) {
      yield put(getSettingFailure());
    }
  } catch (error) {
    yield put(getSettingFailure());
  }
}

export default settingWatcher;
