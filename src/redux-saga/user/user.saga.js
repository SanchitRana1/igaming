import { put, select, takeEvery, takeLatest } from 'redux-saga/effects';
import i18next from 'i18next';
import {
  getUserDataStart,
  getUserDataSuccess,
  getUserDataFailure,
  updateUserDataStart,
  updateUserDataSuccess,
  updateUserDataFailure,
  updateUserProfilePictureStart,
  updateUserProfilePictureSuccess,
  updateUserProfilePictureFailure,
  verifyIfUserIsAllowedToBetslipStart,
  verifyIfUserIsAllowedToBetslipSuccess,
  verifyIfUserIsAllowedToBetslipFailure,
  saveUserMetaMaskIDFailure,
  saveUserMetaMaskIDSuccess,
  saveUserMetaMaskIDStart,
  deleteUserMetaMaskIDSuccess,
  deleteUserMetaMaskIDFailure,
  deleteUserMetaMaskIDStart,
  getUserWalletsStart,
  getUserWalletsSuccess,
  getUserWalletsFailure,
  setDefaultCurrencyStart,
  setDefaultCurrencySuccess,
  setDefaultCurrencyFailure,
  setDisplayInFiat,
  fetchBetPlayerInfoStart,
  fetchBetPlayerInfoSuccess,
  fetchBetPlayerInfoFail,
  fetchFiatCurrencyDataStart,
  fetchFiatCurrencyDataSuccess,
  fetchFiatCurrencyDataFail,
} from './user.redux';
import { getUserData, getUserUpdatedInfo, isUserIsAllowedToBetslip } from '../../network/services/auth.service';
import { setVerifyEmailOpen } from '../auth/auth.redux';
import { getDefaultWallet, notifyError } from '../../helpers/helper';
import {
  saveUsersMetaMaskId,
  updateUserData,
  updateUserProfilePicture,
  deleteUsersMetaMaskId,
  getUserWallets,
  setDefaultCurrencyService,
  fetchBetPlayerInfoService,
  fetchFiatCurrencyDataService,
} from '../../network/services/user.service';
import notify from '../../helpers/notify.helpers';
import { removeAuthToken } from '../../utils/tokenOps';
import { toggleFiatModal } from '../UI/UI.redux';
import { getCryptoAndFiatWallets } from '../../helpers/sportsbook-redux-saga-helper';
import { setLocalStorage } from '../../utils/storage';
import { setBetslipNotification } from '../betslip/betslip.redux';
import { openErrorToaster } from '../../network/interceptors/handlers/toaster.helpers';
import { translateLanguage } from '../../translation';

function* userWatcher() {
  yield takeLatest(getUserDataStart.type, userWorker);
  // eslint-disable-next-line array-bracket-spacing
  yield takeEvery([updateUserDataStart.type, updateUserProfilePictureStart.type], updateUserWorker);
  yield takeEvery(verifyIfUserIsAllowedToBetslipStart, checkIfUserCanBetslipWorker);
  yield takeEvery(saveUserMetaMaskIDStart, saveMetaMaskIDWorker);
  yield takeEvery(deleteUserMetaMaskIDStart, deleteMetaMaskIDWorker);
  yield takeEvery(getUserWalletsStart, getWalletWorker);
  yield takeEvery(setDefaultCurrencyStart, defaultCurrencyWorker);

  yield takeLatest(fetchBetPlayerInfoStart.type, fetchBetPlayerInfoWorker);

  yield takeLatest(fetchFiatCurrencyDataStart.type, fetchFiatCurrencyDataWorker);
}

function* userWorker(action) {
  let api = getUserData;
  if (action?.payload?.call === true) {
    api = getUserUpdatedInfo;
  }
  try {
    const data = yield api();
    if (data) {
      const activeWallet = getDefaultWallet(data?.user?.wallets);
      yield put(
        getUserDataSuccess({
          userData: data?.user,
          walletAmount: activeWallet?.totalAmount,
          activeWallet,
        })
      );
      if (data?.user?.emailVerified) {
        yield put(setVerifyEmailOpen(false));
      }
      yield put(setBetslipNotification({ betslipNotification: data?.user?.betslipNotification }));
    }
    if (data?.errors) {
      removeAuthToken();
      yield put(getUserDataFailure());
    }
  } catch (error) {
    removeAuthToken();
    // yield put(showErrorMessage({ msg: error.message }));
    yield put(getUserDataFailure());
    // notifyError(error);
    // console.log('error',error)
    openErrorToaster({
      message: error?.message === 'jwt expired' ? translateLanguage('SessionExpired') : error?.message,
    });
  }
}

function* updateUserWorker(action) {
  try {
    switch (action.type) {
      case updateUserDataStart.type: {
        const userData = action.payload;
        delete userData.addresses;
        const data = yield updateUserData(userData);

        if (data) {
          notify('SUCCESS', i18next.t('PROFILE.PROFILE_UPDATED'));
          yield put(
            updateUserDataSuccess({
              userData: action.payload,
            })
          );
        }
        if (data?.errors) {
          yield put(updateUserDataFailure());
        }
        break;
      }

      case updateUserProfilePictureStart.type: {
        const data = yield updateUserProfilePicture(action.payload);
        if (data) {
          notify('SUCCESS', i18next.t('PROFILE.PROFILE_PICTURE_UPDATED'));
          yield put(
            updateUserProfilePictureSuccess({
              userData: data?.user,
            })
          );
        }
        if (data?.errors) {
          yield put(updateUserProfilePictureFailure());
        }
        break;
      }

      default:
        break;
    }
  } catch (error) {
    switch (action.type) {
      case updateUserDataStart.type: {
        yield put(updateUserDataFailure());
        break;
      }
      case updateUserProfilePictureStart.type: {
        yield put(updateUserProfilePictureFailure());
        break;
      }

      default:
        break;
    }
    notifyError(error);
  }
}

