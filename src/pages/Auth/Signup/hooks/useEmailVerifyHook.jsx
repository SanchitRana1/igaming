import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { setModalContent, verifyEmailStart, setOpenAuthPopup, setVerifyEmailOpen } from '@reduxSaga/auth/auth.redux';
import { ROUTE_PATHS } from '@routes/routesPath';
import { openSuccessToaster } from '../../../../network/interceptors/handlers/toaster.helpers';

const useEmailVerifyHook = () => {
  const { t } = useTranslation();
  const { search } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { verifyEmailData, verifyEmailLoader, isLoggedIn, isWaitlist } = useSelector((state) => state.auth);
  const [responseMessage, setResponseMessage] = useState({
    isEmailVerified: false,
    isTokenExpired: false,
    isUserAlreadyVerified: false,
    isUserNotFound: false,
  });
  const searchParams = new URLSearchParams(search);
  const token = searchParams.get('token');
  const [openModel, setOpenModel] = useState({
    isVerifyEmailPopup: true,
  });

  const handleClose = () => {
    navigate(ROUTE_PATHS.HOME);
    if (isLoggedIn) {
      dispatch(setVerifyEmailOpen(false));
    }
    setOpenModel((prev) => ({ ...prev, isVerifyEmailPopup: false }));
  };

  const handleverifyEmail = () => {
    const payload = { token };
    dispatch(verifyEmailStart(payload));
  };

  const handleLoginPopup = () => {
    handleClose();
    dispatch(setOpenAuthPopup(true));
    dispatch(setModalContent('Login'));
  };

  useEffect(() => {
    if (responseMessage?.isEmailVerified && isLoggedIn) {
      openSuccessToaster({ message: t('emailVerifiedSuccessfully') });
      handleClose();
    }
  }, [responseMessage?.isEmailVerified, isLoggedIn]);

  useEffect(() => {
    if (verifyEmailData?.emailVerified) {
      setResponseMessage((prev) => ({
        ...prev,
        isEmailVerified: true,
        isTokenExpired: false,
        isUserAlreadyVerified: false,
        isUserNotFound: false,
      }));
    } else if (verifyEmailData?.message === 'Your link is expired new verification link send to your email') {
      setResponseMessage((prev) => ({
        ...prev,
        isEmailVerified: false,
        isTokenExpired: true,
        isUserAlreadyVerified: false,
        isUserNotFound: false,
      }));
    } else if (verifyEmailData?.message?.trim() === 'user already verified') {
      setResponseMessage((prev) => ({
        ...prev,
        isEmailVerified: false,
        isTokenExpired: false,
        isUserAlreadyVerified: true,
        isUserNotFound: false,
      }));
    } else if (verifyEmailData?.message?.trim() === 'User Not Found') {
      setResponseMessage((prev) => ({
        ...prev,
        isEmailVerified: false,
        isTokenExpired: false,
        isUserAlreadyVerified: false,
        isUserNotFound: true,
      }));
    }
  }, [setResponseMessage, verifyEmailData]);

  return {
    t,
    handleClose,
    openModel,
    handleverifyEmail,
    verifyEmailData,
    responseMessage,
    verifyEmailLoader,
    handleLoginPopup,
    isLoggedIn,
    isWaitlist,
  };
};

export default useEmailVerifyHook;
