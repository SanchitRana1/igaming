import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  forgotPasswordStart,
  setForgotPasswordData,
  setOpenAuthPopup,
  setModalContent,
} from '@reduxSaga/auth/auth.redux';

const useForgetPasswordHooks = () => {
  const dispatch = useDispatch();
  const { forgotPasswordLoading, forgotPasswordData, isWaitlist } = useSelector((state) => state.auth);
  const [success, setSuccess] = useState({
    isMailSent: false,
    tokenExpireTime: 0,
  });

  const handleForgetPasswordSubmit = (values) => {
    const payload = {
      userNameOrEmail: values?.email,
    };
    dispatch(forgotPasswordStart(payload));
  };

  const resetForgotPasswordData = (data) => {
    dispatch(setForgotPasswordData(data));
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
    if (forgotPasswordData?.changePasswordRequest) {
      dispatch(setModalContent(''));
      dispatch(setOpenAuthPopup(isWaitlist));
      dispatch(setForgotPasswordData(null));
    }
  }, [dispatch, forgotPasswordData]);

  return {
    handleForgetPasswordSubmit,
    closePopup,
    forgotPasswordLoading,
    success,
  };
};

export default useForgetPasswordHooks;