function* checkIfUserCanBetslipWorker() {
  try {
    const data = yield isUserIsAllowedToBetslip();
    if (data) {
      yield put(verifyIfUserIsAllowedToBetslipSuccess(data));
    }
    if (data?.errors) {
      yield put(verifyIfUserIsAllowedToBetslipFailure());
    }
  } catch (error) {
    // eslint-disable-next-line computed-property-spacing
    yield put(verifyIfUserIsAllowedToBetslipFailure(error[0]?.description));
    notifyError(error);
  }
}

function* saveMetaMaskIDWorker(action) {
  try {
    const data = yield saveUsersMetaMaskId(action?.payload);
    if (data) {
      yield put(saveUserMetaMaskIDSuccess(data));
      notify('SUCCESS', i18next.t('PROFILE.METAMASK_ID_UPDATED'));
    }
    if (data?.errors) {
      yield put(saveUserMetaMaskIDFailure());
    }
  } catch (error) {
    // eslint-disable-next-line computed-property-spacing
    yield put(saveUserMetaMaskIDFailure(error[0]?.description));
    notifyError(error);
  }
}

function* deleteMetaMaskIDWorker(action) {
  try {
    const data = yield deleteUsersMetaMaskId(action?.payload);
    if (data) {
      yield put(deleteUserMetaMaskIDSuccess(data));
      yield put(getUserDataStart());
      notify('SUCCESS', i18next.t('PROFILE.METAMASK_ID_DELETED'));
    }
    if (data?.errors) {
      yield put(deleteUserMetaMaskIDFailure());
    }
  } catch (error) {
    // eslint-disable-next-line computed-property-spacing
    yield put(deleteUserMetaMaskIDFailure(error[0]?.description));
    notifyError(error);
  }
}

function* getWalletWorker(action) {
  try {
    const data = yield getUserWallets();
    if (data) {
      const updatedRows = data.rows.map((row) => ({
        ...row,
        Currency: row?.Currency || row?.CurrencyNetwork,
      }));
      const currentState = yield select((state) => state.user);
      const currentActiveWallet = currentState.activeWallet;

      const { activeWallet, activeFiatWallet, fiatWallets, wallets } = getCryptoAndFiatWallets(updatedRows);

      let finalActiveWallet = activeWallet;
      if (currentActiveWallet && currentActiveWallet.Currency) {
        const updatedActiveWallet = updatedRows.find(
          (row) => row?.Currency?.code === currentActiveWallet.Currency.code
        );
        if (updatedActiveWallet) {
          finalActiveWallet = updatedActiveWallet;
        }
      }

      yield put(
        getUserWalletsSuccess({
          isFiat: !!action.payload?.isFiat,
          wallets,
          fiatWallets,
          activeWallet: finalActiveWallet,
          activeFiatWallet,
        })
      );
    }
    if (data?.errors) {
      yield put(getUserWalletsFailure());
    }
  } catch (error) {
    // eslint-disable-next-line computed-property-spacing
    yield put(getUserWalletsFailure(error[0]?.description));
    notifyError(error);
  }
}

function* defaultCurrencyWorker(action) {
  try {
    if (action.payload?.isFiat || (!action.payload?.isFiat && action.payload?.default)) {
      const data = yield setDefaultCurrencyService(action?.payload);
      if (data) {
        yield put(
          setDefaultCurrencySuccess({ currencyId: action.payload?.currencyId, isFiat: !!action.payload?.isFiat })
        );
        yield put(setDisplayInFiat({ checked: !!action.payload?.isFiat }));
        const currState = yield select((state) => state);
        if (action.payload?.isFiat) {
          setLocalStorage('fiatCurrency', currState.user.activeFiatWallet);
        } else {
          setLocalStorage('currency', currState.user.activeWallet);
        }
        if (action.payload?.isFiat) {
          notify('SUCCESS', 'Default Fiat Currency Updated', 'bottom-left');
          if (action.payload?.toggleModal) {
            yield put(toggleFiatModal());
          }
        } else {
          notify('SUCCESS', 'Default Currency Updated', 'bottom-left');
        }
      }

      if (data?.errors) {
        yield put(setDefaultCurrencyFailure());
      }
    } else {
      yield put(
        setDefaultCurrencySuccess({ currencyId: action.payload?.currencyId, isFiat: !!action.payload?.isFiat })
      );
    }
  } catch (error) {
    yield put(setDefaultCurrencyFailure(error[0]?.description));
    notifyError(error);
  }
}

function* fetchBetPlayerInfoWorker(action) {
  try {
    const data = yield fetchBetPlayerInfoService(action?.payload);
    if (data) {
      yield put(
        fetchBetPlayerInfoSuccess({
          betPlayerInfo: data,
        })
      );
    }
    if (data?.errors) {
      yield put(fetchBetPlayerInfoFail());
    }
  } catch (error) {
    yield put(fetchBetPlayerInfoFail());
    notifyError(error);
  }
}

// to be updated
function* fetchFiatCurrencyDataWorker() {
  try {
    const list = JSON.stringify([
      'usd-coin',
      'solana',
      'dogecoin',
      'ethereum',
      'litecoin',
      'bitcoin',
      'ripple',
      'tether',
      'binancecoin',
      'cardano',
      'the-open-network',
      'tron',
    ]);
    const data = yield fetchFiatCurrencyDataService(list);
    if (data) {
      yield put(fetchFiatCurrencyDataSuccess(data));
    }
    if (data?.errors) {
      yield put(fetchFiatCurrencyDataFail());
    }
  } catch (error) {
    yield put(fetchFiatCurrencyDataFail());
    notifyError(error);
  }
}

export default userWatcher;
