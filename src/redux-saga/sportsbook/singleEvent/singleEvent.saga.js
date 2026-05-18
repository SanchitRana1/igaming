import { put, takeLatest } from 'redux-saga/effects';

import {
  getSingleEventStart,
  getSingleEventSuccess,
  getSingleEventFailure,
  getSingleEventMarketStart,
  getSingleEventMarketSuccess,
  getSingleEventMarketFailure,
  selectMarketCategory,
  loadMoreMarketsStart,
  getCbOddsStart,
  getCbOddsSuccess,
  getCbOddsFailure,
} from './singleEvent.redux';
import {
  getCbOddsService,
  getEventMarketService,
  singleEventService,
} from '../../../network/services/sportsbook.service';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';
// import { compareInString } from '../../../helpers/helper';
import { marketTransformer } from '../../../helpers/sportsbook-redux-saga-helper';

function* singleEventWatcher() {
  yield takeLatest(getSingleEventStart.type, singleEventWorker);
  yield takeLatest(getSingleEventMarketStart.type, singleEventMarketWorker);
  yield takeLatest(loadMoreMarketsStart.type, singleEventMarketWorker);
  yield takeLatest(getCbOddsStart.type, cbOddsWorker);
}

function* singleEventWorker(action) {
  try {
    const data = yield singleEventService(action.payload);
    yield put(getSingleEventSuccess({ match: data?.matchesData || null, marketCategory: data?.marketCategory || [] }));
    if (data?.matchesData && data?.marketCategory.length) {
      const category = data?.marketCategory[0];
      yield put(selectMarketCategory({ categoryId: category?.marketCategoryId || 0 }));
      // yield put(
      //   getSingleEventMarketStart({
      //     // matchId: data?.matchesData?.matchId,
      //     // sportId: data?.matchesData?.sportId,
      //     // tournamentId: data?.matchesData?.tournamentId,
      //     // isLive: compareInString(data?.matchesData?.betStatus, '1') && data?.matchesData?.isLive,
      //     ...action.payload,
      //     categoryId: category?.marketCategoryId || null,
      //   })
      // );
    }
  } catch (error) {
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getSingleEventFailure());
  }
}

function* singleEventMarketWorker(action) {
  try {
    // const { matchId, sportId, tournamentId, isLive, categoryId } = action.payload;
    // const { matchId, isLive, categoryId } = action.payload;
    const data = yield getEventMarketService({
      ...action.payload,
      // ...(categoryId ? { marketCategoryId: categoryId } : {}),
    });
    const isMatch = data?.matchesData?.isMatch !== false;
    const { markets, marketIds } = marketTransformer(
      data?.matchesData?.matchMarkets || [],
      action.payload.page || 1,
      isMatch
    );
    yield put(getSingleEventMarketSuccess({ markets, marketIds, teams: data?.matchesData?.teams }));

    // if (data) {
    // const matchRoomId = [
    //   `${ isLive ? liveMatchSingleEvent : preMatchSingleEvent }/${ sportId }${ tournamentId }${ matchId }`,
    // ];
    // yield put(startSingleEventPolling({ eventNames: matchRoomId }));
    // }
  } catch (error) {
    // console.log(error, 'error');
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getSingleEventMarketFailure());
  }
}

function* cbOddsWorker(action) {
  try {
    const resp = yield getCbOddsService(action.payload);
    yield put(getCbOddsSuccess(resp?.data || resp || null));
  } catch (error) {
    openErrorToaster({ message: error?.errorMsg || error?.message || 'Unable to fetch custom bet odds.' });
    yield put(getCbOddsFailure());
  }
}

export default singleEventWatcher;
