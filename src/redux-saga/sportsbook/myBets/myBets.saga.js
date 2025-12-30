import { put, select, takeEvery, takeLatest } from 'redux-saga/effects';
import { BET_FILTER, MY_BETS_TRANSACTION_LIMIT } from '@utils/constants';
import {
  getMyBetsStart,
  getMyBetsSuccess,
  getMyBetsFailure,
  cashoutStart,
  cashoutSuccess,
  cashoutFailure,
  getCashoutStart,
  getCashoutSuccess,
  getCashoutFailure,
} from './myBets.redux';
import {
  cashoutService,
  getCashoutAmountService,
  getMyBetsService,
} from '../../../network/services/sportsbook.service';
import { notifyError } from '../../../helpers/helper';
import { openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

function* mybetsWatcher() {
  yield takeEvery([getMyBetsStart.type, getCashoutStart.type], myBetsWorker);
  yield takeLatest(cashoutStart.type, cashoutWorker);
}

function* cashoutWorker(action) {
  try {
    const data = yield cashoutService(action.payload);
    if (data) {
      yield put(cashoutSuccess());
      openSuccessToaster('SBhome.CASHOUT_SUCCESS');
      if (window?.location?.href?.includes('/sportsbook/myBets')) {
        yield put(getMyBetsStart({ page: 1, limit: MY_BETS_TRANSACTION_LIMIT, settlementStatus: BET_FILTER.IN_GAME }));
      }
      openSuccessToaster({ message: data?.msg || 'Cashout Successfully' });
      const isBetslipSidebarOpen = yield select((state) => state.UI.isBetslipSidebarOpen);
      if (isBetslipSidebarOpen) {
        yield put(
          getMyBetsStart({
            page: 1,
            limit: MY_BETS_TRANSACTION_LIMIT,
            settlementStatus: BET_FILTER.IN_GAME,
            openBets: true,
            initialLoading: true,
          })
        );
      }
    }
    if (!data) {
      yield put(cashoutFailure());
    }
  } catch (error) {
    notifyError(error);
    yield put(cashoutFailure());
  }
}

function* myBetsWorker(action) {
  try {
    switch (action.type) {
      case getMyBetsStart.type: {
        const { betFilter } = yield select((state) => state.sportsbook.myBets);
        // const dates = formatDateFilter(dateFilter);
        const { settlementStatus } = action.payload;
        const payload = {
          ...action.payload,
          settlementStatus: settlementStatus ?? (!action.payload?.openBets ? betFilter : BET_FILTER.IN_GAME),
          // ...dates,
        };
        delete payload.openBets;
        delete payload.dateFilter;
        delete payload.loadMoreBets;
        delete payload.initialLoading;
        const data = yield getMyBetsService(payload);
        if (data) {
          yield put(
            getMyBetsSuccess({
              transactions: data?.rows || [],
              page: action.payload?.page,
              count: data?.count || 0,
              totalPage: data?.totalPage,
              openBets: !!action.payload?.openBets,
            })
          );
        }
        if (!data) {
          yield put(getMyBetsFailure());
        }
        break;
      }
      case getCashoutStart.type: {
        const data = yield getCashoutAmountService(action.payload);
        if (data) {
          yield put(getCashoutSuccess({ cashoutData: { ...data, betslipId: action.payload?.betslipId } }));
        }
        if (!data) {
          yield put(getCashoutFailure());
        }
        break;
      }
      default: {
        break;
      }
    }
  } catch (error) {
    switch (action.type) {
      case getMyBetsStart.type: {
        yield put(getMyBetsFailure());
        break;
      }
      case getCashoutStart.type: {
        yield put(getCashoutFailure());
        break;
      }
      default: {
        break;
      }
    }
    notifyError(error);
  }
}

export default mybetsWatcher;
