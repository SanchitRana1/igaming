import {
  put,
  takeLatest,
} from "redux-saga/effects";
import { openErrorToaster, openSuccessToaster } from "helpers/toaster.helpers";
import { showErrorMessage } from "../../redux/toast/index";
import {
  getCasinoProvidersFailure, getCasinoProvidersStart, getCasinoProvidersSuccess,
  getCasinoCategoriesFailure, getCasinoCategoriesStart, getCasinoCategoriesSuccess,
  getCasinoSubcategoriesFailure, getCasinoSubcategoriesStart, getCasinoSubcategoriesSuccess,
  getCasinoGamesFailure, getCasinoGamesStart, getCasinoGamesSuccess,
  getCasinoCategoryGamesFailure, getCasinoCategoryGamesStart, getCasinoCategoryGamesSuccess,
  getCasinoFavoritesFailure, getCasinoFavoritesStart, getCasinoFavoritesSuccess,
  addToFavGamesStart,
  addToFavGamesSuccess,
  addToFavGamesFailure,
  getCasinoTransactionStart,
  getCasinoTransactionSuccess,
  getCasinoTransactionFailure,
  getRecentGameStart,
  getRecentGameFailure,
  getRecentGameSuccess,
  getCasinoAllGamesStart,
  getCasinoAllGamesSuccess,
  getCasinoAllGamesFailure,
} from "../../redux/casino/index";
import CasinoService from "../../services/casino/index";

function* getCasinoProvidersWorker (action) {
  try {
    const { data, error } = yield CasinoService.getProviders(
      action.payload
    );
    if (data) {
      yield put(
        getCasinoProvidersSuccess(data?.provider)
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoProvidersFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoProvidersFailure());
  }
}

function* getCasinoCategoriesWorker (action) {
  try {
    const { data, error } = yield CasinoService.getCategories(
      action.payload
    );
    if (data) {
      yield put(
        getCasinoCategoriesSuccess(data?.casinoCategories)
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoCategoriesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoCategoriesFailure());
  }
}

function* getCasinoSubcategoriesWorker (action) {
  try {
    const { data, error } = yield CasinoService.getSubcategories(
      action.payload
    );
    if (data) {
      yield put(
        getCasinoSubcategoriesSuccess(data?.provider)
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoSubcategoriesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoSubcategoriesFailure());
  }
}

function* getCasinoGamesWorker (action) {
  try {
    const { data, error } = yield CasinoService.getGames(
      action.payload
    );
    if (data) {
      yield put(
        getCasinoGamesSuccess({ data: data?.categoryGames, isLoadMoreClicked: action.payload.pageNo > 1 })
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoGamesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoGamesFailure());
  }
}

function* getCasinoAllGamesWorker (action) {
  try {
    const { data, error } = yield CasinoService.getAllGames(
      action.payload
    );
    if (data) {
      yield put(
        getCasinoAllGamesSuccess({ data: data?.categoryGames, isLoadMoreClicked: action.payload.pageNo > 1 })
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoAllGamesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoAllGamesFailure());
  }
}

function* getCasinoCategoryGamesWorker (action) {
  try {
    const { data, error } = yield CasinoService.getCategoryGames(
      action.payload
    );
    if (data) {
      yield put(
        getCasinoCategoryGamesSuccess(data?.provider)
      );
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoCategoryGamesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoCategoryGamesFailure());
  }
}

function* getCasinoFavoritesWorker (action) {
  try {
    const { data, error } = yield CasinoService.getFavorites(
      action.payload
    );
    if (data) {
      if (action.payload.casinoFavouriteLoadMore) {
        yield put(
          getCasinoFavoritesSuccess({ ...data?.favoriteGames, casinoFavouriteLoadMore: true })
        )
      } else {
        yield put(
          getCasinoFavoritesSuccess(data?.favoriteGames)
        )
      }
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoFavoritesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoFavoritesFailure());
  }
}

function* addToFavGamesWorker (action) {
  try {
    const { data, error } = yield CasinoService.addToFav(action.payload)
    if (data) {
      if (action.payload.isFavouritePage) {
        yield put(
          addToFavGamesSuccess({ ...data, isFavouritePage: true})
        );
      } else if(action.payload.recentGame){
        yield put(
          addToFavGamesSuccess({ ...data , recentGame:true})
        );

      }else {
        yield put(
          addToFavGamesSuccess(data)
        );
      }

      if (data?.favStatus) {
        openSuccessToaster({ message: 'Added to favorites successfully' })
      }
      else {
        openSuccessToaster({ message: 'Removed from favorites successfully' })
      }
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      openErrorToaster({ message: 'Not added to favorites' });
      yield put(addToFavGamesFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(addToFavGamesFailure());
    openErrorToaster({ message: 'Not added to favorites' });
  }
}




function* getCasinoTransactionWorker (action) {
  try {
    const { data, error } = yield CasinoService.getCasinoTransaction(
      action.payload
    );

    if (data) {
      yield put(getCasinoTransactionSuccess(data))

    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      yield put(getCasinoTransactionFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getCasinoTransactionFailure());
  }
}


function* recentGamesWorker (action) {
  try {
    const { data, error } = yield CasinoService.getRecentGames(
      action.payload
    );
    if (data) {
      if (action.payload?.recentGameLoadMore) {
        yield put(
          getRecentGameSuccess({ ...data, recentGameLoadMore: true })
        );
      }
      else {
        yield put(
          getRecentGameSuccess(data)
        );
      }
    }
    if (error) {
      yield put(showErrorMessage({ msg: error }));
      // openErrorToaster({ message: 'No Recent games available' });
      yield put(getRecentGameFailure());
    }
  } catch (error) {
    yield put(showErrorMessage({ msg: error }));
    yield put(getRecentGameFailure());
    // openErrorToaster({ message: 'No Recent games available' });
  }
}

function* casinoWatcher () {
  yield takeLatest(getCasinoProvidersStart.type, getCasinoProvidersWorker);
  yield takeLatest(getCasinoCategoriesStart.type, getCasinoCategoriesWorker);
  yield takeLatest(getCasinoGamesStart.type, getCasinoGamesWorker);
  yield takeLatest(getCasinoAllGamesStart.type, getCasinoAllGamesWorker);
  yield takeLatest(getCasinoSubcategoriesStart.type, getCasinoSubcategoriesWorker);
  yield takeLatest(getCasinoCategoryGamesStart.type, getCasinoCategoryGamesWorker);
  yield takeLatest(getCasinoFavoritesStart.type, getCasinoFavoritesWorker);
  yield takeLatest(addToFavGamesStart.type, addToFavGamesWorker);
  yield takeLatest(getCasinoTransactionStart.type, getCasinoTransactionWorker);
  yield takeLatest(getRecentGameStart.type, recentGamesWorker);
}

export default casinoWatcher;
