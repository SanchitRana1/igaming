// import { logoutSuccess, setModalContent, setOpenAuthPopup } from '../../../redux-saga/auth/auth.redux';
// import store from '../../../store/store';
import { translateLanguage } from '../../../translation';
import { openErrorToaster } from './toaster.helpers';

let unauthorizedToastShown = false;
let unauthorizedTimeout = null;

export const errorHandler = (error) => {
  if (error?.response?.status === 401) {
    if (!unauthorizedToastShown) {
      unauthorizedToastShown = true;
      openErrorToaster({ message: translateLanguage('unAuthorized') });

      if (unauthorizedTimeout) {
        clearTimeout(unauthorizedTimeout);
      }
      unauthorizedTimeout = setTimeout(() => {
        unauthorizedToastShown = false;
      }, 2000);
    }
    // store.dispatch(logoutSuccess());
    // store.dispatch(setModalContent('Login'));
    // store.dispatch(setOpenAuthPopup(true));
  }
  return Promise.reject(error?.response?.data?.errors || error?.response?.data || error?.response || error);
};

export default errorHandler;
