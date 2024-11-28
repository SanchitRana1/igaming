import { call, put, takeEvery } from "redux-saga/effects";

import {
  getCountriesFailure,
  getCountriesStart,
  getCountriesSuccess,
  getLeaguesFailure,
  getLeaguesStart,
  getLeaguesSuccess,
  getPopularCountriesStart,
  getPopularCountriesSuccess,
  getPopularCountriesFailure,
  // getSportBookBannersStart,
  // getSportBookBannersSuccess,
  // getSportBookBannersFailure,
  getSportsFailure,
  getSportsStart,
  getSportsSuccess,
  getTopLeaguesFailure,
  getTopLeaguesStart,
  getTopLeaguesSuccess,
  getTopSportStart,
  getTopSportSuccess,
  getTopSportFailure
} from "../../redux/filters";
import SportsService from "../../services/filters/index";
import { showErrorMessage } from "../../redux/toast/index";

// function* LobbyBannersWorker(action) {
//   try {
//     const { data, error } = yield SportsService.getBannersData(action.payload);
//     if(data) {
//       yield put(getSportBookBannersSuccess(data));
//     }
//     if (error) {
//       yield put(showErrorMessage({ msg: error.message }));
//       yield put(getSportBookBannersFailure());
//     }
//   } catch (error) {
//     yield put(showErrorMessage({ msg: error.message }));
//     yield put(getSportBookBannersFailure());
//   }
// }
function* filters() {
  yield takeEvery(
    [getSportsStart.type, getCountriesStart.type],
    sportBookWorker
  );
  yield takeEvery(getTopLeaguesStart.type, topLeaguesWorker);
  yield takeEvery(getLeaguesStart.type, leaguesWorker);
  yield takeEvery(getPopularCountriesStart.type, popularCountryWorker);
  yield takeEvery(getTopSportStart.type, getTopSportsWorker)
}

function* sportBookWorker(action) {
  try {
    switch (action.type) {
      case getSportsStart.type: {
        const { data, error } = yield SportsService.getSports(action?.payload);
        if (data) {
          yield put(
            getSportsSuccess(
              data?.map((sport) => ({
                ...sport
              })) || []
            )
          );
        }
        if (error) {
          yield put(showErrorMessage({ msg: error }));
          yield put(getSportsFailure());
        }
        break;
      }
      case getCountriesStart.type: {
        const { data, error } = yield SportsService.getCountries(
          action.payload
        );
        if (data) {
          yield put(
            getCountriesSuccess({
              data,
              isTop: action?.payload?.isTop
            })
          );
        }
        if (error) {
          yield put(showErrorMessage({ msg: error }));
          yield put(getCountriesFailure());
        }
        break;
      }
      default: {
        break;
      }
    }
  } catch (error) {
    console.log(error);
    switch (action.type) {
      case getSportsStart.type: {
        yield put(getSportsFailure());
        break;
      }
      case getCountriesStart.type: {
        yield put(getCountriesFailure());
        break;
      }
      default: {
        break;
      }
    }
    yield put(showErrorMessage({ msg: error }));
  }
}

function* getTopSportsWorker(action) {
  try{
    const response = yield call(SportsService.getTopSport, action?.payload)
    const {data, error} = response;
    if(data) {
      yield put(getTopSportSuccess(data))
    }
    if(error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getTopSportFailure())
    }
  }
  catch(err) {
    yield put(showErrorMessage({ msg: err }));
      yield put(getTopSportFailure())
  }
}

function* topLeaguesWorker(action) {
  let fetchData = {};
  try {
    if (action?.payload?.isCustom) {
      fetchData = yield call(SportsService.getLeagues, action);
    } else {
      fetchData = yield call(SportsService.getTopLeagues, action);
    }
    const { data, error } = fetchData;
    if (data) {
      yield put(getTopLeaguesSuccess(data));
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getTopLeaguesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getTopLeaguesFailure());
  }
}

function* leaguesWorker(action) {
  try {
    const { data, error } = yield call(SportsService.getLeagues, action);

    if (data) {
      yield put(
        getLeaguesSuccess({
          data,
          isCountry: action.payload.isCountry,
          leagueId: action.payload?.leagueId
        })
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getLeaguesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getLeaguesFailure());
  }
}

function* popularCountryWorker(action) {
  try {
    const { data, error } = yield call(SportsService.getPopularCountry, action);
    if (data) {
      yield put(getPopularCountriesSuccess(data));
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getPopularCountriesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getPopularCountriesFailure());
  }
}

export default filters;
