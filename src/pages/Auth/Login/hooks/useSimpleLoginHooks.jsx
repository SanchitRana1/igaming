import { useDispatch, useSelector } from 'react-redux';
import { loginStart, setLoginData, setModalContent, registrationCountStart } from '@reduxSaga/auth/auth.redux';
import { useState } from 'react';

const useSimpleLoginHooks = () => {
  const dispatch = useDispatch();
  const { loading, loginData, metamaskAddress, modalContent, isWaitlist } = useSelector((state) => state.auth); // get modalContent from redux
  const [showOtp, setShowOtp] = useState(false);

  const handleLoginSubmit = (values) => {
    setShowOtp(!showOtp);
    const encodePassword = (password) => {
      if (typeof window !== 'undefined') {
        return btoa(password);
      }
      return Buffer.from(password).toString('base64');
    };
    const payload = {
      ...values,
      password: encodePassword(values?.password),
      isWaitlist: isWaitlist && 'true',
    };
    dispatch(loginStart(payload));
  };

  const changeModal = (content) => {
    if (content === 'Register') dispatch(registrationCountStart());
    dispatch(setModalContent(content));
  };

  return {
    showOtp,
    setShowOtp,
    handleLoginSubmit,
    loading,
    loginData,
    metamaskAddress,
    changeModal,
    setLoginData,
    activeModal: modalContent, // expose active modal
  };
};

export default useSimpleLoginHooks;
