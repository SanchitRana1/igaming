import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { ROUTE_PATHS } from '@routes/routesPath';
import { setItem, setLocalLanguage } from '@helpers/cookie.helpers';
import {
  logoutStart,
  setForgotPasswordData,
  resetSignUp,
  setLogout,
  setModalContent,
  setOpenAuthPopup,
  registrationCountStart,
  setVerificationDetails,
  resetAuthSuccess,
} from '@reduxSaga/auth/auth.redux';
import { profileMenuList } from '../constant';

const useAuthHooks = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { modalContent, openAuthPopUp, isLoggedIn, isLoggedOut, isWaitlist, isVerifyEmailOpen } = useSelector(
    (state) => state.auth
  );
  const { userData } = useSelector((state) => state.profile);
  const { selectedLanguageIndex } = useSelector((state) => state.user);
  const handleOpen = (content) => {
    if (content === 'Register') dispatch(registrationCountStart());
    dispatch(setModalContent(content));
    dispatch(setOpenAuthPopup(true));
  };

  const handleClose = () => {
    if (modalContent === 'PinForm' || modalContent === 'confirmPinForm') {
      dispatch(setModalContent(''));
    }
    const shouldOpen =
      !!isWaitlist && !!isVerifyEmailOpen && modalContent !== 'PinForm' && modalContent !== 'confirmPinForm';
    dispatch(setOpenAuthPopup(shouldOpen));
    dispatch(setOpenAuthPopup(!!isWaitlist && !!isVerifyEmailOpen));
    dispatch(setModalContent(''));
    dispatch(setVerificationDetails({ message: null, verificationDetails: null }));
    dispatch(resetAuthSuccess());
    dispatch(resetSignUp());
    dispatch(setForgotPasswordData(null));
  };
  const changePath = (pathname) => {
    navigate(pathname);
  };
  const logoutFunc = () => {
    dispatch(logoutStart());
  };

  const renderProfileMenuList = useMemo(() => {
    const result = profileMenuList(t, changePath, logoutFunc);
    return result;
  }, [profileMenuList, t]);

  // useEffect(() => {
  //   if (modalContent === 'PinForm') {
  //     sessionStorage.setItem('pin_form_active', '1');
  //   }
  // }, [modalContent]);

  // useEffect(() => {
  //   const hasPendingPin = sessionStorage.getItem('pin_form_active') === '1';
  //   if (isLoggedIn && modalContent !== 'PinForm' && hasPendingPin && !codeVerificationLoading && !success) {
  //     dispatch(logoutStart({ noMsg: true }));
  //   }
  // }, [isLoggedIn, modalContent, codeVerificationLoading, success]);

  useEffect(() => {
    if (isLoggedOut) {
      // sessionStorage.setItem('pin_form_active', '2');
      changePath(ROUTE_PATHS.HOME);
      setLocalLanguage(i18n.language);
      setItem('selectedLanguageIndex', selectedLanguageIndex);
      dispatch(setLogout(false));
    }
  }, [isLoggedOut]);

  //  useEffect(() => {
  //   if (isLoggedOut) {
  //     changePath(ROUTE_PATHS.HOME);
  //     setLocalLanguage(i18n.language);
  //     setItem('selectedLanguageIndex', selectedLanguageIndex);
  //     dispatch(setLogout(false));
  //   }
  // }, [isLoggedOut]);

  return {
    t,
    modalContent,
    openAuthPopUp,
    handleOpen,
    handleClose,
    isLoggedIn,
    renderProfileMenuList,
    userData,
    isWaitlist,
    isVerifyEmailOpen,
  };
};

export default useAuthHooks;
