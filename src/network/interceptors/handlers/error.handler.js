// import { logoutSuccess, setModalContent, setOpenAuthPopup } from '../../../redux-saga/auth/auth.redux';
// import store from '../../../store/store';
import { translateLanguage } from '../../../translation';
import { openErrorToaster } from './toaster.helpers';

export const errorHandler = (error) => {
  if (error?.response?.status === 401) {
    openErrorToaster({ message: translateLanguage('unAuthorized') });
    // store.dispatch(logoutSuccess());
    // store.dispatch(setModalContent('Login'));
    // store.dispatch(setOpenAuthPopup(true));
  }
  return Promise.reject(error?.response?.data?.errors || error?.response?.data || error?.response || error);
};

export default errorHandler;
