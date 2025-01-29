import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPasswordStart, setForgotPasswordData, setOpenAuthPopup } from '../../../../redux-saga/auth/auth.redux';

const useForgetPasswordHooks = () => {
  const dispatch = useDispatch();
  const { forgotPasswordLoading, forgotPasswordData } = useSelector((state) => state.auth);
  const [success, setSuccess] = useState({
    isMailSent: false,
    tokenExpireTime: 0,
  });
  const [error, setError] = useState({
    emailNotRegistered: false,
  });
  const handleForgetPasswordSubmit = (values) => {
    const payload = {
      userNameOrEmail: values?.email,
    };
    dispatch(forgotPasswordStart(payload));
  };

  const resetForgotPasswordData = (data) => {
    dispatch(setForgotPasswordData(data));
    setError({ ...error, emailNotRegistered: false });
    setSuccess({
      ...success,
      isMailSent: false,
      tokenExpireTime: 0,
    });
  };
  const closePopup = () => {
    dispatch(setOpenAuthPopup(false));
    resetForgotPasswordData(null);
  };
  useEffect(() => {
    if (forgotPasswordData) {
      setError((prevError) => ({
        ...prevError,
        emailNotRegistered: forgotPasswordData.error === 'EMAIL_NOT_REGISTERED',
      }));

      setSuccess((prevSuccess) => ({
        ...prevSuccess,
        isMailSent: forgotPasswordData.message === 'EMAIL_SENT_SUCCESSFULLY',
        tokenExpireTime: Number(forgotPasswordData?.tokenExpiretime?.slice(0, 2)) || 0,
      }));
    }
  }, [forgotPasswordData, setError, setSuccess]);
  return {
    handleForgetPasswordSubmit,
    resetForgotPasswordData,
    closePopup,
    forgotPasswordLoading,
    success,
    error,
  };
};

export default useForgetPasswordHooks;
