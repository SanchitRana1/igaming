import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { resetForgetPasswordStart, setModalContent, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import { ROUTE_PATHS } from '@routes/routesPath';

const useResetForgetPasswordHooks = () => {
  const { t } = useTranslation();
  const { search } = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { resetForgetPasswordData, resetForgetPasswordLoader } = useSelector((state) => state.auth);
  const searchParams = new URLSearchParams(search);
  const token = searchParams.get('token');

  const [openModel, setOpenModel] = useState({
    isResetForgetPassword: true,
  });

  const [responseMessage, setResponseMessage] = useState({
    isResetPasswordSuccess: false,
    isTokenExpired: false,
  });

  const encodePassword = (password) => btoa(password);

  const handleClose = () => {
    navigate(ROUTE_PATHS.HOME);
    setOpenModel((prev) => ({ ...prev, isResetForgetPassword: false }));
  };

  const handelResetForgetPassword = (values) => {
    const payload = { password: encodePassword(values.password), token };
    delete payload.confirmPassword;
    dispatch(resetForgetPasswordStart(payload));
  };

  const handleLoginPopup = () => {
    handleClose();
    dispatch(setOpenAuthPopup(true));
    dispatch(setModalContent('Login'));
  };

  useEffect(() => {
    if (resetForgetPasswordData?.passwordReset) {
      setResponseMessage((prev) => ({
        ...prev,
        isResetPasswordSuccess: true,
        isTokenExpired: false,
      }));
    } else if (resetForgetPasswordData?.message === 'Token expired') {
      setResponseMessage((prev) => ({
        ...prev,
        isResetPasswordSuccess: false,
        isTokenExpired: true,
      }));
    }
  }, [resetForgetPasswordData]);

  return {
    t,
    openModel,
    handleClose,
    handelResetForgetPassword,
    resetForgetPasswordLoader,
    responseMessage,
    handleLoginPopup,
    resetForgetPasswordData,
  };
};

export default useResetForgetPasswordHooks;
